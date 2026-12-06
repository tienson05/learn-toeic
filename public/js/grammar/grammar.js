/**
 * Trang Ngữ pháp & Reading (thay 04_Ngu_Phap_Reading.xlsx – sheet "Chủ điểm ngữ pháp" + "Tốc độ làm bài"):
 *   - chủ điểm: quy tắc, dấu hiệu, ví dụ, lỗi hay mắc, số câu luyện / đúng, mức nắm vững, ngày ôn lại;
 *   - tốc độ: bấm giờ Part 5–7, tự tính giây/câu, % đúng, đạt thời gian mục tiêu.
 * (Bẫy Reading ghi ở Sổ lỗi sai.)
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { debounce, el, toast } from '../ui.js';
import { formatDate, weekday } from '../plan/shared.js';
import { renderLesson } from './lesson.js';
import { renderQuiz, startQuiz } from './quiz.js';

const $ = (id) => document.getElementById(id);
const fill = (node, ...kids) => node.replaceChildren(...kids.filter((k) => k != null && k !== false));
const user = await mountLayout();

/** Cột "Mức nắm vững" của Excel + số ngày gợi ý đến lần ôn lại. */
const MASTERY = {
  not_started: { label: 'Chưa học', cls: 'badge-muted', reviewIn: null },
  vague: { label: 'Mơ hồ', cls: 'badge-warn', reviewIn: 2 },
  ok: { label: 'Tạm ổn', cls: 'badge-own', reviewIn: 7 },
  solid: { label: 'Vững', cls: 'badge-ok', reviewIn: 21 },
};

/** Phút/câu mục tiêu & số câu mỗi Part trong 1 đề (giống server). */
const TARGET_MIN_PER_Q = { 5: 12 / 30, 6: 8 / 16, 7: 55 / 54 };
const PART_SIZE = { 5: 30, 6: 16, 7: 54 };

const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const pct = (c, t) => (t > 0 ? Math.round((c / t) * 100) : null);
const numOrNull = (v) => (v === '' || v == null ? null : Number(v));

