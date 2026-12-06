/**
 * Trang Lộ trình (thay file 05_Tien_Do_On_Thi.xlsx – sheet "Tổng quan" + "Lịch 45 buổi"):
 *   bắt đầu lộ trình từ mẫu 45 ngày (hoặc tự tạo), tổng quan tiến độ, "hôm nay học gì",
 *   nhật ký từng buổi: Hoàn thành / số từ mới / câu đúng L, R / thời gian học / ghi chú.
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { el, toast } from '../ui.js';
import { DAY_STATUS, formatDate, formatMinutes, pct, sameTest, weekday } from './shared.js';

const $ = (id) => document.getElementById(id);
/** replaceChildren nhưng bỏ qua false / null (tránh hiện chữ "false"). */
const fill = (node, ...kids) => node.replaceChildren(...kids.filter((k) => k != null && k !== false));
const user = await mountLayout();

/** Ngày hôm nay theo máy (dùng làm mặc định cho ô ngày bắt đầu). */
function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const PLAN_STATUS = { active: 'Đang học', paused: 'Tạm dừng', completed: 'Đã xong', archived: 'Lưu trữ' };

/** Quy trình mỗi buổi 2 tiếng (sheet Tổng quan của Excel). */
const ROUTINE = [
  { time: '15 phút', what: 'Ôn từ vựng', detail: 'Ôn thẻ đến hạn, học 15–20 từ mới', href: '/review', link: 'Mở Ôn tập' },
  { time: '45 phút', what: 'Listening', detail: 'Làm → chấm → nghe lại câu sai với transcript' },
  { time: '5 phút', what: 'Nghỉ', detail: 'Đứng dậy, uống nước' },
  { time: '45 phút', what: 'Reading', detail: 'Bấm giờ khi làm' },
  { time: '10 phút', what: 'Sổ lỗi sai', detail: 'Ghi mọi câu sai, rồi đánh dấu buổi học bên dưới', href: '/mistakes', link: 'Mở Sổ lỗi sai' },
];

