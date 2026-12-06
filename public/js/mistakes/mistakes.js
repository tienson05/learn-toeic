/**
 * Trang Sổ lỗi sai (thay file 02_So_Loi_Sai.xlsx):
 *   tab "Ghi & tra lỗi": form ghi câu sai + danh sách có lọc
 *   tab "Thống kê":       loại lỗi × Part (3 loại nhiều nhất = điểm yếu), tình trạng, giai đoạn, chủ điểm
 *   tab "3 điểm yếu":     ghi 3 điểm yếu nhất theo các mốc
 * Câu sai có nội dung → thành thẻ "làm lại" trong trang Ôn tập (thay cột "Làm lại lần 1 / 2").
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { debounce, el, isTyping, toast } from '../ui.js';
import { PARTS } from '../vocab/constants.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

const ANSWERS = ['A', 'B', 'C', 'D'];
const OTHER = '__other';
const STATUS = {
  pending: { label: 'Chưa làm lại', cls: '' },
  relearn: { label: 'Cần ôn tiếp', cls: 'badge-danger' },
  learning: { label: 'Gần nắm', cls: 'badge-own' },
  mastered: { label: 'Đã nắm', cls: 'badge-ok' },
  off: { label: 'Không ôn', cls: 'badge-muted' },
};
const IMPROVED = { yes: 'Có', partial: 'Một phần', no: 'Chưa' };
/** Các mốc kiểm tra lại (giống sheet "Điểm yếu" của Excel). */
const MILESTONES = [
  'Sau đề chẩn đoán',
  'Hết tuần Part 3 + Part 5–6',
  'Sau mini test',
  'Trước giai đoạn luyện đề full',
  'Sau Đề 4',
  'Trước thi (ôn toàn bộ sổ lỗi sai)',
];

const formatDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
const formatShort = (iso) => (iso ? iso.split('-').reverse().slice(0, 2).join('/') : '');

