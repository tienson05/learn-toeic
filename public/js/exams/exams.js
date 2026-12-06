/**
 * Trang Điểm thi (thay sheet "Điểm đề thi" + các ô điểm ở sheet "Tổng quan" của 05_Tien_Do_On_Thi.xlsx):
 *   ghi số câu đúng + điểm quy đổi từng đề; tổng, tăng/giảm, còn thiếu so với mục tiêu tự tính;
 *   biểu đồ tiến bộ; các buổi làm đề trong lộ trình đang học.
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { el, toast } from '../ui.js';
import { formatDate, weekday } from '../plan/shared.js';

const $ = (id) => document.getElementById(id);
const fill = (node, ...kids) => node.replaceChildren(...kids.filter((k) => k != null && k !== false));
const SVG = 'http://www.w3.org/2000/svg';
const user = await mountLayout();

/** +60 / −20 / 0 */
const signed = (n) => (n == null ? '' : n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const deltaClass = (n) => (n > 0 ? 'delta-up' : n < 0 ? 'delta-down' : '');

if (user) {
  const form = $('exam-form');
  let data = null; // { exams, summary, planned, exam }
  let editing = null; // id đề đang sửa

  async function load() {
    const res = await api('/api/exams');
    if (!res.ok) return toast(res.data?.error ?? 'Không tải được bảng điểm', 'error');
    data = res.data;
    renderOverview();
    renderChart();
    renderPlanned();
    renderTable();
    $('name-list').replaceChildren(...data.planned.map((p) => el('option', { value: p.name })));
  }

  // ---------- Tổng quan ----------
  function stat(value, label, cls = '', sub = null) {
    return el('div', { class: `stat ${cls}` }, [
      el('div', { class: 'stat-value' }, [String(value), sub]),
      el('div', { class: 'stat-label', text: label }),
    ]);
  }

  function renderOverview() {
    const { summary: s, exam } = data;
    const target = exam?.targetScore;
    fill(
      $('overview'),
      stat(s.latest ? s.latest.total : '—', s.latest ? `Đề gần nhất · ${s.latest.name}` : 'Đề gần nhất', 'stat-primary',
        s.latest?.delta != null && el('span', { class: `stat-delta ${deltaClass(s.latest.delta)}`, text: ` ${signed(s.latest.delta)}` })),
      stat(s.best ? s.best.total : '—', s.best ? `Cao nhất · ${s.best.name}` : 'Cao nhất', 'stat-ok'),
      stat(s.diagnostic ? s.diagnostic.total : '—', 'Đề chẩn đoán (đề full đầu tiên)'),
      stat(s.improvement != null ? signed(s.improvement) : '—', 'Tiến bộ so với đề đầu'),
      target
        ? stat(s.gap != null ? (s.gap === 0 ? '✔' : s.gap) : '—', s.gap === 0 ? `Đã đạt mục tiêu ${target}` : `Còn thiếu để đạt ${target}`)
        : stat('—', 'Chưa đặt mục tiêu'),
      exam?.examDate
        ? stat(exam.daysToExam >= 0 ? exam.daysToExam : '–', `ngày đến kỳ thi (${formatDate(exam.examDate)})`)
        : stat('—', 'Chưa đặt ngày thi'),
    );
    const g = $('goal-form');
    g.targetScore.value = target ?? '';
    g.examDate.value = exam?.examDate ?? '';
  }

  $('goal-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const g = e.target;
    const res = await api('/api/settings', {
      method: 'PATCH',
      body: { targetScore: g.targetScore.value ? Number(g.targetScore.value) : null, examDate: g.examDate.value || null },
    });
    if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
    toast('Đã lưu mục tiêu');
    load();
  });

  // ---------- Biểu đồ tổng điểm ----------
  function svg(tag, attrs = {}, text) {
    const node = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, String(v));
    if (text != null) node.textContent = text;
    return node;
  }

  function renderChart() {
    const points = data.exams.filter((e) => e.isFullTest && e.total != null);
    const box = $('chart-box');
    box.hidden = points.length === 0;
    if (!points.length) return;

    const target = data.exam?.targetScore ?? null;
    const W = 640, H = 220, padL = 40, padR = 16, padT = 16, padB = 34;
    const values = points.map((p) => p.total).concat(target ?? []);
    let lo = Math.max(0, Math.floor((Math.min(...values) - 50) / 100) * 100);
    let hi = Math.min(990, Math.ceil((Math.max(...values) + 50) / 100) * 100);
    if (hi - lo < 200) hi = Math.min(990, lo + 200);
    const x = (i) => (points.length === 1 ? (padL + W - padR) / 2 : padL + (i * (W - padL - padR)) / (points.length - 1));
    const y = (v) => padT + ((hi - v) * (H - padT - padB)) / (hi - lo);

    const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Tổng điểm ${points.length} đề full` });
    // Lưới + trục y
    const step = hi - lo > 400 ? 200 : 100;
    for (let v = lo; v <= hi; v += step) {
      root.append(svg('line', { x1: padL, x2: W - padR, y1: y(v), y2: y(v), class: 'grid-line' }));
      root.append(svg('text', { x: padL - 6, y: y(v) + 4, 'text-anchor': 'end', class: 'axis-text' }, v));
    }
    // Mục tiêu
    if (target && target >= lo && target <= hi) {
      root.append(svg('line', { x1: padL, x2: W - padR, y1: y(target), y2: y(target), class: 'target-line' }));
      root.append(svg('text', { x: W - padR, y: y(target) - 5, 'text-anchor': 'end', class: 'axis-text' }, `Mục tiêu ${target}`));
    }
    // Đường điểm
    if (points.length > 1) {
      root.append(svg('polyline', { points: points.map((p, i) => `${x(i)},${y(p.total)}`).join(' '), class: 'score-line' }));
    }
    const tip = el('div', { class: 'chart-tip', hidden: true });
    points.forEach((p, i) => {
      root.append(svg('text', { x: x(i), y: H - 12, 'text-anchor': 'middle', class: 'axis-text' }, p.name.length > 12 ? `${p.name.slice(0, 11)}…` : p.name));
      root.append(svg('circle', { cx: x(i), cy: y(p.total), r: 5, class: 'score-dot' }));
      // Nhãn giá trị trực tiếp: chỉ điểm cuối
      if (i === points.length - 1) root.append(svg('text', { x: x(i), y: y(p.total) - 10, 'text-anchor': 'middle', class: 'value-text' }, p.total));
      // Vùng bấm/rê lớn hơn chấm
      const hit = svg('circle', { cx: x(i), cy: y(p.total), r: 16, class: 'hit', tabindex: 0, 'aria-label': `${p.name}: ${p.total}` });
      const show = () => {
        fill(tip,
          el('b', { text: p.name }),
          el('div', { class: 'muted', text: formatDate(p.examDate, true) }),
          el('div', { text: `Tổng ${p.total}${p.delta != null ? ` (${signed(p.delta)})` : ''}` }),
          el('div', { text: `L ${p.lScore} · R ${p.rScore}` }),
        );
        tip.hidden = false;
        const rect = $('chart').getBoundingClientRect();
        const left = (x(i) / W) * rect.width;
        tip.style.left = `${Math.min(Math.max(left, 70), rect.width - 70)}px`;
        tip.style.top = `${(y(p.total) / H) * rect.height}px`;
      };
      hit.addEventListener('mouseenter', show);
      hit.addEventListener('focus', show);
      hit.addEventListener('mouseleave', () => (tip.hidden = true));
      hit.addEventListener('blur', () => (tip.hidden = true));
      hit.addEventListener('click', () => openForm(data.exams.find((e) => e.id === p.id)));
      root.append(hit);
    });
    $('chart').replaceChildren(root, tip);
  }

  // ---------- Đề theo lộ trình ----------
  function renderPlanned() {
    const panel = $('planned-panel');
    panel.hidden = data.planned.length === 0;
    if (!data.planned.length) return;
    const today = data.exam?.today;
    $('plan-link').href = `/plan?id=${data.planned[0].planId}`;
    $('planned').replaceChildren(
      ...data.planned.map((p) => {
        const logged = p.examId != null ? data.exams.find((e) => e.id === p.examId) : null;
        const due = !logged && p.date <= today;
        return el('li', { class: `planned-item${p.date === today ? ' today' : ''}${due && p.date < today ? ' overdue' : ''}` }, [
          el('span', { class: 'planned-when muted small', text: `Buổi ${p.dayIndex} · ${weekday(p.date)} ${formatDate(p.date)}` }),
          el('b', { text: p.name }),
          logged
            ? el('button', {
                type: 'button',
                class: 'link-btn',
                text: logged.total != null ? `✔ ${logged.total}` : '✔ Đã ghi',
                title: 'Xem / sửa',
                onclick: () => openForm(logged),
              })
            : el('button', {
                type: 'button',
                class: `btn btn-sm ${due ? 'btn-auto' : 'btn-ghost'}`,
                text: 'Ghi điểm',
                onclick: () => openForm(null, { name: p.name, examDate: p.date, isFullTest: p.isFullTest }),
              }),
        ]);
      }),
    );
  }

  // ---------- Bảng điểm ----------
  const cell = (text, cls = '') => el('td', { class: cls, text: text == null ? '' : String(text) });

  function renderTable() {
    const rows = [...data.exams].reverse(); // mới nhất lên đầu
    $('empty').hidden = rows.length > 0;
    $('rows').replaceChildren(
      ...rows.map((e) =>
        el('tr', { class: `clickable${e.id === editing ? ' selected' : ''}`, title: 'Bấm để sửa', onclick: () => openForm(e) }, [
          el('td', {}, [el('b', { text: e.name }), !e.isFullTest && el('span', { class: 'badge badge-muted', text: 'mini' })]),
          cell(`${weekday(e.examDate)} ${formatDate(e.examDate, true)}`, 'nowrap'),
          cell(e.lCorrect, 'num hide-sm'),
          cell(e.rCorrect, 'num hide-sm'),
          cell(e.lScore, 'num hide-sm'),
          cell(e.rScore, 'num hide-sm'),
          el('td', { class: 'num' }, [e.total != null && el('b', { text: String(e.total) })]),
          cell(signed(e.delta), `num ${deltaClass(e.delta)}`),
          cell(e.gap, 'num hide-sm'),
          cell(e.weakestPart ? `Part ${e.weakestPart}` : '', 'hide-sm'),
          cell(e.note, 'hide-sm note-cell'),
        ]),
      ),
    );
  }

  // ---------- Form ghi / sửa ----------
  const numOrNull = (v) => (v === '' ? null : Number(v));

  function updatePreview() {
    const l = numOrNull(form.lScore.value);
    const r = numOrNull(form.rScore.value);
    const target = data?.exam?.targetScore;
    $('total-preview').textContent =
      l != null && r != null ? `Tổng: ${l + r}/990${target ? ` · ${l + r >= target ? 'đạt mục tiêu ✔' : `còn thiếu ${target - l - r}`}` : ''}` : '';
  }
  form.addEventListener('input', updatePreview);

  function openForm(exam, preset = {}) {
    editing = exam?.id ?? null;
    form.reset();
    const v = exam ?? preset;
    form.name.value = v.name ?? '';
    form.examDate.value = v.examDate ?? data.exam?.today ?? '';
    form.isFullTest.value = String(v.isFullTest ?? true);
    for (const k of ['lCorrect', 'rCorrect', 'lScore', 'rScore', 'weakestPart']) form[k].value = exam?.[k] ?? '';
    form.note.value = exam?.note ?? '';
    $('form-title').textContent = exam ? `Sửa điểm: ${exam.name}` : 'Ghi điểm đề';
    $('btn-save').textContent = exam ? 'Lưu thay đổi' : 'Lưu điểm';
    $('btn-delete').hidden = !exam;
    form.hidden = false;
    updatePreview();
    renderTable();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    (exam ? form.lScore : v.name ? form.lCorrect : form.name).focus({ preventScroll: true });
  }

  function closeForm() {
    form.hidden = true;
    editing = null;
    renderTable();
  }

  $('btn-add').addEventListener('click', () => {
    // Gợi ý buổi làm đề chưa ghi gần nhất đã tới hạn
    const next = data.planned.find((p) => p.examId == null && p.date <= data.exam?.today);
    openForm(null, next ? { name: next.name, examDate: next.date, isFullTest: next.isFullTest } : {});
  });
  $('btn-cancel').addEventListener('click', closeForm);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      name: form.name.value.trim(),
      examDate: form.examDate.value || undefined,
      isFullTest: form.isFullTest.value === 'true',
      lCorrect: numOrNull(form.lCorrect.value),
      rCorrect: numOrNull(form.rCorrect.value),
      lScore: numOrNull(form.lScore.value),
      rScore: numOrNull(form.rScore.value),
      weakestPart: numOrNull(form.weakestPart.value),
      note: form.note.value.trim(),
    };
    if (!body.name) {
      form.name.focus();
      return toast('Nhập tên đề', 'error');
    }
    const button = $('btn-save');
    button.disabled = true;
    const res = editing
      ? await api(`/api/exams/${editing}`, { method: 'PATCH', body })
      : await api('/api/exams', { method: 'POST', body });
    button.disabled = false;
    if (!res.ok) {
      const field = res.data?.fields && Object.keys(res.data.fields)[0];
      if (field && form[field]) form[field].focus();
      return toast(res.data?.error ?? 'Không lưu được', 'error');
    }
    toast(editing ? 'Đã lưu thay đổi' : `Đã ghi điểm ${body.name}`);
    closeForm();
    await load();
  });

  $('btn-delete').addEventListener('click', async () => {
    if (!editing) return;
    const exam = data.exams.find((x) => x.id === editing);
    if (!confirm(`Xóa điểm đề "${exam?.name}"?`)) return;
    const res = await api(`/api/exams/${editing}`, { method: 'DELETE' });
    if (!res.ok) return toast(res.data?.error ?? 'Không xóa được', 'error');
    toast('Đã xóa');
    closeForm();
    await load();
  });

  await load();
  if (new URLSearchParams(location.search).get('new') === '1') $('btn-add').click();
}
