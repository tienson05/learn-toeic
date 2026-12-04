/**
 * Trang /word – thêm từ đầy đủ (không có ?id) hoặc xem / sửa một từ (?id=123).
 * - Thêm mới: câu, cụm từ, quan hệ giữ tạm trên trang rồi gửi một lần cùng từ.
 * - Đã có: mỗi thao tác câu / cụm / quan hệ gọi API ngay; thông tin cơ bản lưu bằng nút Lưu.
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { copyText, el, pronounceButton, speakButton, toast } from '../ui.js';
import { buildSentenceCheckPrompt, buildWordPrompt, parseSentenceCheck, parseWordResult } from './ai.js';
import { PARTS, PHRASE_KINDS, POS, RELATIONS, SENTENCE_KINDS, TOPICS } from './constants.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();
if (user) await init();

async function init() {
  const form = $('word-form');
  const wordId = Number(new URLSearchParams(location.search).get('id')) || null;
  const isNew = !wordId;
  const items = { sentences: [], phrases: [], relations: [] };
  let word = null;
  let tempId = -1;
  let dirty = false;

  const flash = sessionStorage.getItem('flash');
  if (flash) {
    sessionStorage.removeItem('flash');
    toast(flash);
  }

  // ---------- Tiện ích ----------
  const field = (name) => form.elements.namedItem(name);
  const value = (name) => field(name).value.trim();
  const currentTerm = () => value('term') || word?.term || '';
  // Âm thanh đã lưu chỉ đúng khi chữ trong ô "Từ" chưa bị sửa
  const audioWord = () => (word && lower(word.term) === lower(currentTerm()) ? word : { term: currentTerm() });
  const lower = (s) => (s ?? '').trim().toLowerCase();
  const option = (val, label) => el('option', { value: val, text: label });
  const fillSelect = (select, map) => select.append(...Object.entries(map).map(([k, v]) => option(k, v)));
  const linkBtn = (text, onclick, extra = '') => el('button', { type: 'button', class: `link-btn ${extra}`, text, onclick });
  const setDirty = (on) => {
    dirty = on;
    $('dirty').hidden = !on;
  };

  async function call(method, path, body) {
    const res = await api(path, { method, body });
    if (!res.ok) toast(res.data?.error ?? 'Có lỗi xảy ra', 'error');
    return res;
  }

  // ---------- Lựa chọn trong form ----------
  fillSelect(field('partOfSpeech'), POS);
  fillSelect(field('toeicPart'), PARTS);
  fillSelect($('add-sentence').elements.namedItem('kind'), SENTENCE_KINDS);
  fillSelect($('add-phrase').elements.namedItem('kind'), PHRASE_KINDS);
  for (const span of form.querySelectorAll('[data-speak]')) {
    span.replaceWith(pronounceButton(audioWord, span.dataset.speak, span.dataset.speak === 'en-GB' ? 'UK' : 'US'));
  }

  const [decksRes, topicsRes] = await Promise.all([api('/api/decks'), api('/api/words/topics')]);
  const deckSelect = field('deckId');
  deckSelect.append(option('', '— Không thuộc bộ nào —'));
  for (const d of decksRes.data?.decks ?? []) deckSelect.append(option(d.id, d.title));
  deckSelect.append(option('__new', '＋ Tạo bộ từ mới…'));
  if (isNew) deckSelect.value = String(decksRes.data?.decks?.[0]?.id ?? '');
  let lastDeck = deckSelect.value;
  deckSelect.addEventListener('change', async () => {
    if (deckSelect.value !== '__new') {
      lastDeck = deckSelect.value;
      return;
    }
    const title = prompt('Tên bộ từ mới:')?.trim();
    const res = title ? await call('POST', '/api/decks', { title }) : null;
    if (!res?.ok) {
      deckSelect.value = lastDeck;
      return;
    }
    deckSelect.insertBefore(option(res.data.deck.id, res.data.deck.title), deckSelect.lastElementChild);
    deckSelect.value = lastDeck = String(res.data.deck.id);
    setDirty(true);
  });

  const topics = [...new Set([...TOPICS, ...(topicsRes.data?.topics ?? [])])];
  $('topic-list').append(...topics.map((t) => el('option', { value: t })));

  // ---------- Đọc / ghi form ----------
  function readForm() {
    const deck = value('deckId');
    return {
      term: value('term'),
      partOfSpeech: value('partOfSpeech') || null,
      meaningVi: value('meaningVi'),
      ipaUk: value('ipaUk'),
      ipaUs: value('ipaUs'),
      topic: value('topic'),
      toeicPart: value('toeicPart') ? Number(value('toeicPart')) : null,
      source: value('source'),
      mnemonic: value('mnemonic'),
      imageUrl: value('imageUrl'),
      deckId: deck && deck !== '__new' ? Number(deck) : null,
      wordFamily: Object.fromEntries(['n', 'v', 'adj', 'adv'].map((k) => [k, value(`family.${k}`)])),
    };
  }

  function fillForm(w) {
    for (const name of ['term', 'meaningVi', 'ipaUk', 'ipaUs', 'topic', 'source', 'mnemonic', 'imageUrl']) field(name).value = w[name] ?? '';
    field('partOfSpeech').value = w.partOfSpeech ?? '';
    field('toeicPart').value = w.toeicPart ?? '';
    deckSelect.value = lastDeck = w.deckId ? String(w.deckId) : '';
    for (const k of ['n', 'v', 'adj', 'adv']) field(`family.${k}`).value = w.wordFamily?.[k] ?? '';
    setDirty(false);
  }

  form.addEventListener('input', () => setDirty(true));
  form.addEventListener('change', () => setDirty(true));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      save();
    }
  });
  window.addEventListener('beforeunload', (e) => {
    const pending = isNew && (items.sentences.length || items.phrases.length || items.relations.length);
    if (dirty || pending) e.preventDefault();
  });

  let saving = false;
  async function save() {
    if (saving) return;
    const body = readForm();
    if (!body.term) {
      toast('Nhập từ / cụm từ', 'error');
      field('term').focus();
      return;
    }
    saving = true;
    $('btn-save').disabled = true;
    if (isNew) {
      const res = await call('POST', '/api/words', {
        ...body,
        sentences: items.sentences.map(({ en, vi, kind, verified, originalEn, aiExplanation }) => ({ en, vi, kind, verified, originalEn, aiExplanation })),
        phrases: items.phrases.map(({ phrase, meaningVi, example, kind }) => ({ phrase, meaningVi, example, kind })),
        relations: items.relations.map(({ relation, text, note }) => ({ relation, text, note })),
      });
      if (res.ok) {
        dirty = false;
        items.sentences = [];
        items.phrases = [];
        items.relations = [];
        sessionStorage.setItem('flash', `Đã lưu "${res.data.word.term}"`);
        location.replace(`/word?id=${res.data.word.id}`);
        return;
      }
    } else {
      const res = await call('PATCH', `/api/words/${wordId}`, body);
      if (res.ok) {
        fillForm(res.data.word);
        applyWord(res.data.word);
        toast('Đã lưu');
      }
    }
    saving = false;
    $('btn-save').disabled = false;
  }

  // ---------- Câu / cụm / quan hệ: thêm, sửa, xóa ----------
  const DUP_KEY = {
    phrases: (p) => lower(p.phrase),
    relations: (r) => `${r.relation}:${lower(r.text)}`,
  };
  const DEFAULTS = {
    sentences: { kind: 'own', vi: '', verified: false, originalEn: null, aiExplanation: null },
    phrases: { kind: 'collocation', meaningVi: '', example: '' },
    relations: { note: '', relatedWordId: null },
  };
  const exists = (kind, item) => Boolean(DUP_KEY[kind]) && items[kind].some((x) => DUP_KEY[kind](x) === DUP_KEY[kind](item));

  async function addItem(kind, body, { refreshAfter = true, quiet = false } = {}) {
    if (isNew) {
      if (exists(kind, body)) {
        if (!quiet) toast('Mục này đã có trong danh sách', 'error');
        return false;
      }
      items[kind].push({ ...DEFAULTS[kind], ...body, id: tempId-- });
      renderItems();
      return true;
    }
    const res = quiet ? await api(`/api/words/${wordId}/${kind}`, { method: 'POST', body }) : await call('POST', `/api/words/${wordId}/${kind}`, body);
    if (res.ok && refreshAfter) await refresh();
    return res.ok;
  }

  async function updateItem(kind, id, patch) {
    if (isNew) {
      Object.assign(items[kind].find((x) => x.id === id), patch);
      renderItems();
      return true;
    }
    const res = await call('PATCH', `/api/${kind}/${id}`, patch);
    if (res.ok) await refresh();
    return res.ok;
  }

  async function deleteItem(kind, id) {
    if (isNew) {
      items[kind] = items[kind].filter((x) => x.id !== id);
      renderItems();
      return;
    }
    if ((await call('DELETE', `/api/${kind}/${id}`)).ok) await refresh();
  }

  // ----- Câu -----
  function sentenceItem(s) {
    const li = el('li', { class: 'item' });
    const view = () =>
      li.replaceChildren(
        el('div', { class: 'item-body' }, [
          el('p', { class: 'en' }, [speakButton(s.en), el('span', { text: s.en })]),
          s.vi && el('p', { class: 'vi muted', text: s.vi }),
          s.originalEn && el('p', { class: 'original small' }, ['Câu cũ: ', el('s', { text: s.originalEn })]),
          s.aiExplanation && el('p', { class: 'explain small', text: `💡 ${s.aiExplanation}` }),
        ]),
        el('div', { class: 'item-side' }, [
          el('span', { class: `badge badge-${s.kind}`, text: SENTENCE_KINDS[s.kind] }),
          s.verified && el('span', { class: 'badge badge-ok', text: '✓ Đã kiểm tra' }),
          el('div', { class: 'item-actions' }, [
            linkBtn('Sửa', edit),
            linkBtn('🤖 Nhờ AI sửa', check),
            linkBtn('Xóa', () => confirm('Xóa câu này?') && deleteItem('sentences', s.id), 'danger'),
          ]),
        ]),
      );

    function edit() {
      const f = el('form', { class: 'edit-form' }, [
        el('textarea', { name: 'en', rows: 2, maxlength: 1000, value: s.en }),
        el('input', { name: 'vi', maxlength: 1000, value: s.vi ?? '', placeholder: 'Nghĩa tiếng Việt' }),
        el('div', { class: 'row' }, [
          el('select', { name: 'kind' }, Object.entries(SENTENCE_KINDS).map(([k, v]) => el('option', { value: k, text: v, selected: k === s.kind }))),
          el('label', { class: 'check' }, [el('input', { type: 'checkbox', name: 'verified', checked: s.verified }), ' Đã kiểm tra']),
          el('button', { type: 'submit', class: 'btn btn-sm btn-auto', text: 'Lưu câu' }),
          linkBtn('Hủy', view),
        ]),
      ]);
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const en = f.elements.en.value.trim();
        if (!en) return toast('Nhập câu tiếng Anh', 'error');
        await updateItem('sentences', s.id, {
          en,
          vi: f.elements.vi.value.trim(),
          kind: f.elements.kind.value,
          verified: f.elements.verified.checked,
        });
      });
      li.replaceChildren(f);
      f.elements.en.focus();
    }

    async function check() {
      li.querySelector('.check-box')?.remove();
      const promptText = buildSentenceCheckPrompt(currentTerm(), s.en);
      const copied = await copyText(promptText);
      const area = el('textarea', { rows: 3, placeholder: 'Dán kết quả JSON từ ChatGPT vào đây…' });
      const box = el('div', { class: 'check-box' }, [
        el('p', {
          class: 'small muted',
          text: copied
            ? '✓ Đã copy prompt kiểm tra câu – dán vào ChatGPT, rồi dán kết quả vào đây:'
            : 'Copy prompt dưới đây, dán vào ChatGPT, rồi dán kết quả vào ô tiếp theo:',
        }),
        !copied && el('textarea', { rows: 3, readonly: true, value: promptText }),
        area,
        el('div', { class: 'row' }, [
          el('button', { type: 'button', class: 'btn btn-sm btn-auto', text: 'Áp dụng', onclick: apply }),
          linkBtn('Đóng', () => box.remove()),
        ]),
      ]);
      async function apply() {
        let result;
        try {
          result = parseSentenceCheck(area.value);
        } catch (err) {
          toast(err.message, 'error');
          return;
        }
        const changed = !result.isCorrect && result.corrected && result.corrected !== s.en;
        const patch = changed
          ? { en: result.corrected, originalEn: s.originalEn ?? s.en, aiExplanation: result.explanation || null, verified: true }
          : { aiExplanation: result.explanation || null, verified: true };
        if (await updateItem('sentences', s.id, patch)) {
          toast(changed ? 'Đã sửa câu – câu cũ được giữ lại để xem lỗi' : 'Câu đúng rồi 👍');
        }
      }
      li.append(box);
      area.focus();
    }

    view();
    return li;
  }

  // ----- Cụm từ -----
  function phraseItem(p) {
    const li = el('li', { class: 'item' });
    const view = () =>
      li.replaceChildren(
        el('div', { class: 'item-body' }, [
          el('p', { class: 'en' }, [
            speakButton(p.phrase),
            el('strong', { text: p.phrase }),
            p.meaningVi && el('span', { class: 'muted', text: ` – ${p.meaningVi}` }),
          ]),
          p.example && el('p', { class: 'example small' }, [speakButton(p.example), el('em', { text: p.example })]),
        ]),
        el('div', { class: 'item-side' }, [
          el('span', { class: 'badge', text: PHRASE_KINDS[p.kind] }),
          el('div', { class: 'item-actions' }, [
            linkBtn('Sửa', edit),
            linkBtn('Xóa', () => confirm('Xóa cụm từ này?') && deleteItem('phrases', p.id), 'danger'),
          ]),
        ]),
      );

    function edit() {
      const f = el('form', { class: 'edit-form' }, [
        el('div', { class: 'row' }, [
          el('input', { name: 'phrase', maxlength: 200, value: p.phrase, placeholder: 'Cụm từ' }),
          el('input', { name: 'meaningVi', maxlength: 500, value: p.meaningVi ?? '', placeholder: 'Nghĩa' }),
          el('select', { name: 'kind' }, Object.entries(PHRASE_KINDS).map(([k, v]) => el('option', { value: k, text: v, selected: k === p.kind }))),
        ]),
        el('input', { name: 'example', maxlength: 1000, value: p.example ?? '', placeholder: 'Ví dụ' }),
        el('div', { class: 'row' }, [el('button', { type: 'submit', class: 'btn btn-sm btn-auto', text: 'Lưu cụm' }), linkBtn('Hủy', view)]),
      ]);
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const phrase = f.elements.phrase.value.trim();
        if (!phrase) return toast('Nhập cụm từ', 'error');
        if (isNew && items.phrases.some((x) => x.id !== p.id && lower(x.phrase) === lower(phrase))) {
          return toast('Cụm từ này đã có', 'error');
        }
        await updateItem('phrases', p.id, {
          phrase,
          meaningVi: f.elements.meaningVi.value.trim(),
          example: f.elements.example.value.trim(),
          kind: f.elements.kind.value,
        });
      });
      li.replaceChildren(f);
      f.elements.phrase.focus();
    }

    view();
    return li;
  }

  // ----- Đồng nghĩa / trái nghĩa / dễ nhầm -----
  async function addToBank(r) {
    const res = await call('POST', '/api/words', { term: r.text });
    if (!res.ok) return;
    toast(`Đã thêm "${res.data.word.term}" vào kho – bấm vào để điền thêm`);
    await refresh();
  }

  function relationChip(r) {
    return el('li', { class: `chip${r.relatedWordId ? ' linked' : ''}` }, [
      r.relatedWordId ? el('a', { href: `/word?id=${r.relatedWordId}`, text: r.text }) : el('span', { text: r.text }),
      r.relatedMeaningVi && el('span', { class: 'chip-note', text: r.relatedMeaningVi }),
      r.note && el('span', { class: 'chip-note', text: r.note }),
      !isNew &&
        !r.relatedWordId &&
        el('button', { type: 'button', class: 'chip-btn', title: 'Thêm vào kho từ', 'aria-label': `Thêm ${r.text} vào kho`, text: '＋', onclick: () => addToBank(r) }),
      el('button', { type: 'button', class: 'chip-btn', title: 'Xóa', 'aria-label': `Xóa ${r.text}`, text: '×', onclick: () => deleteItem('relations', r.id) }),
    ]);
  }

  function relationGroup(relation, label) {
    const f = el('form', { class: 'chip-form', autocomplete: 'off' }, [
      el('input', { name: 'text', maxlength: 200, placeholder: `Thêm từ ${label.toLowerCase()}…`, 'aria-label': label }),
      relation === 'confusable' && el('input', { name: 'note', maxlength: 500, placeholder: 'Khác nhau ở chỗ…', 'aria-label': 'Ghi chú' }),
      el('button', { type: 'submit', class: 'btn btn-ghost btn-sm', text: 'Thêm' }),
    ]);
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = f.elements.text.value.trim();
      if (!text) return;
      if (lower(text) === lower(currentTerm())) return toast('Không thể liên kết từ với chính nó', 'error');
      const ok = await addItem('relations', { relation, text, note: f.elements.note?.value.trim() ?? '' });
      if (ok) $('relations').querySelector(`[data-rel="${relation}"] input`)?.focus();
    });
    const chips = items.relations.filter((r) => r.relation === relation);
    return el('div', { class: 'rel-group', dataset: { rel: relation } }, [
      el('h4', { text: label }),
      el('ul', { class: 'chips' }, chips.length ? chips.map(relationChip) : el('li', { class: 'muted small', text: 'Chưa có' })),
      f,
    ]);
  }

  // ---------- Hiển thị ----------
  const emptyItem = (text) => el('li', { class: 'muted small empty-item', text });

  function renderItems() {
    $('sentences').replaceChildren(...(items.sentences.length ? items.sentences.map(sentenceItem) : [emptyItem('Chưa có câu nào.')]));
    $('phrases').replaceChildren(...(items.phrases.length ? items.phrases.map(phraseItem) : [emptyItem('Chưa có cụm từ nào.')]));
    $('relations').replaceChildren(...Object.entries(RELATIONS).map(([rel, label]) => relationGroup(rel, label)));
  }

  function renderHeader() {
    const term = word?.term ?? '';
    $('title').textContent = isNew ? 'Thêm từ mới' : term;
    document.title = `${isNew ? 'Thêm từ' : term} – Learn TOEIC`;
    $('title-speak').replaceChildren(...(isNew ? [] : [pronounceButton(() => word, 'en-GB', '🔊 UK'), pronounceButton(() => word, 'en-US', '🔊 US')]));
    let status;
    if (isNew) status = el('span', { class: 'muted small', text: 'Câu, cụm từ… sẽ được lưu cùng lúc khi bấm Lưu từ' });
    else if (word.isComplete) status = el('span', { class: 'badge badge-ok', text: '✓ Hoàn thiện' });
    else status = el('span', { class: 'badge badge-warn', title: 'Cần nghĩa + ít nhất 1 câu tự đặt', text: 'Chưa hoàn thiện' });
    $('status').replaceChildren(status);
    $('btn-delete').hidden = isNew;
    $('btn-save').textContent = isNew ? 'Lưu từ' : 'Lưu thay đổi';
  }

  function renderRefs() {
    const refs = word?.referencedBy ?? [];
    $('refs').hidden = refs.length === 0;
    $('ref-list').replaceChildren(
      ...refs.map((r) =>
        el('li', { class: 'chip linked' }, [
          el('a', { href: `/word?id=${r.wordId}`, text: r.term }),
          el('span', { class: 'chip-note', text: `xem từ này là ${RELATIONS[r.relation].toLowerCase()}` }),
        ]),
      ),
    );
  }

  // ---------- Phát âm (Wiktionary tự động, Cambridge qua bookmarklet) ----------
  function renderPronBar() {
    const bar = $('pron-bar');
    bar.hidden = isNew;
    if (isNew) return;
    const accents = [word.audioUkPath && 'UK', word.audioUsPath && 'US'].filter(Boolean).join(' + ');
    let status;
    if (word.audioSource === 'cambridge') status = `✓ Phát âm Cambridge (${accents})`;
    else if (word.audioSource === 'wiktionary') status = `✓ Phát âm Wiktionary (${accents})`;
    else if (word.audioStatus === 'pending') status = 'Đang lấy phát âm…';
    else if (word.audioStatus === 'error') status = 'Lấy phát âm bị lỗi – đang dùng giọng trình duyệt';
    else status = 'Chưa có bản ghi – đang dùng giọng trình duyệt';
    const slug = encodeURIComponent(word.term.trim().toLowerCase().replace(/\s+/g, '-'));
    bar.replaceChildren(
      el('span', { class: 'pron-status', text: status }),
      // Đang dùng Cambridge thì không cho Wiktionary thay thế
      ...(word.audioSource === 'cambridge'
        ? []
        : [el('button', { type: 'button', class: 'link-btn', text: '🔄 Lấy lại từ Wiktionary', onclick: fetchPronunciation })]),
      el('a', {
        href: `https://dictionary.cambridge.org/dictionary/english/${slug}#learn-toeic-word=${word.id}`,
        target: '_blank',
        rel: 'noopener',
        title: 'Mở Cambridge rồi bấm nút "📥 Gửi sang Learn TOEIC" trên thanh dấu trang (tạo trong Cài đặt)',
        text: 'Mở Cambridge ↗',
      }),
    );
  }

  // ---------- Lịch ôn tập của từ ----------
  const CARD_KIND = { recognize: 'Anh → Việt', cloze: 'Điền vào câu', type_meaning: 'Việt → Anh' };
  const vnDate = (d) => d.split('-').reverse().join('/');

  async function renderCards() {
    const res = await api(`/api/words/${wordId}/cards`);
    if (!res.ok) return;
    $('sec-cards').hidden = false;
    const list = $('card-list');
    if (!res.data.cards.length) {
      list.replaceChildren(el('li', { class: 'muted small', text: 'Chưa có thẻ ôn.' }));
      return;
    }
    list.replaceChildren(
      ...res.data.cards.map((c) =>
        el('li', {}, [
          el('b', { text: CARD_KIND[c.kind] ?? c.kind }),
          el('span', {
            class: 'grow muted small',
            text: c.isNew ? 'Mới – chưa học' : `Bậc ${c.step} · ôn lại ${vnDate(c.dueDate)} · đã ôn ${c.reps} lần${c.lapses ? ` · quên ${c.lapses} lần` : ''}`,
          }),
          c.isLeech && el('span', { class: 'badge badge-warn', text: 'Từ cứng đầu' }),
          c.suspended && el('span', { class: 'badge', text: 'Tạm dừng' }),
          linkBtn(c.suspended ? 'Bật lại' : 'Tạm dừng', async () => {
            if ((await call('PATCH', `/api/cards/${c.id}`, { suspended: !c.suspended })).ok) renderCards();
          }),
          !c.isNew &&
            linkBtn('Học lại từ đầu', async () => {
              if (!confirm('Đưa thẻ này về thẻ mới (mất tiến độ ôn của thẻ)?')) return;
              if ((await call('PATCH', `/api/cards/${c.id}`, { reset: true })).ok) renderCards();
            }, 'danger'),
        ]),
      ),
    );
  }

  /** Cập nhật riêng phần phát âm (không vẽ lại câu / cụm đang sửa dở). */
  async function refreshAudio() {
    const res = await api(`/api/words/${wordId}`);
    if (!res.ok) return;
    const w = res.data.word;
    for (const key of ['audioUkPath', 'audioUsPath', 'audioStatus', 'audioSource', 'ipaUk', 'ipaUs']) word[key] = w[key];
    for (const key of ['ipaUk', 'ipaUs']) if (!value(key) && w[key]) field(key).value = w[key];
    renderPronBar();
  }

  async function fetchPronunciation() {
    word.audioStatus = 'pending';
    renderPronBar();
    const res = await call('POST', `/api/words/${wordId}/pronunciation`);
    await refreshAudio();
    if (!res.ok) return;
    const st = res.data.pronunciation.audioStatus;
    toast(st === 'ok' ? 'Đã lấy phát âm' : st === 'not_found' ? 'Wiktionary không có bản ghi cho từ này – thử Cambridge' : 'Lấy phát âm bị lỗi', st === 'ok' ? 'ok' : 'info');
  }

  function applyWord(w) {
    word = w;
    items.sentences = w.sentences;
    items.phrases = w.phrases;
    items.relations = w.relations;
    renderHeader();
    renderItems();
    renderRefs();
    renderPronBar();
  }

  async function refresh() {
    const res = await api(`/api/words/${wordId}`);
    if (res.ok) applyWord(res.data.word);
    return res;
  }

  // ---------- Điền nhanh bằng ChatGPT ----------
  $('btn-copy-prompt').addEventListener('click', async () => {
    const term = currentTerm();
    if (!term) {
      toast('Gõ từ vào ô "Từ / cụm từ" trước', 'error');
      field('term').focus();
      return;
    }
    const ok = await copyText(buildWordPrompt(term, value('partOfSpeech')));
    toast(ok ? 'Đã copy prompt – dán vào ChatGPT' : 'Trình duyệt không cho copy', ok ? 'ok' : 'error');
  });

  $('btn-parse').addEventListener('click', () => {
    try {
      renderPreview(parseWordResult($('ai-result').value));
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  function renderPreview(p) {
    const preview = $('ai-preview');
    const checkRow = (checked, content, disabled = false) => {
      const box = el('input', { type: 'checkbox', checked: checked && !disabled, disabled });
      return { box, node: el('label', { class: `preview-row${disabled ? ' muted' : ''}` }, [box, el('span', {}, content)]) };
    };

    const FIELDS = [
      ['term', 'Từ', p.term],
      ['partOfSpeech', 'Loại từ', p.partOfSpeech, POS[p.partOfSpeech]],
      ['meaningVi', 'Nghĩa', p.meaningVi],
      ['ipaUk', 'Phiên âm UK', p.ipaUk],
      ['ipaUs', 'Phiên âm US', p.ipaUs],
      ['topic', 'Chủ đề', p.topic],
      ...['n', 'v', 'adj', 'adv'].map((k) => [`family.${k}`, `Word family (${k})`, p.wordFamily[k]]),
    ];
    const fieldRows = [];
    for (const [name, label, val, shown] of FIELDS) {
      if (!val) continue;
      const current = value(name);
      if (lower(current) === lower(val)) continue;
      const row = checkRow(!current, [
        el('b', { text: `${label}: ` }),
        shown ?? val,
        current && el('span', { class: 'muted small', text: ` (đang có: ${current})` }),
      ]);
      fieldRows.push({ name, val, ...row });
    }

    const itemRows = [];
    const addRows = (kind, list, render) => {
      for (const item of list) {
        const dup = exists(kind, item);
        itemRows.push({ kind, item, ...checkRow(true, [...render(item), dup && el('span', { class: 'small', text: ' (đã có)' })], dup) });
      }
    };
    addRows('sentences', p.sentences, (s) => [el('em', { text: s.en }), s.vi && el('span', { class: 'muted', text: ` – ${s.vi}` })]);
    addRows('phrases', p.phrases, (x) => [el('b', { text: x.phrase }), x.meaningVi && el('span', { class: 'muted', text: ` – ${x.meaningVi}` })]);
    addRows('relations', p.relations, (r) => [
      `${RELATIONS[r.relation]}: `,
      el('b', { text: r.text }),
      r.note && el('span', { class: 'muted', text: ` – ${r.note}` }),
    ]);

    const group = (title, rows) => rows.length > 0 && el('div', { class: 'preview-group' }, [el('h4', { text: title }), ...rows.map((r) => r.node)]);
    const of = (kind) => itemRows.filter((r) => r.kind === kind);

    preview.replaceChildren(
      ...[
        el('p', { class: 'small muted', text: 'Tick những mục muốn dùng. Ô đang có dữ liệu sẽ không bị ghi đè trừ khi bạn tick.' }),
        group('Thông tin cơ bản', fieldRows),
        group('Câu ví dụ', of('sentences')),
        group('Cụm từ', of('phrases')),
        group('Đồng nghĩa · Trái nghĩa · Dễ nhầm', of('relations')),
        el('div', { class: 'row' }, [
          el('button', { type: 'button', class: 'btn btn-sm btn-auto', text: 'Áp dụng', onclick: apply }),
          linkBtn('Hủy', () => (preview.hidden = true)),
        ]),
      ].filter(Boolean),
    );
    preview.hidden = false;

    async function apply() {
      let fieldCount = 0;
      for (const r of fieldRows) {
        if (!r.box.checked) continue;
        field(r.name).value = r.val;
        fieldCount++;
      }
      if (fieldCount) setDirty(true);

      const counts = { sentences: 0, phrases: 0, relations: 0 };
      for (const r of itemRows) {
        if (r.box.checked && (await addItem(r.kind, r.item, { refreshAfter: false, quiet: true }))) counts[r.kind]++;
      }
      if (!isNew) await refresh();
      preview.hidden = true;
      $('ai-result').value = '';
      const parts = [
        fieldCount && `${fieldCount} ô thông tin`,
        counts.sentences && `${counts.sentences} câu`,
        counts.phrases && `${counts.phrases} cụm từ`,
        counts.relations && `${counts.relations} từ liên quan`,
      ].filter(Boolean);
      if (parts.length) toast(`Đã điền ${parts.join(', ')}${fieldCount ? ' – nhớ bấm Lưu' : ''}`, 'ok', 4000);
      else toast('Không có mục nào được chọn', 'info');
      if (fieldCount) form.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // ---------- Form thêm câu / cụm ----------
  $('add-sentence').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const en = f.elements.en.value.trim();
    if (!en) return f.elements.en.focus();
    if (await addItem('sentences', { en, vi: f.elements.vi.value.trim(), kind: f.elements.kind.value })) {
      f.elements.en.value = '';
      f.elements.vi.value = '';
      f.elements.en.focus();
    }
  });

  $('add-phrase').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const phrase = f.elements.phrase.value.trim();
    if (!phrase) return f.elements.phrase.focus();
    const body = {
      phrase,
      meaningVi: f.elements.meaningVi.value.trim(),
      example: f.elements.example.value.trim(),
      kind: f.elements.kind.value,
    };
    if (await addItem('phrases', body)) {
      for (const name of ['phrase', 'meaningVi', 'example']) f.elements[name].value = '';
      f.elements.phrase.focus();
    }
  });

  // ---------- Xóa từ ----------
  $('btn-delete').addEventListener('click', async () => {
    if (!confirm(`Xóa từ "${word.term}"?\nCâu, cụm từ và lịch ôn của từ này cũng bị xóa.`)) return;
    if ((await call('DELETE', `/api/words/${wordId}`)).ok) {
      dirty = false;
      sessionStorage.setItem('flash', `Đã xóa "${word.term}"`);
      location.href = '/vocabulary';
    }
  });

  // ---------- Khởi động ----------
  if (isNew) {
    $('ai-box').open = true;
    const preset = new URLSearchParams(location.search).get('term');
    if (preset) field('term').value = preset;
    renderHeader();
    renderItems();
    field('term').focus();
  } else {
    const res = await refresh();
    if (!res.ok) {
      $('page').replaceChildren(
        el('section', { class: 'panel' }, [
          el('h2', { text: res.status === 404 ? 'Không tìm thấy từ' : 'Không tải được từ' }),
          el('p', { class: 'muted', text: res.data?.error ?? '' }),
          el('a', { href: '/vocabulary', text: '‹ Về kho từ' }),
        ]),
      );
      return;
    }
    fillForm(res.data.word);
    renderCards();
    // Từ vừa thêm: server đang lấy phát âm chạy nền → hỏi lại vài lần
    for (let i = 0; i < 5 && word.audioStatus === 'pending'; i++) {
      await new Promise((r) => setTimeout(r, 2000));
      await refreshAudio();
    }
    // Quay lại từ tab Cambridge (sau khi bấm bookmarklet) → cập nhật phát âm
    window.addEventListener('focus', refreshAudio);
  }
}