if (user) {
  const params = new URLSearchParams(location.search);
  const startForm = $('start-form');
  let templates = [];
  let plans = [];
  let data = null; // { plan, days, exam }
  let openDay = Number(params.get('day')) || null; // buổi đang mở trình sửa trong bảng

  // ---------- Bắt đầu lộ trình ----------
  function renderTemplates() {
    $('templates').replaceChildren(
      ...templates.map((t, i) =>
        el('label', { class: 'template-option' }, [
          el('input', { type: 'radio', name: 'kind', value: `t${t.id}`, checked: i === 0 }),
          el('span', {}, [el('b', { text: t.title }), el('span', { class: 'muted small', text: ` – ${t.totalDays} buổi` }), t.description && el('p', { class: 'muted small', text: t.description })]),
        ]),
      ),
    );
    if (!templates.length) startForm.querySelector('input[value="custom"]').checked = true;
    syncKind();
  }

  function syncKind() {
    const custom = startForm.querySelector('input[name="kind"]:checked')?.value === 'custom';
    $('days-field').hidden = !custom;
    startForm.title.placeholder = custom ? 'vd: Ôn Part 5–6 trong 30 ngày' : 'Để trống = giữ tên mẫu';
  }
  startForm.addEventListener('change', (e) => e.target.name === 'kind' && syncKind());

  function showStart(cancellable) {
    startForm.hidden = false;
    $('start-cancel').hidden = !cancellable;
    if (!startForm.startDate.value) startForm.startDate.value = localToday();
    startForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('start-cancel').addEventListener('click', () => (startForm.hidden = true));
  $('btn-new-plan').addEventListener('click', () => showStart(true));

  startForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const kind = startForm.querySelector('input[name="kind"]:checked')?.value;
    const body = { startDate: startForm.startDate.value || undefined, title: startForm.title.value.trim() };
    if (kind === 'custom') body.totalDays = Number(startForm.totalDays.value) || undefined;
    else body.templateId = Number(kind?.slice(1));
    const button = startForm.querySelector('button[type="submit"]');
    button.disabled = true;
    const res = await api('/api/plans', { method: 'POST', body });
    button.disabled = false;
    if (!res.ok) return toast(res.data?.error ?? 'Không tạo được lộ trình', 'error');
    toast('Đã tạo lộ trình – chúc bạn học đều mỗi ngày!');
    startForm.reset();
    startForm.hidden = true;
    await loadPlans();
    await loadPlan(res.data.plan.id);
  });

  // ---------- Tải dữ liệu ----------
  async function loadPlans() {
    const res = await api('/api/plans');
    plans = res.data?.plans ?? [];
    const select = $('plan-select');
    select.hidden = plans.length < 2;
    select.replaceChildren(
      ...plans.map((p) => el('option', { value: p.id, text: `${p.title}${p.status === 'active' ? '' : ` (${PLAN_STATUS[p.status]})`}` })),
    );
  }
  $('plan-select').addEventListener('change', (e) => {
    openDay = null;
    loadPlan(Number(e.target.value));
  });

  async function loadPlan(id) {
    const res = await api(`/api/plans/${id}`);
    if (!res.ok) return toast(res.data?.error ?? 'Không tải được lộ trình', 'error');
    data = res.data;
    $('plan-select').value = String(id);
    const url = new URL(location.href);
    url.searchParams.set('id', String(id));
    if (openDay) url.searchParams.set('day', String(openDay));
    else url.searchParams.delete('day');
    history.replaceState(null, '', url);
    $('plan-view').hidden = false;
    renderOverview();
    renderToday();
    renderDays();
  }

  async function reload() {
    await loadPlans();
    if (data) await loadPlan(data.plan.id);
  }

  // ---------- Tổng quan ----------
  function stat(value, label, cls = '') {
    return el('div', { class: `stat ${cls}` }, [el('div', { class: 'stat-value', text: String(value) }), el('div', { class: 'stat-label', text: label })]);
  }

  function todayState(plan) {
    if (plan.todayIndex < 1) return 'upcoming';
    if (plan.todayIndex > plan.totalDays) return 'finished';
    return 'running';
  }

  function renderOverview() {
    const { plan, days, exam } = data;
    const state = todayState(plan);
    const todayDay = state === 'running' ? days[plan.todayIndex - 1] : null;
    fill($('plan-title'), plan.title, plan.status !== 'active' && el('span', { class: 'badge badge-muted', text: PLAN_STATUS[plan.status] }));
    $('plan-range').textContent = `${formatDate(plan.startDate, true)} – ${formatDate(plan.endDate, true)} · ${plan.totalDays} buổi`;

    const lPct = pct(plan.lCorrect, plan.lTotal);
    const rPct = pct(plan.rCorrect, plan.rTotal);
    fill($('overview'), 
      state === 'running'
        ? stat(`${plan.todayIndex}/${plan.totalDays}`, `Buổi hôm nay${todayDay?.stage ? ` · ${todayDay.stage}` : ''}`, 'stat-primary')
        : state === 'upcoming'
          ? stat(1 - plan.todayIndex, 'ngày nữa bắt đầu', 'stat-primary')
          : stat('✔', 'Đã qua buổi cuối'),
      exam.examDate
        ? stat(exam.daysToExam >= 0 ? exam.daysToExam : '–', `ngày đến kỳ thi (${formatDate(exam.examDate)})`)
        : stat('—', 'Chưa đặt ngày thi'),
      stat(`${plan.done}/${plan.totalDays}`, 'Buổi đã xong', 'stat-ok'),
      stat(`${plan.partial} · ${plan.moved} · ${plan.skipped}`, 'Một phần · Dời · Bỏ'),
      stat(formatMinutes(plan.minutes), 'Tổng giờ học'),
      stat(plan.newWords, 'Từ mới (theo nhật ký)'),
      stat(lPct || '—', `Đúng Listening${plan.lTotal ? ` (${plan.lCorrect}/${plan.lTotal})` : ''}`),
      stat(rPct || '—', `Đúng Reading${plan.rTotal ? ` (${plan.rCorrect}/${plan.rTotal})` : ''}`),
      exam.targetScore ? stat(exam.targetScore, 'Mục tiêu điểm') : null,
    );
    $('plan-progress').style.width = `${Math.round((plan.done / plan.totalDays) * 100)}%`;

    const unmarked = days.filter((d) => !d.status && d.date < exam.today);
    $('unmarked').replaceChildren(
      ...(unmarked.length
        ? [
            el('span', { class: 'warn-text', text: `⚠ ${unmarked.length} buổi đã qua chưa đánh dấu. ` }),
            el('button', { type: 'button', class: 'link-btn', text: `Đánh dấu buổi ${unmarked[0].dayIndex} →`, onclick: () => openDayEditor(unmarked[0].dayIndex) }),
          ]
        : []),
    );

    const f = $('exam-form');
    f.examDate.value = exam.examDate ?? '';
    f.targetScore.value = exam.targetScore ?? '';
    f.startDate.value = plan.startDate;
    f.status.value = plan.status;
  }

  $('exam-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const { plan, exam } = data;
    const settingsBody = {
      examDate: f.examDate.value || null,
      targetScore: f.targetScore.value ? Number(f.targetScore.value) : null,
    };
    if (settingsBody.examDate !== exam.examDate || settingsBody.targetScore !== exam.targetScore) {
      const r = await api('/api/settings', { method: 'PATCH', body: settingsBody });
      if (!r.ok) return toast(r.data?.error ?? 'Không lưu được', 'error');
    }
    const planBody = {};
    if (f.startDate.value && f.startDate.value !== plan.startDate) planBody.startDate = f.startDate.value;
    if (f.status.value !== plan.status) planBody.status = f.status.value;
    if (Object.keys(planBody).length) {
      const r = await api(`/api/plans/${plan.id}`, { method: 'PATCH', body: planBody });
      if (!r.ok) return toast(r.data?.error ?? 'Không lưu được', 'error');
    }
    toast('Đã lưu');
    reload();
  });

  $('btn-delete-plan').addEventListener('click', async () => {
    if (!confirm(`Xóa lộ trình "${data.plan.title}"?\nNhật ký của tất cả các buổi cũng bị xóa.`)) return;
    const r = await api(`/api/plans/${data.plan.id}`, { method: 'DELETE' });
    if (!r.ok) return toast(r.data?.error ?? 'Không xóa được', 'error');
    toast('Đã xóa lộ trình');
    data = null;
    openDay = null;
    history.replaceState(null, '', location.pathname);
    await start();
  });

  // ---------- Hôm nay ----------
  function tasks(day) {
    const full = sameTest(day.readingTask);
    return el('div', { class: 'day-tasks' }, [
      el('div', { class: 'task' }, [el('span', { class: 'task-label', text: full ? '📝 Cả buổi' : '🎧 Listening' }), el('span', { text: day.listeningTask || '—' })]),
      !full && el('div', { class: 'task' }, [el('span', { class: 'task-label', text: '📖 Reading' }), el('span', { text: day.readingTask || '—' })]),
      day.notes && el('p', { class: 'small muted', text: day.notes }),
    ]);
  }

  function dayTitle(day) {
    return `Buổi ${day.dayIndex} · ${weekday(day.date)} ${formatDate(day.date)}`;
  }

  function renderToday() {
    const { plan, days } = data;
    const panel = $('today-panel');
    const state = todayState(plan);
    if (state === 'finished') {
      fill(panel, 
        el('h2', { text: '🎉 Đã đi hết lộ trình' }),
        el('p', { class: 'muted', text: `Bạn đã xong ${plan.done}/${plan.totalDays} buổi, học tổng ${formatMinutes(plan.minutes)}. Chúc thi tốt!` }),
      );
      return;
    }
    if (state === 'upcoming') {
      const first = days[0];
      fill(panel, 
        el('h2', { text: `Lộ trình bắt đầu ${weekday(plan.startDate)} ${formatDate(plan.startDate, true)}` }),
        el('p', { class: 'muted', text: `Còn ${1 - plan.todayIndex} ngày. Buổi đầu tiên:` }),
        first && tasks(first),
      );
      return;
    }
    const day = days[plan.todayIndex - 1];
    fill(panel, 
      el('div', { class: 'panel-head' }, [
        el('h2', {}, ['Hôm nay – ', dayTitle(day)]),
        day.status && el('span', { class: `badge ${DAY_STATUS[day.status].cls}`, text: DAY_STATUS[day.status].label }),
      ]),
      day.stage && el('p', { class: 'muted small stage-line', text: day.stage }),
      plan.status !== 'active' && el('p', { class: 'warn-text small', text: `Lộ trình đang ở trạng thái "${PLAN_STATUS[plan.status]}".` }),
      tasks(day),
      el('details', { class: 'routine' }, [
        el('summary', { class: 'small', text: 'Quy trình mỗi buổi (2 tiếng)' }),
        el('ol', {}, ROUTINE.map((r) =>
          el('li', {}, [el('b', { text: `${r.time} – ${r.what}: ` }), r.detail, r.href && ' · ', r.href && el('a', { href: r.href, text: `${r.link} →` })]),
        )),
      ]),
      el('h3', { text: 'Nhật ký buổi hôm nay' }),
      dayEditor(day),
    );
  }

  // ---------- Nhật ký 1 buổi ----------
  const numValue = (input) => (input.value === '' ? null : Number(input.value));

  function dayEditor(day) {
    let status = day.status;
    const form = el('form', { class: 'day-editor', novalidate: true, autocomplete: 'off' });
    const statusButtons = Object.entries(DAY_STATUS).map(([value, s]) =>
      el('button', {
        type: 'button',
        class: `status-btn${status === value ? ' active' : ''}`,
        dataset: { value },
        text: s.label,
        title: status === value ? 'Bấm lần nữa để bỏ đánh dấu' : null,
        onclick: () => {
          status = status === value ? null : value;
          for (const b of statusButtons) b.classList.toggle('active', b.dataset.value === status);
        },
      }),
    );
    const num = (name, label, value, attrs = {}) =>
      el('label', { class: 'field' }, [label, el('input', { type: 'number', name, min: 0, value: value ?? '', ...attrs })]);

    const activity = [
      day.wordsAdded && `thêm ${day.wordsAdded} từ`,
      day.reviews && `ôn ${day.reviews} lượt thẻ`,
      day.mistakesLogged && `ghi ${day.mistakesLogged} câu sai`,
    ].filter(Boolean);

    fill(form,
      el('div', { class: 'status-row' }, statusButtons),
      activity.length > 0 &&
        el('p', { class: 'small muted' }, [
          `Trong ngày này bạn đã ${activity.join(' · ')}.`,
          day.wordsAdded > 0 && day.newWords == null &&
            el('button', { type: 'button', class: 'link-btn', text: ` Điền ${day.wordsAdded} vào "Số từ mới"`, onclick: () => (form.newWords.value = day.wordsAdded) }),
        ]),
      el('div', { class: 'grid grid-6' }, [
        num('newWords', 'Số từ mới', day.newWords),
        num('minutes', 'Thời gian học (phút)', day.minutes, { max: 1440, placeholder: '120' }),
        num('lCorrect', 'L: câu đúng', day.lCorrect),
        num('lTotal', 'L: tổng câu', day.lTotal),
        num('rCorrect', 'R: câu đúng', day.rCorrect),
        num('rTotal', 'R: tổng câu', day.rTotal),
        el('label', { class: 'field span-all' }, ['Ghi chú / cảm nhận', el('textarea', { name: 'journal', rows: 2, maxlength: 4000, text: day.journal ?? '' })]),
      ]),
      el('details', { class: 'edit-content' }, [
        el('summary', { class: 'small', text: 'Sửa nội dung buổi này' }),
        el('div', { class: 'grid grid-4' }, [
          el('label', { class: 'field span-all' }, ['Giai đoạn', el('input', { name: 'stage', maxlength: 200, value: day.stage ?? '' })]),
          el('label', { class: 'field span-2' }, ['Listening', el('textarea', { name: 'listeningTask', rows: 2, maxlength: 1000, text: day.listeningTask ?? '' })]),
          el('label', { class: 'field span-2' }, ['Reading', el('textarea', { name: 'readingTask', rows: 2, maxlength: 1000, text: day.readingTask ?? '' })]),
          el('label', { class: 'field span-all' }, ['Ghi chú của lộ trình', el('input', { name: 'notes', maxlength: 2000, value: day.notes ?? '' })]),
        ]),
      ]),
      el('div', { class: 'form-actions' }, [
        el('button', { type: 'submit', class: 'btn btn-auto btn-sm', text: `Lưu buổi ${day.dayIndex}` }),
        el('span', { class: 'muted small', text: 'Đánh dấu buổi và ghi số câu đúng để theo dõi % đúng.' }),
      ]),
    );

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = {
        status,
        newWords: numValue(form.newWords),
        minutes: numValue(form.minutes),
        lCorrect: numValue(form.lCorrect),
        lTotal: numValue(form.lTotal),
        rCorrect: numValue(form.rCorrect),
        rTotal: numValue(form.rTotal),
        journal: form.journal.value.trim(),
        stage: form.stage.value.trim(),
        listeningTask: form.listeningTask.value.trim(),
        readingTask: form.readingTask.value.trim(),
        notes: form.notes.value.trim(),
      };
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      const r = await api(`/api/plan-days/${day.id}`, { method: 'PATCH', body });
      button.disabled = false;
      if (!r.ok) {
        for (const name of Object.keys(r.data?.fields ?? {})) form[name]?.setAttribute('aria-invalid', 'true');
        return toast(r.data?.error ?? 'Không lưu được', 'error');
      }
      toast(`Đã lưu buổi ${day.dayIndex}`);
      await reload();
    });
    return form;
  }

  // ---------- Bảng các buổi ----------
  function openDayEditor(dayIndex) {
    openDay = dayIndex;
    renderDays();
    const url = new URL(location.href);
    url.searchParams.set('day', String(dayIndex));
    history.replaceState(null, '', url);
    document.getElementById(`day-${dayIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function renderDays() {
    const { plan, days, exam } = data;
    const hideDone = $('hide-done').checked;
    const rows = [];
    let stage = null;
    for (const d of days) {
      if (hideDone && d.status === 'done' && d.dayIndex !== openDay) continue;
      if (d.stage && d.stage !== stage) {
        stage = d.stage;
        rows.push(el('tr', { class: 'stage-row' }, el('td', { colspan: 9, text: d.stage })));
      }
      const isToday = d.dayIndex === plan.todayIndex;
      const overdue = !d.status && d.date < exam.today;
      const full = sameTest(d.readingTask);
      const s = d.status && DAY_STATUS[d.status];
      rows.push(
        el('tr', {
          id: `day-${d.dayIndex}`,
          class: ['clickable', isToday && 'today', overdue && 'overdue', d.dayIndex === openDay && 'open'].filter(Boolean).join(' '),
          onclick: () => (openDay === d.dayIndex ? ((openDay = null), renderDays()) : openDayEditor(d.dayIndex)),
        }, [
          el('td', { class: 'nowrap' }, [el('b', { text: String(d.dayIndex) }), isToday && el('span', { class: 'badge badge-own', text: 'Hôm nay' })]),
          el('td', { class: 'nowrap', text: `${weekday(d.date)} ${formatDate(d.date)}` }),
          el('td', { class: 'task-cell', colspan: full ? 2 : null, text: d.listeningTask ?? '' }),
          !full && el('td', { class: 'task-cell', text: d.readingTask ?? '' }),
          el('td', {}, s ? el('span', { class: `badge ${s.cls}`, text: s.label }) : overdue ? el('span', { class: 'small warn-text', text: 'Chưa đánh dấu' }) : ''),
          el('td', { class: 'num hide-sm', text: d.newWords ?? '' }),
          el('td', { class: 'num hide-sm', text: pct(d.lCorrect, d.lTotal) }),
          el('td', { class: 'num hide-sm', text: pct(d.rCorrect, d.rTotal) }),
          el('td', { class: 'num hide-sm', text: d.minutes ?? '' }),
        ]),
      );
      if (d.dayIndex === openDay) {
        rows.push(el('tr', { class: 'editor-row' }, el('td', { colspan: 9 }, [el('h3', { text: dayTitle(d) }), dayEditor(d)])));
      }
    }
    $('days').replaceChildren(...rows);
  }
  $('hide-done').addEventListener('change', renderDays);

  // ---------- Khởi động ----------
  async function start() {
    const tpl = await api('/api/plan-templates');
    templates = tpl.data?.templates ?? [];
    renderTemplates();
    await loadPlans();
    if (!plans.length) {
      $('plan-view').hidden = true;
      showStart(false);
      return;
    }
    const wanted = Number(params.get('id'));
    await loadPlan(plans.some((p) => p.id === wanted) ? wanted : plans[0].id);
    if (openDay) document.getElementById(`day-${openDay}`)?.scrollIntoView({ block: 'center' });
    else if (location.hash === '#today') $('today-panel').scrollIntoView({ block: 'start' });
  }

  await start();
}
