import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { debounce, el, isTyping, pronounceButton, toast } from '../ui.js';
import { PARTS, POS, POS_SHORT } from './constants.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

if (user) {
  const flash = sessionStorage.getItem('flash');
  if (flash) {
    sessionStorage.removeItem('flash');
    toast(flash);
  }
  const quickForm = $('quick-add');
  const f = { q: $('f-q'), deckId: $('f-deck'), topic: $('f-topic'), part: $('f-part'), sort: $('f-sort'), incomplete: $('f-incomplete') };

  for (const [value, label] of Object.entries(POS)) quickForm.partOfSpeech.append(el('option', { value, text: label }));
  for (const [value, label] of Object.entries(PARTS)) f.part.append(el('option', { value, text: label }));

  // ----- Trạng thái lọc ↔ URL (giữ nguyên khi bấm Back) -----
  const params = new URLSearchParams(location.search);
  const state = { page: Number(params.get('page')) || 1 };
  f.q.value = params.get('q') ?? '';
  f.sort.value = params.get('sort') ?? 'newest';
  f.incomplete.checked = params.get('incomplete') === '1';

  function currentQuery() {
    const q = new URLSearchParams();
    if (f.q.value.trim()) q.set('q', f.q.value.trim());
    for (const key of ['deckId', 'topic', 'part']) if (f[key].value) q.set(key, f[key].value);
    if (f.sort.value !== 'newest') q.set('sort', f.sort.value);
    if (f.incomplete.checked) q.set('incomplete', '1');
    if (state.page > 1) q.set('page', String(state.page));
    return q;
  }

  async function loadOptions() {
    const [decks, topics] = await Promise.all([api('/api/decks'), api('/api/words/topics')]);
    for (const d of decks.data?.decks ?? []) f.deckId.append(el('option', { value: d.id, text: `${d.title} (${d.wordCount})` }));
    for (const t of topics.data?.topics ?? []) f.topic.append(el('option', { value: t, text: t }));
    f.deckId.value = params.get('deckId') ?? '';
    f.topic.value = params.get('topic') ?? '';
    f.part.value = params.get('part') ?? '';
  }

  // ----- Bảng từ -----
  function row(w) {
    const open = () => (location.href = `/word?id=${w.id}`);
    const term = el('a', { href: `/word?id=${w.id}`, class: 'term', text: w.term });
    return el('tr', { class: 'clickable', onclick: (e) => e.target.closest('a,button') || open() }, [
      el('td', { class: 'col-audio' }, pronounceButton(() => w)),
      el('td', {}, [
        term,
        w.partOfSpeech && el('span', { class: 'badge', text: POS_SHORT[w.partOfSpeech] }),
        (w.ipaUs || w.ipaUk) && el('div', { class: 'ipa', text: w.ipaUs || w.ipaUk }),
      ]),
      el('td', { text: w.meaningVi ?? '' }, !w.meaningVi && el('span', { class: 'muted', text: '— chưa có nghĩa —' })),
      el('td', { class: 'hide-sm muted', text: [w.topic, w.toeicPart && `Part ${w.toeicPart}`].filter(Boolean).join(' · ') }),
      el('td', { class: 'hide-sm muted', text: `${w.sentenceCount} / ${w.phraseCount}` }),
      el('td', {}, !w.isComplete && el('span', { class: 'badge badge-warn', title: 'Cần nghĩa + ít nhất 1 câu tự đặt', text: 'Chưa xong' })),
    ]);
  }

  let requestNo = 0;
  async function load() {
    const query = currentQuery();
    history.replaceState(null, '', query.size ? `?${query}` : location.pathname);
    const mine = ++requestNo;
    const { ok, data } = await api(`/api/words?${query}`);
    if (mine !== requestNo) return; // đã có lần tải mới hơn
    if (!ok) return toast(data?.error ?? 'Không tải được danh sách', 'error');

    if (data.pages && state.page > data.pages) {
      state.page = data.pages;
      return load();
    }
    $('rows').replaceChildren(...data.items.map(row));
    const filtered = query.has('q') || query.has('deckId') || query.has('topic') || query.has('part') || query.has('incomplete');
    $('summary').textContent = data.total ? `${data.total} từ${filtered ? ' khớp bộ lọc' : ' trong kho'}` : '';
    $('empty').hidden = data.total > 0;
    $('empty').textContent = filtered ? 'Không có từ nào khớp bộ lọc.' : 'Kho từ đang trống – thêm từ đầu tiên ở ô "Thêm nhanh" phía trên 👆';
    $('pager').hidden = data.pages <= 1;
    $('page-info').textContent = `Trang ${data.page} / ${data.pages}`;
    $('prev').disabled = data.page <= 1;
    $('next').disabled = data.page >= data.pages;
  }

  const reload = () => {
    state.page = 1;
    load();
  };
  f.q.addEventListener('input', debounce(reload, 300));
  for (const key of ['deckId', 'topic', 'part', 'sort', 'incomplete']) f[key].addEventListener('change', reload);
  $('prev').addEventListener('click', () => { state.page--; load(); });
  $('next').addEventListener('click', () => { state.page++; load(); });

  // ----- Thêm nhanh -----
  quickForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = quickForm.querySelector('button');
    button.disabled = true;
    const { ok, data } = await api('/api/words', {
      method: 'POST',
      body: {
        term: quickForm.term.value,
        meaningVi: quickForm.meaningVi.value,
        partOfSpeech: quickForm.partOfSpeech.value || null,
        deckId: f.deckId.value ? Number(f.deckId.value) : undefined,
      },
    });
    button.disabled = false;
    if (!ok) return toast(data?.error ?? 'Không lưu được', 'error');
    toast(`Đã thêm "${data.word.term}"`);
    quickForm.reset();
    quickForm.term.focus();
    reload();
  });

  // Phím N: tới ô thêm nhanh · phím /: tới ô tìm kiếm
  document.addEventListener('keydown', (e) => {
    if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'n' || e.key === 'N') { e.preventDefault(); quickForm.term.focus(); }
    if (e.key === '/') { e.preventDefault(); f.q.focus(); }
  });

  await loadOptions();
  await load();
}