if (user) {
  const form = $('mistake-form');
  const filters = { q: $('f-q'), part: $('f-part'), skill: $('f-skill'), errorType: $('f-type'), status: $('f-status'), sort: $('f-sort') };
  let options = { errorTypes: [], customErrorTypes: [], sources: [], topics: [], last: null, today: '', planDay: null };
  let editing = null; // câu đang sửa
  let stats = null;
  let statsStale = true;

  // ---------- Tabs (#stats, #weak giữ khi tải lại trang) ----------
  const tabs = [...document.querySelectorAll('.tab')];
  function showTab(name) {
    for (const t of tabs) {
      const active = t.dataset.tab === name;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    }
    for (const p of document.querySelectorAll('[data-panel]')) p.hidden = p.dataset.panel !== name;
    history.replaceState(null, '', `${location.pathname}${location.search}${name === 'log' ? '' : `#${name}`}`);
    if (name === 'stats' && statsStale) loadStats();
    if (name === 'weak') loadWeak();
  }
  for (const t of tabs) t.addEventListener('click', () => showTab(t.dataset.tab));
  const tabFromHash = () => (['stats', 'weak'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'log');
  window.addEventListener('hashchange', () => showTab(tabFromHash()));

  // ---------- Lựa chọn trong form / bộ lọc ----------
  for (const [value, label] of Object.entries(PARTS)) {
    form.toeicPart.append(el('option', { value, text: label }));
    filters.part.append(el('option', { value, text: label }));
  }
  for (const a of ANSWERS) {
    form.chosenAnswer.append(el('option', { value: a, text: a }));
    form.correctAnswer.append(el('option', { value: a, text: a }));
  }
  for (const [value, s] of Object.entries(STATUS)) filters.status.append(el('option', { value, text: s.label }));
  $('milestone-list').append(...MILESTONES.map((m) => el('option', { value: m })));

  async function loadOptions() {
    const { ok, data } = await api('/api/mistakes/options');
    if (!ok) return;
    options = data;
    const types = [...data.errorTypes, ...data.customErrorTypes];
    const keepType = form.errorType.value;
    form.errorType.replaceChildren(
      el('option', { value: '', text: '— chọn —' }),
      ...types.map((t) => el('option', { value: t, text: t })),
      el('option', { value: OTHER, text: 'Khác… (tự gõ)' }),
    );
    form.errorType.value = keepType;
    const keepFilter = filters.errorType.value || new URLSearchParams(location.search).get('errorType') || '';
    filters.errorType.replaceChildren(el('option', { value: '', text: 'Mọi loại lỗi' }), ...types.map((t) => el('option', { value: t, text: t })));
    filters.errorType.value = keepFilter;
    $('source-list').replaceChildren(...data.sources.map((s) => el('option', { value: s })));
    $('topic-list').replaceChildren(...data.topics.map((t) => el('option', { value: t })));
  }

  form.errorType.addEventListener('change', () => {
    $('other-type').hidden = form.errorType.value !== OTHER;
    if (form.errorType.value === OTHER) form.errorTypeOther.focus();
  });

  // ---------- Form ghi / sửa ----------
  /** Câu mới: ngày hôm nay; buổi, nguồn, Part lấy theo câu vừa ghi hôm nay. */
  function resetForm({ keepContext = true } = {}) {
    const ctx = keepContext
      ? { mistakeDate: form.mistakeDate.value, sessionNo: form.sessionNo.value, source: form.source.value, toeicPart: form.toeicPart.value }
      : null;
    form.reset();
    editing = null;
    $('form-title').replaceChildren('Ghi câu sai ', el('span', { class: 'kbd', title: 'Phím tắt', text: 'N' }));
    $('btn-cancel').hidden = true;
    $('btn-save').textContent = 'Lưu câu sai';
    $('other-type').hidden = true;
    clearInvalid();
    if (ctx) {
      form.mistakeDate.value = ctx.mistakeDate || options.today;
      form.sessionNo.value = ctx.sessionNo;
      form.source.value = ctx.source;
      form.toeicPart.value = ctx.toeicPart;
    } else {
      form.mistakeDate.value = options.today;
      const last = options.last;
      const sameDay = last && last.mistakeDate === options.today;
      form.sessionNo.value = (sameDay ? last.sessionNo : null) ?? options.planDay ?? '';
      if (sameDay) {
        form.source.value = last.source ?? '';
        form.toeicPart.value = last.toeicPart ?? '';
      }
    }
  }

  function fillForm(m) {
    resetForm({ keepContext: false });
    editing = m;
    $('form-title').textContent = `Sửa câu sai – ${formatDate(m.mistakeDate)}${m.questionNo ? ` · câu ${m.questionNo}` : ''}`;
    $('btn-cancel').hidden = false;
    $('btn-save').textContent = 'Lưu thay đổi';
    form.mistakeDate.value = m.mistakeDate;
    form.sessionNo.value = m.sessionNo ?? '';
    form.toeicPart.value = m.toeicPart;
    for (const k of ['source', 'questionNo', 'chosenAnswer', 'correctAnswer', 'topic', 'content', 'whyWrong', 'lesson', 'note']) form[k].value = m[k] ?? '';
    const known = [...options.errorTypes, ...options.customErrorTypes].includes(m.errorType);
    form.errorType.value = known ? m.errorType : OTHER;
    $('other-type').hidden = known;
    form.errorTypeOther.value = known ? '' : m.errorType;
    form.review.checked = m.review;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.content.focus({ preventScroll: true });
  }

  function clearInvalid() {
    for (const node of form.querySelectorAll('[aria-invalid]')) node.removeAttribute('aria-invalid');
  }

  function formBody() {
    const text = (name) => form[name].value.trim();
    return {
      mistakeDate: form.mistakeDate.value || undefined,
      sessionNo: form.sessionNo.value ? Number(form.sessionNo.value) : null,
      source: text('source'),
      toeicPart: form.toeicPart.value ? Number(form.toeicPart.value) : undefined,
      questionNo: text('questionNo'),
      chosenAnswer: form.chosenAnswer.value || null,
      correctAnswer: form.correctAnswer.value || null,
      errorType: form.errorType.value === OTHER ? text('errorTypeOther') : form.errorType.value,
      topic: text('topic'),
      content: text('content'),
      whyWrong: text('whyWrong'),
      lesson: text('lesson'),
      note: text('note'),
      review: form.review.checked,
    };
  }

  async function save() {
    clearInvalid();
    const body = formBody();
    const button = $('btn-save');
    button.disabled = true;
    const { ok, data } = editing
      ? await api(`/api/mistakes/${editing.id}`, { method: 'PATCH', body })
      : await api('/api/mistakes', { method: 'POST', body });
    button.disabled = false;
    if (!ok) {
      for (const name of Object.keys(data?.fields ?? {})) {
        const field = name === 'errorType' && form.errorType.value === OTHER ? form.errorTypeOther : form[name];
        field?.setAttribute('aria-invalid', 'true');
      }
      form.querySelector('[aria-invalid]')?.focus();
      return toast(data?.error ?? 'Không lưu được', 'error');
    }
    const m = data.mistake;
    const due = m.card && !m.card.suspended && m.status === 'pending' ? ` – làm lại từ ${formatShort(m.card.dueDate)}` : '';
    toast(editing ? 'Đã lưu thay đổi' : `Đã ghi câu sai${due}`);
    if (!editing && m.review && !m.content) toast('Chưa có nội dung câu nên chưa tạo thẻ làm lại', 'info', 4000);
    statsStale = true;
    const wasEditing = Boolean(editing);
    resetForm({ keepContext: !wasEditing });
    if (!wasEditing) form.questionNo.focus();
    await Promise.all([loadOptions(), load()]);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  });
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      save();
    }
  });
  $('btn-cancel').addEventListener('click', () => resetForm({ keepContext: false }));

  // ---------- Danh sách ----------
  const params = new URLSearchParams(location.search);
  const state = { page: Number(params.get('page')) || 1 };
  filters.q.value = params.get('q') ?? '';
  filters.part.value = params.get('part') ?? '';
  filters.skill.value = params.get('skill') ?? '';
  filters.status.value = params.get('status') ?? '';
  filters.sort.value = params.get('sort') ?? 'newest';

  function currentQuery() {
    const q = new URLSearchParams();
    if (filters.q.value.trim()) q.set('q', filters.q.value.trim());
    for (const key of ['part', 'skill', 'errorType', 'status']) if (filters[key].value) q.set(key, filters[key].value);
    if (filters.sort.value !== 'newest') q.set('sort', filters.sort.value);
    if (state.page > 1) q.set('page', String(state.page));
    return q;
  }

  function statusBadge(m) {
    const s = STATUS[m.status] ?? STATUS.pending;
    const title = m.card && m.status !== 'off'
      ? `Làm lại ${m.card.reps} lần · lần tới ${formatDate(m.card.dueDate)}${m.card.suspended ? ' (tạm dừng)' : ''}`
      : m.review ? 'Chưa có nội dung câu nên chưa có thẻ làm lại' : 'Không làm lại câu này';
    return el('span', { class: `badge ${s.cls}`, title, text: s.label });
  }

  function item(m) {
    const head = [
      formatDate(m.mistakeDate),
      m.sessionNo && `Buổi ${m.sessionNo}`,
      m.source,
      `Part ${m.toeicPart}`,
      m.questionNo && `Câu ${m.questionNo}`,
    ].filter(Boolean).join(' · ');
    const answer = (m.chosenAnswer || m.correctAnswer) &&
      el('span', { class: 'answer-pair', title: 'Đã chọn → đáp án đúng' }, [
        el('s', { text: m.chosenAnswer ?? '?' }), ' → ', el('b', { text: m.correctAnswer ?? '?' }),
      ]);
    const nextReview = m.card && !m.card.suspended && m.status !== 'mastered' && m.status !== 'off'
      ? el('span', { class: 'muted small', text: `Làm lại: ${formatShort(m.card.dueDate)}` })
      : null;

    return el('li', { class: 'mistake-item', id: `m-${m.id}` }, [
      el('div', { class: 'mistake-head' }, [
        el('span', { class: 'muted small', text: head }),
        answer,
        el('span', { class: 'badge badge-warn', text: m.errorType }),
        statusBadge(m),
        nextReview,
      ]),
      m.topic && el('p', { class: 'small topic', text: `Chủ điểm: ${m.topic}` }),
      m.content && el('div', { class: 'mistake-content', text: m.content }),
      m.whyWrong && el('p', { class: 'small' }, [el('b', { text: 'Vì sao sai: ' }), m.whyWrong]),
      m.lesson && el('p', { class: 'small mnemonic', text: `💡 ${m.lesson}` }),
      m.note && el('p', { class: 'small muted', text: m.note }),
      el('div', { class: 'item-actions' }, [
        el('button', { type: 'button', class: 'link-btn', text: 'Sửa', onclick: () => fillForm(m) }),
        el('button', {
          type: 'button',
          class: 'link-btn danger',
          text: 'Xóa',
          onclick: async () => {
            if (!confirm('Xóa câu sai này?\nThẻ làm lại của câu này cũng bị xóa.')) return;
            const { ok, data } = await api(`/api/mistakes/${m.id}`, { method: 'DELETE' });
            if (!ok) return toast(data?.error ?? 'Không xóa được', 'error');
            toast('Đã xóa');
            if (editing?.id === m.id) resetForm({ keepContext: false });
            statsStale = true;
            load();
          },
        }),
      ]),
    ]);
  }

  let requestNo = 0;
  async function load() {
    const query = currentQuery();
    history.replaceState(null, '', `${query.size ? `?${query}` : location.pathname}${location.hash}`);
    const mine = ++requestNo;
    const { ok, data } = await api(`/api/mistakes?${query}`);
    if (mine !== requestNo) return;
    if (!ok) return toast(data?.error ?? 'Không tải được sổ lỗi sai', 'error');
    if (data.pages && state.page > data.pages && data.total) {
      state.page = data.pages;
      return load();
    }
    $('list').replaceChildren(...data.items.map(item));
    const filtered = ['q', 'part', 'skill', 'errorType', 'status'].some((k) => query.has(k));
    $('summary').textContent = data.total ? `${data.total} câu sai${filtered ? ' khớp bộ lọc' : ' đã ghi'}` : '';
    $('empty').hidden = data.total > 0;
    $('empty').textContent = filtered ? 'Không có câu nào khớp bộ lọc.' : 'Chưa ghi câu sai nào – chữa đề xong thì ghi vào form phía trên nhé 👆';
    $('pager').hidden = data.pages <= 1;
    $('page-info').textContent = `Trang ${data.page} / ${data.pages}`;
    $('prev').disabled = data.page <= 1;
    $('next').disabled = data.page >= data.pages;
  }

  const reload = () => {
    state.page = 1;
    load();
  };
  filters.q.addEventListener('input', debounce(reload, 300));
  for (const key of ['part', 'skill', 'errorType', 'status', 'sort']) filters[key].addEventListener('change', reload);
  $('prev').addEventListener('click', () => { state.page--; load(); });
  $('next').addEventListener('click', () => { state.page++; load(); });

  // ---------- Thống kê ----------
  function filterBy(errorType, part) {
    filters.errorType.value = errorType ?? '';
    filters.part.value = part ? String(part) : '';
    filters.q.value = '';
    filters.skill.value = '';
    filters.status.value = '';
    showTab('log');
    reload();
    $('list').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function stat(value, label, cls = '') {
    return el('div', { class: `stat ${cls}` }, [el('div', { class: 'stat-value', text: String(value) }), el('div', { class: 'stat-label', text: label })]);
  }

  async function loadStats() {
    const { ok, data } = await api('/api/mistakes/stats');
    if (!ok) return toast(data?.error ?? 'Không tải được thống kê', 'error');
    stats = data;
    statsStale = false;
    const box = $('stats-box');
    if (!data.total) {
      box.replaceChildren(el('h2', { text: 'Thống kê lỗi sai' }), el('p', { class: 'empty', text: 'Chưa có câu sai nào để thống kê.' }));
      return;
    }
    const pct = (x) => `${Math.round(x * 100)}%`;
    const cell = (n, type, part) =>
      el('td', { class: `num${n ? ' clickable' : ' zero'}`, title: n ? 'Xem các câu này' : null, onclick: n ? () => filterBy(type, part) : null, text: n ? String(n) : '·' });

    box.replaceChildren(
      el('h2', { text: 'Thống kê lỗi sai' }),
      el('div', { class: 'stats' }, [
        stat(data.total, 'Tổng câu sai'),
        stat(data.listening, 'Listening (Part 1–4)'),
        stat(data.reading, 'Reading (Part 5–7)'),
        stat(data.byStatus.pending, STATUS.pending.label),
        stat(data.byStatus.relearn, STATUS.relearn.label, 'stat-danger'),
        stat(data.byStatus.learning, STATUS.learning.label),
        stat(data.byStatus.mastered, STATUS.mastered.label, 'stat-ok'),
      ]),
      data.weakest.length > 0 &&
        el('p', { class: 'weak-line' }, [el('b', { text: '🎯 Điểm yếu cần ưu tiên: ' }), data.weakest.join(' · ')]),
      el('h3', { text: 'Số câu sai theo Loại lỗi × Part' }),
      el('p', { class: 'muted small', text: 'Ô đỏ = 3 loại lỗi nhiều nhất. Bấm vào một ô để xem các câu đó.' }),
      el('div', { class: 'table-wrap' }, el('table', { class: 'table matrix' }, [
        el('thead', {}, el('tr', {}, [
          el('th', { text: 'Loại lỗi' }),
          ...[1, 2, 3, 4, 5, 6, 7].map((p) => el('th', { class: 'num', text: `P${p}` })),
          el('th', { class: 'num', text: 'Tổng' }),
          el('th', { class: 'num', text: '%' }),
          el('th', { class: 'num', text: 'Hạng' }),
        ])),
        el('tbody', {}, data.matrix.map((r) =>
          el('tr', { class: r.weak ? 'weak' : '' }, [
            el('td', { class: r.total ? 'clickable' : 'muted', onclick: r.total ? () => filterBy(r.errorType) : null, text: r.errorType }),
            ...r.parts.map((n, i) => cell(n, r.errorType, i + 1)),
            el('td', { class: 'num total', text: r.total ? String(r.total) : '·' }),
            el('td', { class: 'num', text: r.total ? pct(r.percent) : '' }),
            el('td', { class: 'num rank', text: r.rank ? String(r.rank) : '' }),
          ]),
        )),
        el('tfoot', {}, el('tr', {}, [
          el('td', { text: 'TỔNG' }),
          ...data.partTotals.map((n, i) => el('td', { class: `num${n ? ' clickable' : ''}`, onclick: n ? () => filterBy('', i + 1) : null, text: n ? String(n) : '·' })),
          el('td', { class: 'num total', text: String(data.total) }),
          el('td', { class: 'num', text: '100%' }),
          el('td'),
        ])),
      ])),
      el('div', { class: 'stats-cols' }, [
        el('div', {}, [
          el('h3', { text: 'Theo giai đoạn (cột Buổi)' }),
          el('table', { class: 'table' }, [
            el('tbody', {}, [
              ...data.stages.map((s) => el('tr', {}, [el('td', { text: `${s.label} (buổi ${s.from}–${s.to})` }), el('td', { class: 'num', text: String(s.count) })])),
              data.noSession > 0 && el('tr', {}, [el('td', { class: 'muted', text: 'Chưa ghi buổi' }), el('td', { class: 'num muted', text: String(data.noSession) })]),
            ]),
          ]),
        ]),
        el('div', {}, [
          el('h3', { text: 'Chủ điểm sai nhiều nhất' }),
          data.topTopics.length
            ? el('ol', { class: 'top-topics' }, data.topTopics.map((t) => el('li', {}, [t.topic, el('span', { class: 'muted', text: ` – ${t.count} câu` })])))
            : el('p', { class: 'muted small', text: 'Ghi cột "Chủ điểm cụ thể" để thấy chủ điểm hay sai.' }),
        ]),
      ]),
    );
  }

  // ---------- 3 điểm yếu nhất ----------
  const weakForm = $('weak-form');
  let weakEditing = null;

  function resetWeak() {
    weakForm.reset();
    weakEditing = null;
    weakForm.checkpointDate.value = options.today;
    $('weak-title').textContent = 'Ghi 3 điểm yếu nhất';
    $('weak-cancel').hidden = true;
    $('weak-save').textContent = 'Lưu mốc';
  }

  async function fillWeakFromStats() {
    if (statsStale || !stats) {
      const { ok, data } = await api('/api/mistakes/stats');
      if (!ok) return;
      stats = data;
      statsStale = false;
    }
    if (!stats.weakest.length) return toast('Chưa có câu sai nào để lấy điểm yếu', 'info');
    ['w1', 'w2', 'w3'].forEach((name, i) => (weakForm[name].value = stats.weakest[i] ?? ''));
  }
  $('btn-fill-weak').addEventListener('click', fillWeakFromStats);
  $('weak-cancel').addEventListener('click', resetWeak);

  weakForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      label: weakForm.label.value.trim(),
      checkpointDate: weakForm.checkpointDate.value || undefined,
      weaknesses: ['w1', 'w2', 'w3'].map((n) => weakForm[n].value.trim()),
      actionPlan: weakForm.actionPlan.value.trim(),
      improved: weakForm.improved.value || null,
    };
    const { ok, data } = weakEditing
      ? await api(`/api/weak-points/${weakEditing.id}`, { method: 'PATCH', body })
      : await api('/api/weak-points', { method: 'POST', body });
    if (!ok) return toast(data?.error ?? 'Không lưu được', 'error');
    toast(weakEditing ? 'Đã lưu thay đổi' : 'Đã ghi mốc');
    resetWeak();
    loadWeak();
  });

  function weakRow(w) {
    return el('tr', {}, [
      el('td', {}, [el('b', { text: w.label || '—' }), el('div', { class: 'muted small', text: formatDate(w.checkpointDate) })]),
      el('td', {}, w.weaknesses.length ? el('ol', { class: 'weak-items' }, w.weaknesses.map((x) => el('li', { text: x }))) : el('span', { class: 'muted', text: '—' })),
      el('td', { class: 'hide-sm pre', text: w.actionPlan ?? '' }),
      el('td', {}, w.improved ? el('span', { class: `badge ${w.improved === 'yes' ? 'badge-ok' : w.improved === 'no' ? 'badge-danger' : 'badge-warn'}`, text: IMPROVED[w.improved] }) : ''),
      el('td', { class: 'nowrap' }, [
        el('button', {
          type: 'button',
          class: 'link-btn',
          text: 'Sửa',
          onclick: () => {
            weakEditing = w;
            weakForm.label.value = w.label ?? '';
            weakForm.checkpointDate.value = w.checkpointDate;
            ['w1', 'w2', 'w3'].forEach((n, i) => (weakForm[n].value = w.weaknesses[i] ?? ''));
            weakForm.actionPlan.value = w.actionPlan ?? '';
            weakForm.improved.value = w.improved ?? '';
            $('weak-title').textContent = `Sửa mốc – ${w.label || formatDate(w.checkpointDate)}`;
            $('weak-cancel').hidden = false;
            $('weak-save').textContent = 'Lưu thay đổi';
            weakForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
          },
        }),
        el('button', {
          type: 'button',
          class: 'link-btn danger',
          text: 'Xóa',
          onclick: async () => {
            if (!confirm('Xóa mốc này?')) return;
            const { ok, data } = await api(`/api/weak-points/${w.id}`, { method: 'DELETE' });
            if (!ok) return toast(data?.error ?? 'Không xóa được', 'error');
            if (weakEditing?.id === w.id) resetWeak();
            loadWeak();
          },
        }),
      ]),
    ]);
  }

  async function loadWeak() {
    const { ok, data } = await api('/api/weak-points');
    if (!ok) return toast(data?.error ?? 'Không tải được', 'error');
    $('weak-rows').replaceChildren(...data.weakPoints.map(weakRow));
    $('weak-empty').hidden = data.weakPoints.length > 0;
  }

  // ---------- Phím tắt: N → form, / → tìm ----------
  document.addEventListener('keydown', (e) => {
    if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      showTab('log');
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      (form.toeicPart.value ? form.questionNo : form.toeicPart).focus({ preventScroll: true });
    }
    if (e.key === '/') {
      e.preventDefault();
      showTab('log');
      filters.q.focus();
    }
  });

  await loadOptions();
  resetForm({ keepContext: false });
  resetWeak();
  showTab(tabFromHash());
  await load();

  // Mở từ trang Ôn tập ("Sửa ↗"): /mistakes?id=…
  const openId = Number(params.get('id'));
  if (openId) {
    const { ok, data } = await api(`/api/mistakes/${openId}`);
    if (ok) {
      showTab('log');
      fillForm(data.mistake);
    } else toast(data?.error ?? 'Không tìm thấy câu sai', 'error');
  }
}