/** "13:40" → 13.67 · "14,5" → 14.5 · "" → null · sai → NaN */
function parseMinutes(text) {
  const s = String(text ?? '').trim().replace(',', '.');
  if (!s) return null;
  const m = s.match(/^(\d+):([0-5]?\d)$/);
  if (m) return Math.round((Number(m[1]) + Number(m[2]) / 60) * 100) / 100;
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}
/** 13.67 → "13:40" */
function mmss(minutes) {
  if (minutes == null) return '';
  const total = Math.round(minutes * 60);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

if (user) {
  // ---------- Tabs (#speed giữ khi tải lại trang) ----------
  const tabs = [...document.querySelectorAll('.tab')];
  let speedLoaded = false;
  function showTab(name) {
    for (const t of tabs) {
      const active = t.dataset.tab === name;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    }
    for (const p of document.querySelectorAll('[data-panel]')) p.hidden = p.dataset.panel !== name;
    history.replaceState(null, '', `${location.pathname}${location.search}${name === 'grammar' ? '' : `#${name}`}`);
    if (name === 'speed' && !speedLoaded) loadSpeed();
  }
  for (const t of tabs) t.addEventListener('click', () => showTab(t.dataset.tab));
  const tabFromHash = () => (location.hash === '#speed' ? 'speed' : 'grammar');
  window.addEventListener('hashchange', () => showTab(tabFromHash()));

  // =====================================================================
  // CHỦ ĐIỂM NGỮ PHÁP
  // =====================================================================
  let g = null; // { topics, summary, today, plan }
  const openTopics = new Set();
  const openLessons = new Set(); // chủ điểm đang mở "Bài học chi tiết"
  const quizzes = new Map(); // id chủ điểm → trạng thái bài luyện đang làm (giữ khi vẽ lại)
  const CATEGORY = { grammar: '📘 Ngữ pháp – Part 5 & 6', reading: '📗 Đọc hiểu – Part 6 & 7' };
  const topicForm = $('topic-form');
  let editingTopic = null;

  async function loadGrammar() {
    const res = await api('/api/grammar-topics');
    if (!res.ok) return toast(res.data?.error ?? 'Không tải được chủ điểm', 'error');
    g = res.data;
    renderGrammarOverview();
    renderTopics();
  }

  /** Ngày của buổi gợi ý theo lộ trình đang học. */
  const dayDate = (day) => (g.plan && day ? addDays(g.plan.startDate, day - 1) : null);
  const isToday = (t) => g.plan && t.suggestedDay === g.plan.todayIndex;
  const isDue = (t) => t.reviewDate && t.reviewDate <= g.today;

  function stat(value, label, cls = '') {
    return el('div', { class: `stat ${cls}` }, [el('div', { class: 'stat-value', text: String(value) }), el('div', { class: 'stat-label', text: label })]);
  }

  function renderGrammarOverview() {
    const s = g.summary;
    const acc = pct(s.correct, s.practiced);
    fill(
      $('g-overview'),
      stat(`${s.byMastery.solid}/${s.total}`, 'Vững', 'stat-ok'),
      stat(s.byMastery.ok, 'Tạm ổn'),
      stat(s.byMastery.vague, 'Mơ hồ'),
      stat(s.byMastery.not_started, 'Chưa học'),
      stat(acc != null ? `${acc}%` : '—', `Đúng khi luyện${s.practiced ? ` (${s.correct}/${s.practiced})` : ''}`),
      stat(s.due, 'Cần ôn lại hôm nay', s.due ? 'stat-danger' : ''),
      stat(s.questions, 'Câu luyện có sẵn'),
    );
    const today = g.topics.filter(isToday);
    fill(
      $('g-today'),
      today.length > 0 && el('span', {}, [
        `📌 Buổi ${g.plan.todayIndex} hôm nay: `,
        ...today.flatMap((t, i) => [i > 0 && ', ', el('button', { type: 'button', class: 'link-btn', text: t.title, onclick: () => focusTopic(t.id) })]).filter(Boolean),
      ]),
    );
  }

  function matches(t) {
    const q = $('g-q').value.trim().toLowerCase();
    const m = $('g-mastery').value;
    const c = $('g-category').value;
    if (c && t.category !== c) return false;
    if (m && t.mastery !== m) return false;
    if ($('g-due').checked && !isDue(t)) return false;
    if (q && ![t.title, t.rules, t.signals, t.example, t.commonMistake, t.lesson].some((x) => x?.toLowerCase().includes(q))) return false;
    return true;
  }

  function renderTopics() {
    const list = g.topics.filter(matches);
    $('topics-empty').hidden = list.length > 0;
    // Nhóm theo Ngữ pháp / Đọc hiểu (danh sách đã sắp theo nhóm từ server)
    const kids = [];
    let last = null;
    for (const t of list) {
      if (t.category !== last) {
        last = t.category;
        const n = list.filter((x) => x.category === last).length;
        kids.push(el('h3', { class: 'topic-group', text: `${CATEGORY[last] ?? last} · ${n} chủ điểm` }));
      }
      kids.push(topicCard(t));
    }
    $('topics').replaceChildren(...kids);
  }
  $('g-category').addEventListener('change', renderTopics);
  $('g-q').addEventListener('input', debounce(renderTopics, 200));
  $('g-mastery').addEventListener('change', renderTopics);
  $('g-due').addEventListener('change', renderTopics);

  function focusTopic(id) {
    $('g-q').value = '';
    $('g-mastery').value = '';
    $('g-category').value = '';
    $('g-due').checked = false;
    openTopics.add(id);
    renderTopics();
    document.querySelector(`[data-topic="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function block(label, text) {
    return text ? el('div', { class: 'topic-block' }, [el('div', { class: 'topic-label', text: label }), el('div', { class: 'pre', text })]) : null;
  }

  function topicCard(t) {
    const m = MASTERY[t.mastery];
    const acc = pct(t.correct, t.practiced);
    const date = dayDate(t.suggestedDay);
    const card = el('details', { class: `panel topic${isToday(t) ? ' today' : ''}`, dataset: { topic: t.id }, open: openTopics.has(t.id) });
    card.addEventListener('toggle', () => (card.open ? openTopics.add(t.id) : openTopics.delete(t.id)));

    const summary = el('summary', { class: 'topic-head' }, [
      el('span', { class: 'topic-day muted small', text: t.suggestedDay ? `Buổi ${t.suggestedDay}${date ? ` · ${weekday(date)} ${formatDate(date)}` : ''}` : 'Tự thêm' }),
      el('b', { class: 'topic-title', text: t.title }),
      el('span', { class: 'topic-meta' }, [
        t.practiced > 0 && el('span', { class: 'small muted', text: `${t.correct}/${t.practiced} · ${acc}%` }),
        isDue(t) && el('span', { class: 'badge badge-danger', text: 'Cần ôn' }),
        el('span', { class: `badge ${m.cls}`, text: m.label }),
      ]),
    ]);

    // --- Ghi 1 lần luyện ---
    const practice = el('form', { class: 'row practice-row', novalidate: true }, [
      el('span', { class: 'small', text: 'Ghi lần luyện:' }),
      el('input', { type: 'number', name: 'questions', min: 1, max: 1000, placeholder: 'số câu', 'aria-label': 'Số câu đã luyện' }),
      el('input', { type: 'number', name: 'correct', min: 0, max: 1000, placeholder: 'đúng', 'aria-label': 'Số câu đúng' }),
      el('button', { type: 'submit', class: 'btn btn-auto btn-sm', text: '＋ Cộng' }),
    ]);
    practice.addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = { questions: numOrNull(practice.questions.value), correct: numOrNull(practice.correct.value) };
      if (!body.questions) return practice.questions.focus();
      if (body.correct == null) return practice.correct.focus();
      const res = await api(`/api/grammar-topics/${t.id}/practice`, { method: 'POST', body });
      if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
      toast(`Đã cộng ${body.correct}/${body.questions} câu`);
      loadGrammar();
    });

    // --- Mức nắm vững + ngày ôn lại ---
    const reviewInput = el('input', { type: 'date', value: t.reviewDate ?? '', 'aria-label': 'Ngày ôn lại' });
    const masteryButtons = Object.entries(MASTERY).map(([value, info]) =>
      el('button', {
        type: 'button',
        class: `status-btn${t.mastery === value ? ' active' : ''}`,
        dataset: { mastery: value },
        text: info.label,
        onclick: async () => {
          // Đổi mức → gợi ý ngày ôn lại (Mơ hồ 2 ngày, Tạm ổn 1 tuần, Vững 3 tuần)
          const reviewDate = info.reviewIn ? addDays(g.today, info.reviewIn) : null;
          const res = await api(`/api/grammar-topics/${t.id}`, { method: 'PATCH', body: { mastery: value, reviewDate } });
          if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
          toast(reviewDate ? `${info.label} · ôn lại ${formatDate(reviewDate)}` : info.label);
          loadGrammar();
        },
      }),
    );
    reviewInput.addEventListener('change', async () => {
      const res = await api(`/api/grammar-topics/${t.id}`, { method: 'PATCH', body: { reviewDate: reviewInput.value || null } });
      if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
      toast('Đã đổi ngày ôn lại');
      loadGrammar();
    });

    // --- Bài học chi tiết ---
    let lesson = null;
    if (t.lesson) {
      lesson = el('details', { class: 'lesson-box', open: openLessons.has(t.id) }, [
        el('summary', { text: '📖 Bài học chi tiết' }),
      ]);
      // Vẽ nội dung khi mở lần đầu (đỡ nặng khi có ~30 chủ điểm)
      const draw = () => lesson.childElementCount === 1 && lesson.append(renderLesson(t.lesson));
      if (lesson.open) draw();
      lesson.addEventListener('toggle', () => {
        if (lesson.open) {
          openLessons.add(t.id);
          draw();
        } else openLessons.delete(t.id);
      });
    }

    // --- Luyện tập kiểu TOEIC ---
    const quizBox = el('div', { class: 'quiz-box' });
    const drawQuiz = () => {
      const state = quizzes.get(t.id);
      if (state && state.questions.length) {
        fill(quizBox, renderQuiz(t, state, {
          onChange: drawQuiz,
          onFinish: loadGrammar,
          onClose: () => (quizzes.delete(t.id), drawQuiz()),
        }));
      } else if (t.questionCount > 0) {
        fill(quizBox, el('button', {
          type: 'button',
          class: 'btn btn-auto btn-sm',
          text: `✍️ Luyện tập (${t.questionCount} câu)`,
          onclick: async () => {
            const state = await startQuiz(t.id);
            if (!state) return;
            quizzes.set(t.id, state);
            drawQuiz();
          },
        }));
      } else {
        fill(quizBox);
      }
    };
    drawQuiz();

    const body = el('div', { class: 'topic-body' }, [
      el('div', { class: 'topic-grid' }, [
        block('Quy tắc chính', t.rules),
        block(t.category === 'reading' ? 'Dấu hiệu / cách làm' : 'Dấu hiệu nhận biết (Part 5)', t.signals),
        block('Ví dụ', t.example),
        block('Lỗi mình hay mắc', t.commonMistake),
      ]),
      lesson,
      quizBox,
      el('div', { class: 'topic-actions' }, [
        el('div', { class: 'status-row' }, [el('span', { class: 'small', text: 'Mức nắm vững:' }), ...masteryButtons]),
        el('label', { class: 'small row' }, ['Ôn lại ngày', reviewInput]),
        practice,
        el('div', { class: 'row' }, [
          el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: '✏️ Sửa nội dung', onclick: () => openTopicForm(t) }),
          el('a', { class: 'small', href: `/mistakes?q=${encodeURIComponent(t.title.split(/\s*[&–(]\s*/)[0])}`, text: 'Câu sai liên quan ↗' }),
        ]),
      ]),
    ]);
    card.append(summary, body);
    return card;
  }

  // --- Thêm / sửa chủ điểm ---
  function openTopicForm(t = null) {
    editingTopic = t?.id ?? null;
    topicForm.reset();
    for (const k of ['title', 'rules', 'signals', 'example', 'commonMistake', 'suggestedDay']) topicForm[k].value = t?.[k] ?? '';
    topicForm.category.value = t?.category ?? ($('g-category').value || 'grammar');
    $('topic-form-title').textContent = t ? `Sửa: ${t.title}` : 'Thêm chủ điểm';
    $('topic-delete').hidden = !t;
    topicForm.hidden = false;
    topicForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    topicForm.title.focus({ preventScroll: true });
  }
  $('btn-add-topic').addEventListener('click', () => openTopicForm());
  $('topic-cancel').addEventListener('click', () => (topicForm.hidden = true));

  topicForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = {
      title: topicForm.title.value.trim(),
      rules: topicForm.rules.value.trim(),
      signals: topicForm.signals.value.trim(),
      example: topicForm.example.value.trim(),
      commonMistake: topicForm.commonMistake.value.trim(),
      suggestedDay: numOrNull(topicForm.suggestedDay.value),
      category: topicForm.category.value,
    };
    if (!body.title) {
      topicForm.title.focus();
      return toast('Nhập tên chủ điểm', 'error');
    }
    const res = editingTopic
      ? await api(`/api/grammar-topics/${editingTopic}`, { method: 'PATCH', body })
      : await api('/api/grammar-topics', { method: 'POST', body });
    if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
    toast(editingTopic ? 'Đã lưu chủ điểm' : `Đã thêm "${body.title}"`);
    topicForm.hidden = true;
    openTopics.add(res.data.topic.id);
    await loadGrammar();
    document.querySelector(`[data-topic="${res.data.topic.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('topic-delete').addEventListener('click', async () => {
    if (!editingTopic) return;
    const t = g.topics.find((x) => x.id === editingTopic);
    if (!confirm(`Xóa chủ điểm "${t?.title}"? Số câu đã luyện của chủ điểm này cũng mất.`)) return;
    const res = await api(`/api/grammar-topics/${editingTopic}`, { method: 'DELETE' });
    if (!res.ok) return toast(res.data?.error ?? 'Không xóa được', 'error');
    toast('Đã xóa chủ điểm');
    topicForm.hidden = true;
    loadGrammar();
  });

  // =====================================================================
  // TỐC ĐỘ READING
  // =====================================================================
  const sf = $('speed-form');
  let sp = null; // { logs, byPart, today, planDay, sources }
  let editingLog = null;
  let targetTouched = false; // người dùng tự sửa mục tiêu → không tự tính lại

  const selectedParts = () => [...sf.querySelectorAll('input[name="part"]:checked')].map((i) => Number(i.value));

  function suggestTarget() {
    const parts = selectedParts();
    const q = numOrNull(sf.questions.value);
    if (!parts.length || !q) return null;
    const weight = parts.reduce((s, p) => s + PART_SIZE[p], 0);
    const perQ = parts.reduce((s, p) => s + PART_SIZE[p] * TARGET_MIN_PER_Q[p], 0) / weight;
    return Math.max(0.5, Math.round(perQ * q * 2) / 2);
  }

  function syncTarget() {
    if (!targetTouched) sf.targetMinutes.value = suggestTarget() ?? '';
    updateSpeedPreview();
  }

  // Đổi Part → số câu mặc định = số câu của các Part đó trong 1 đề (nếu chưa sửa tay)
  let questionsTouched = false;
  sf.addEventListener('change', (e) => {
    if (e.target.name === 'part') {
      if (!questionsTouched) sf.questions.value = selectedParts().reduce((s, p) => s + PART_SIZE[p], 0) || '';
      syncTarget();
    }
  });
  sf.questions.addEventListener('input', () => ((questionsTouched = true), syncTarget()));
  sf.targetMinutes.addEventListener('input', () => ((targetTouched = sf.targetMinutes.value !== ''), updateSpeedPreview()));
  sf.actualMinutes.addEventListener('input', updateSpeedPreview);
  sf.correct.addEventListener('input', updateSpeedPreview);

  function updateSpeedPreview() {
    const q = numOrNull(sf.questions.value);
    const actual = parseMinutes(sf.actualMinutes.value);
    const target = numOrNull(sf.targetMinutes.value) ?? suggestTarget();
    const correct = numOrNull(sf.correct.value);
    const bits = [];
    if (q && actual > 0) bits.push(`${Math.round((actual * 60) / q)} giây/câu`);
    if (q && correct != null) bits.push(`${pct(correct, q)}% đúng`);
    if (actual > 0 && target) bits.push(actual <= target ? '✔ Đạt thời gian' : `✘ Chậm ${mmss(actual - target)}`);
    $('speed-preview').textContent = bits.join(' · ');
    $('speed-preview').className = `small ${actual > 0 && target ? (actual <= target ? 'delta-up' : 'delta-down') : 'muted'}`;
  }

  // --- Đồng hồ bấm giờ (giữ khi tải lại trang) ---
  const SW_KEY = 'lt-speed-stopwatch';
  let swTimer = null;
  const swState = () => JSON.parse(localStorage.getItem(SW_KEY) ?? 'null'); // { start, elapsed }
  const swElapsed = (s) => (s ? s.elapsed + (s.start ? Date.now() - s.start : 0) : 0);
  function swRender() {
    const s = swState();
    const sec = Math.floor(swElapsed(s) / 1000);
    $('sw-time').textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    const running = Boolean(s?.start);
    $('sw-toggle').textContent = running ? '■ Dừng' : s ? '▶ Chạy tiếp' : '▶ Bắt đầu bấm giờ';
    $('sw-toggle').classList.toggle('btn-danger', running);
    $('sw-reset').hidden = !s || running;
    const target = numOrNull(sf.targetMinutes.value);
    $('sw-hint').textContent = running && target ? (sec / 60 > target ? '⚠ Đã quá thời gian mục tiêu' : `Mục tiêu ${mmss(target)}`) : '';
    $('stopwatch').classList.toggle('running', running);
    $('stopwatch').classList.toggle('over', running && target && sec / 60 > target);
  }
  function swTick(on) {
    clearInterval(swTimer);
    if (on) swTimer = setInterval(swRender, 500);
    swRender();
  }
  $('sw-toggle').addEventListener('click', () => {
    const s = swState();
    if (s?.start) {
      // Dừng → điền thời gian thực tế
      const elapsed = swElapsed(s);
      localStorage.setItem(SW_KEY, JSON.stringify({ start: null, elapsed }));
      sf.actualMinutes.value = mmss(elapsed / 60000);
      updateSpeedPreview();
      swTick(false);
      sf.correct.focus();
    } else {
      localStorage.setItem(SW_KEY, JSON.stringify({ start: Date.now(), elapsed: s?.elapsed ?? 0 }));
      swTick(true);
    }
  });
  $('sw-reset').addEventListener('click', () => {
    localStorage.removeItem(SW_KEY);
    swTick(false);
  });
  swTick(Boolean(swState()?.start));

  // --- Tải & hiển thị ---
  async function loadSpeed() {
    const res = await api('/api/speed-logs');
    if (!res.ok) return toast(res.data?.error ?? 'Không tải được nhật ký bấm giờ', 'error');
    sp = res.data;
    speedLoaded = true;
    $('speed-sources').replaceChildren(...sp.sources.map((s) => el('option', { value: s })));
    if (!editingLog) resetSpeedForm(false);
    renderPartStats();
    renderSpeedRows();
  }

  function resetSpeedForm(clearParts = true) {
    editingLog = null;
    targetTouched = false;
    questionsTouched = false;
    if (clearParts) {
      const keep = { logDate: sp.today, sessionNo: sf.sessionNo.value, source: sf.source.value, parts: selectedParts() };
      sf.reset();
      for (const i of sf.querySelectorAll('input[name="part"]')) i.checked = keep.parts.includes(Number(i.value));
      sf.source.value = keep.source;
      sf.sessionNo.value = keep.sessionNo;
    }
    sf.logDate.value = sf.logDate.value || sp.today;
    if (!sf.sessionNo.value && sp.planDay) sf.sessionNo.value = sp.planDay;
    sf.questions.value = selectedParts().reduce((s, p) => s + PART_SIZE[p], 0) || 30;
    $('speed-form-title').textContent = 'Bấm giờ Part 5–7';
    $('speed-save').textContent = 'Lưu lần bấm giờ';
    $('speed-cancel').hidden = true;
    $('speed-delete').hidden = true;
    syncTarget();
  }

  function renderPartStats() {
    $('part-stats').replaceChildren(
      ...sp.byPart.map((p) => {
        const slow = p.recentSecPerQ != null && p.recentSecPerQ > p.targetSecPerQ;
        return el('div', { class: 'part-stat' }, [
          el('div', { class: 'part-stat-head' }, [el('b', { text: `Part ${p.part}` }), el('span', { class: 'muted small', text: `${p.count} lần` })]),
          el('div', { class: `stat-value ${p.recentSecPerQ == null ? '' : slow ? 'delta-down' : 'delta-up'}`, text: p.recentSecPerQ != null ? `${p.recentSecPerQ}s` : '—' }),
          el('div', { class: 'small muted', text: `giây/câu · mục tiêu ≤ ${p.targetSecPerQ}s` }),
          el('div', { class: 'small' }, [
            p.bestSecPerQ != null && `Nhanh nhất ${p.bestSecPerQ}s · `,
            p.accuracy != null ? `${p.accuracy}% đúng` : 'chưa chấm',
            p.timedCount > 0 && ` · đạt giờ ${p.metCount}/${p.timedCount}`,
          ].filter(Boolean)),
        ]);
      }),
    );
  }

  function renderSpeedRows() {
    $('speed-empty').hidden = sp.logs.length > 0;
    const cell = (text, cls = '') => el('td', { class: cls, text: text == null ? '' : String(text) });
    $('speed-rows').replaceChildren(
      ...sp.logs.map((l) =>
        el('tr', { class: `clickable${l.id === editingLog ? ' selected' : ''}`, title: 'Bấm để sửa', onclick: () => editLog(l) }, [
          cell(`${weekday(l.logDate)} ${formatDate(l.logDate)}`, 'nowrap'),
          cell(l.sessionNo, 'num hide-sm'),
          cell(l.source, 'hide-sm'),
          cell(l.parts.join('+'), 'nowrap'),
          cell(l.questions, 'num hide-sm'),
          cell(`${l.targetMinutes != null ? mmss(l.targetMinutes) : '—'} / ${l.actualMinutes != null ? mmss(l.actualMinutes) : '—'}`, 'num nowrap hide-sm'),
          cell(l.secPerQ, 'num'),
          cell(l.accuracy != null ? `${l.accuracy}%` : '', 'num'),
          el('td', { class: 'nowrap' }, [
            l.met == null ? '' : el('span', { class: `badge ${l.met ? 'badge-ok' : 'badge-danger'}`, text: l.met ? '✔ Đạt' : '✘ Chậm' }),
          ]),
          cell(l.note, 'hide-sm note-cell'),
        ]),
      ),
    );
  }

  function editLog(l) {
    editingLog = l.id;
    targetTouched = true;
    questionsTouched = true;
    sf.reset();
    for (const i of sf.querySelectorAll('input[name="part"]')) i.checked = l.parts.includes(Number(i.value));
    sf.questions.value = l.questions;
    sf.targetMinutes.value = l.targetMinutes ?? '';
    sf.actualMinutes.value = l.actualMinutes != null ? mmss(l.actualMinutes) : '';
    sf.correct.value = l.correct ?? '';
    sf.logDate.value = l.logDate;
    sf.sessionNo.value = l.sessionNo ?? '';
    sf.source.value = l.source ?? '';
    sf.note.value = l.note ?? '';
    $('speed-form-title').textContent = `Sửa lần bấm giờ ${formatDate(l.logDate)}`;
    $('speed-save').textContent = 'Lưu thay đổi';
    $('speed-cancel').hidden = false;
    $('speed-delete').hidden = false;
    updateSpeedPreview();
    renderSpeedRows();
    sf.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('speed-cancel').addEventListener('click', () => {
    resetSpeedForm();
    renderSpeedRows();
  });

  sf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const actual = parseMinutes(sf.actualMinutes.value);
    if (Number.isNaN(actual)) {
      sf.actualMinutes.focus();
      return toast('Thời gian thực tế: nhập số phút (vd 14) hoặc mm:ss (vd 13:40)', 'error');
    }
    const body = {
      parts: selectedParts(),
      questions: numOrNull(sf.questions.value),
      targetMinutes: numOrNull(sf.targetMinutes.value),
      actualMinutes: actual,
      correct: numOrNull(sf.correct.value),
      logDate: sf.logDate.value || undefined,
      sessionNo: numOrNull(sf.sessionNo.value),
      source: sf.source.value.trim(),
      note: sf.note.value.trim(),
    };
    if (!body.parts.length) return toast('Chọn ít nhất 1 Part', 'error');
    const button = $('speed-save');
    button.disabled = true;
    const res = editingLog
      ? await api(`/api/speed-logs/${editingLog}`, { method: 'PATCH', body })
      : await api('/api/speed-logs', { method: 'POST', body });
    button.disabled = false;
    if (!res.ok) {
      const field = res.data?.fields && Object.keys(res.data.fields)[0];
      if (field && sf[field]) sf[field].focus();
      return toast(res.data?.error ?? 'Không lưu được', 'error');
    }
    const log = res.data.log;
    toast(editingLog ? 'Đã lưu thay đổi' : `Đã lưu${log.secPerQ != null ? ` – ${log.secPerQ} giây/câu` : ''}${log.met === true ? ' ✔ đạt' : log.met === false ? ' ✘ chậm' : ''}`);
    if (!editingLog) {
      localStorage.removeItem(SW_KEY);
      swTick(false);
    }
    resetSpeedForm();
    await loadSpeed();
  });

  $('speed-delete').addEventListener('click', async () => {
    if (!editingLog) return;
    if (!confirm('Xóa lần bấm giờ này?')) return;
    const res = await api(`/api/speed-logs/${editingLog}`, { method: 'DELETE' });
    if (!res.ok) return toast(res.data?.error ?? 'Không xóa được', 'error');
    toast('Đã xóa');
    resetSpeedForm();
    loadSpeed();
  });

  // ---------- Khởi động ----------
  const topicParam = Number(new URLSearchParams(location.search).get('topic')) || null;
  if (topicParam) openTopics.add(topicParam);
  showTab(tabFromHash());
  await loadGrammar();
  if (topicParam) focusTopic(topicParam);
}
