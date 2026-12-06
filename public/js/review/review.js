/**
 * Trang Ôn tập: lật thẻ theo hàng ôn hôm nay, chấm Quên / Khó / Nhớ / Dễ.
 * Kiểu thẻ: recognize (Anh → Việt), cloze (điền từ vào câu tự đặt), type_meaning (Việt → Anh),
 * mistake (làm lại câu sai trong Sổ lỗi sai: chọn A–D rồi xem vì sao sai + bài học).
 */
import { api } from '../api.js';
import { mountLayout } from '../layout.js';
import { el, isTyping, pronounce, pronounceButton, speakButton, toast } from '../ui.js';
import { POS_SHORT, RELATIONS } from '../vocab/constants.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

const RATING_UI = [
  { rating: 'again', label: 'Quên', key: '1', cls: 'rate-again' },
  { rating: 'hard', label: 'Khó', key: '2', cls: 'rate-hard' },
  { rating: 'good', label: 'Nhớ', key: '3', cls: 'rate-good' },
  { rating: 'easy', label: 'Dễ', key: '4', cls: 'rate-easy' },
];
const KIND_LABEL = { recognize: 'Anh → Việt', cloze: 'Điền vào câu', type_meaning: 'Việt → Anh', mistake: 'Làm lại câu sai' };
const CHOICES = ['A', 'B', 'C', 'D'];

/** 0 → "Hôm nay", 7 → "1 tuần", 30 → "1 tháng"… */
export function formatInterval(days) {
  if (days <= 0) return 'Hôm nay';
  if (days % 365 === 0) return `${days / 365} năm`;
  if (days >= 30 && days % 30 === 0) return `${days / 30} tháng`;
  if (days >= 7 && days % 7 === 0) return `${days / 7} tuần`;
  return `${days} ngày`;
}

/** "2026-12-05" → "05/12/2026" */
const formatDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');

const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^\p{L}\p{N}'\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

if (user) {
  const res = await api('/api/reviews/today');
  if (!res.ok) {
    $('card').replaceChildren(el('p', { class: 'form-error', text: res.data?.error ?? 'Không tải được bài ôn' }));
  } else {
    start(res.data);
  }
}

function start(data) {
  const accent = data.settings.preferredAccent === 'uk' ? 'en-GB' : 'en-US';
  const autoPlay = data.settings.autoPlayAudio;
  const queue = [...data.cards];
  const total = queue.length;
  const tally = { again: 0, hard: 0, good: 0, easy: 0 };
  const doneIds = new Set();
  let reviewedBefore = data.counts.reviewedToday;
  let current = null;
  let phase = 'front'; // front | back
  let typed = null; // { value, correct } khi thẻ cần gõ
  let shownAt = 0;
  let busy = false;

  const card = $('card');

  function renderCounts() {
    const left = queue.length;
    const newLeft = queue.filter((c) => c.isNew).length;
    $('counts').replaceChildren(
      el('span', { class: 'count count-due', text: `Cần ôn: ${left - newLeft}` }),
      el('span', { class: 'count count-new', text: `Mới: ${newLeft}` }),
      el('span', { class: 'count muted', text: `Đã ôn hôm nay: ${reviewedBefore}` }),
    );
    const finished = total ? doneIds.size / total : 1;
    $('progress').style.width = `${Math.round(finished * 100)}%`;
  }

  function ipaOf(word) {
    return accent === 'en-GB' ? word.ipaUk || word.ipaUs : word.ipaUs || word.ipaUk;
  }

  function play() {
    if (current?.word) pronounce(current.word, accent);
  }

  // ---------- Thẻ câu sai ----------
  function mistakeInfo(m) {
    return [m.source, m.questionNo && `Câu ${m.questionNo}`, formatDate(m.mistakeDate)].filter(Boolean).join(' · ');
  }

  function choose(letter) {
    const m = current.mistake;
    typed = { value: letter, correct: letter === m.correctAnswer, hinted: false };
    renderBack();
  }

  function renderMistakeFront() {
    const m = current.mistake;
    const hasChoices = Boolean(m.correctAnswer);
    card.replaceChildren(
      el('div', { class: 'card-meta' }, [
        el('span', { class: 'badge', text: KIND_LABEL.mistake }),
        el('span', { class: 'badge badge-own', text: `Part ${m.toeicPart}` }),
        current.isLeech && el('span', { class: 'badge badge-warn', text: 'Sai nhiều lần' }),
      ]),
      el('div', { class: 'card-front mistake-front' }, [
        el('p', { class: 'muted small', text: mistakeInfo(m) }),
        el('div', { class: 'mistake-content', text: m.content ?? '' }),
        hasChoices
          ? el('p', { class: 'muted small', text: 'Chọn đáp án đúng (phím A–D):' })
          : el('p', { class: 'muted small', text: 'Tự làm lại câu này, nhớ ra đáp án và bài học rồi mới lật thẻ.' }),
        hasChoices &&
          el('div', { class: 'choices' }, CHOICES.map((c) => el('button', { type: 'button', class: 'choice-btn', text: c, onclick: () => choose(c) }))),
      ]),
      el('div', { class: 'card-actions' }, [
        hasChoices
          ? el('button', { type: 'button', class: 'link-btn', text: 'Không nhớ – xem đáp án', onclick: () => { typed = { value: '', correct: false, hinted: false }; renderBack(); } })
          : el('button', { type: 'button', class: 'btn btn-auto', text: 'Hiện đáp án', onclick: renderBack }),
      ]),
    );
  }

  function mistakeBack() {
    const m = current.mistake;
    return el('div', { class: 'card-back mistake-back' }, [
      el('p', { class: 'muted small', text: mistakeInfo(m) }),
      el('div', { class: 'mistake-content', text: m.content ?? '' }),
      (m.correctAnswer || m.chosenAnswer) &&
        el('p', { class: 'mistake-answers' }, [
          m.correctAnswer && el('span', { class: 'card-answer', text: `Đáp án đúng: ${m.correctAnswer}` }),
          m.chosenAnswer && m.chosenAnswer !== m.correctAnswer && el('span', { class: 'muted' }, [' · lần đầu chọn ', el('s', { text: m.chosenAnswer })]),
        ]),
      el('p', { class: 'small' }, [el('b', { text: 'Loại lỗi: ' }), m.errorType, m.topic ? ` – ${m.topic}` : '']),
      m.whyWrong && el('p', { class: 'small' }, [el('b', { text: 'Vì sao sai: ' }), m.whyWrong]),
      m.lesson && el('p', { class: 'small mnemonic', text: `💡 ${m.lesson}` }),
      m.note && el('p', { class: 'small muted', text: m.note }),
    ]);
  }

  // ---------- Mặt trước ----------
  function renderFront() {
    phase = 'front';
    typed = null;
    shownAt = performance.now();
    if (current.kind === 'mistake') return renderMistakeFront();
    const w = current.word;
    const meta = el('div', { class: 'card-meta' }, [
      el('span', { class: 'badge', text: KIND_LABEL[current.kind] }),
      current.isNew && el('span', { class: 'badge badge-own', text: 'Mới' }),
      current.isLeech && el('span', { class: 'badge badge-warn', text: 'Từ cứng đầu' }),
    ]);

    if (current.kind === 'recognize') {
      card.replaceChildren(
        meta,
        el('div', { class: 'card-front' }, [
          el('div', { class: 'card-term' }, [
            el('span', { text: w.term }),
            w.partOfSpeech && el('span', { class: 'badge', text: POS_SHORT[w.partOfSpeech] }),
          ]),
          ipaOf(w) && el('div', { class: 'card-ipa', text: ipaOf(w) }),
          el('div', { class: 'card-audio' }, [pronounceButton(() => w, 'en-GB', '🔊 UK'), pronounceButton(() => w, 'en-US', '🔊 US')]),
          el('p', { class: 'muted small', text: 'Nghĩa là gì? Nhớ ra rồi mới lật thẻ.' }),
        ]),
        el('div', { class: 'card-actions' }, el('button', { type: 'button', class: 'btn btn-auto', text: 'Hiện đáp án', onclick: renderBack })),
      );
      if (autoPlay) play();
      return;
    }

    // Thẻ phải gõ chữ: điền vào câu / Việt → Anh
    const input = el('input', {
      class: 'answer-input',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      placeholder: 'Gõ từ tiếng Anh…',
      'aria-label': 'Câu trả lời',
    });
    const hint = el('p', { class: 'muted small hint-line' });
    let hintLevel = 0;
    const answer = current.kind === 'cloze' ? current.cloze.answer : w.term;
    const showHint = () => {
      hintLevel = Math.min(hintLevel + 1, answer.length);
      hint.textContent = `Gợi ý: ${answer.slice(0, hintLevel)}${'_'.repeat(Math.max(answer.length - hintLevel, 0)).replace(/_/g, '_ ')}`;
      input.focus();
    };
    const check = () => {
      const value = input.value.trim();
      const accepted = current.kind === 'cloze' ? [current.cloze.answer, w.term] : [w.term];
      typed = { value, correct: value !== '' && accepted.some((a) => normalize(a) === normalize(value)), hinted: hintLevel > 0 };
      renderBack();
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        check();
      }
    });

    const prompt =
      current.kind === 'cloze'
        ? [
            el('p', { class: 'card-sentence', text: current.cloze.masked }),
            current.cloze.vi && el('p', { class: 'muted', text: current.cloze.vi }),
            el('p', { class: 'muted small', text: `Nghĩa của từ: ${w.meaningVi ?? ''}` }),
          ]
        : [
            el('div', { class: 'card-term card-meaning' }, [
              el('span', { text: w.meaningVi ?? '' }),
              w.partOfSpeech && el('span', { class: 'badge', text: POS_SHORT[w.partOfSpeech] }),
            ]),
            el('p', { class: 'muted small', text: 'Gõ từ tiếng Anh có nghĩa này.' }),
          ];

    card.replaceChildren(
      meta,
      el('div', { class: 'card-front' }, [...prompt, input, hint]),
      el('div', { class: 'card-actions' }, [
        el('button', { type: 'button', class: 'btn btn-auto', text: 'Kiểm tra', onclick: check }),
        el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Gợi ý', onclick: showHint }),
        el('button', {
          type: 'button',
          class: 'link-btn',
          text: 'Không nhớ – xem đáp án',
          onclick: () => {
            typed = { value: '', correct: false, hinted: hintLevel > 0 };
            renderBack();
          },
        }),
      ]),
    );
    input.focus();
  }

  // ---------- Mặt sau ----------
  function rateButtons(suggested) {
    return el(
      'div',
      { class: 'rate-buttons' },
      RATING_UI.map((r) =>
        el('button', {
          type: 'button',
          class: `rate-btn ${r.cls}${suggested === r.rating ? ' suggested' : ''}`,
          onclick: () => grade(r.rating),
        }, [el('span', { class: 'rate-label', text: r.label }), el('span', { class: 'rate-interval', text: formatInterval(current.previews[r.rating]) }), el('span', { class: 'rate-key', text: r.key })]),
      ),
    );
  }

  function renderBack() {
    phase = 'back';
    const suggested = typed ? (typed.correct ? (typed.hinted ? 'hard' : 'good') : 'again') : null;
    const verb = current.kind === 'mistake' ? 'chọn' : 'gõ';

    const result =
      typed &&
      el('div', { class: `typed-result ${typed.correct ? 'ok' : 'wrong'}` }, [
        typed.correct ? '✓ Đúng rồi!' : typed.value ? [`✗ Bạn ${verb}: `, el('s', { text: typed.value })] : '✗ Chưa nhớ',
      ].flat());

    if (current.kind === 'mistake') {
      card.replaceChildren(
        el('div', { class: 'card-meta' }, [
          el('span', { class: 'badge', text: KIND_LABEL.mistake }),
          el('span', { class: 'badge badge-own', text: `Part ${current.mistake.toeicPart}` }),
          el('a', { href: `/mistakes?id=${current.mistake.id}`, target: '_blank', rel: 'noopener', class: 'small', text: 'Sửa ↗' }),
        ]),
        ...(result ? [result] : []),
        mistakeBack(),
        rateButtons(suggested),
      );
      card.querySelector('.rate-btn.suggested, .rate-good')?.focus();
      return;
    }

    const w = current.word;

    const sentenceBlock =
      current.kind === 'cloze'
        ? el('p', { class: 'card-sentence' }, highlight(current.cloze.sentence, current.cloze.answer))
        : null;

    const own = w.sentences.filter((s) => current.kind !== 'cloze' || s.en !== current.cloze.sentence).slice(0, 3);
    const synonyms = w.relations.filter((r) => r.relation === 'synonym').map((r) => r.text);
    const antonyms = w.relations.filter((r) => r.relation === 'antonym').map((r) => r.text);
    const confusable = w.relations.filter((r) => r.relation === 'confusable');

    card.replaceChildren(
      el('div', { class: 'card-meta' }, [
        el('span', { class: 'badge', text: KIND_LABEL[current.kind] }),
        el('a', { href: `/word?id=${w.id}`, target: '_blank', rel: 'noopener', class: 'small', text: 'Sửa từ ↗' }),
      ]),
      ...(result ? [result] : []),
      el('div', { class: 'card-back' }, [
        el('div', { class: 'card-term' }, [
          el('span', { text: w.term }),
          w.partOfSpeech && el('span', { class: 'badge', text: POS_SHORT[w.partOfSpeech] }),
        ]),
        el('div', { class: 'card-ipa' }, [
          [w.ipaUk && `UK ${w.ipaUk}`, w.ipaUs && `US ${w.ipaUs}`].filter(Boolean).join('   ·   '),
          ' ',
          pronounceButton(() => w, 'en-GB', '🔊 UK'),
          pronounceButton(() => w, 'en-US', '🔊 US'),
        ]),
        el('p', { class: 'card-answer', text: w.meaningVi ?? '— chưa có nghĩa —' }),
        sentenceBlock,
        current.kind === 'cloze' && current.cloze.vi && el('p', { class: 'muted', text: current.cloze.vi }),
        own.length > 0 &&
          el('ul', { class: 'card-list' }, own.map((s) => el('li', {}, [speakButton(s.en), el('span', { text: s.en }), s.vi && el('span', { class: 'muted', text: ` – ${s.vi}` })]))),
        w.phrases.length > 0 &&
          el('p', { class: 'small' }, [el('b', { text: 'Cụm từ: ' }), w.phrases.slice(0, 4).map((p) => p.phrase + (p.meaningVi ? ` (${p.meaningVi})` : '')).join(' · ')]),
        synonyms.length > 0 && el('p', { class: 'small' }, [el('b', { text: `${RELATIONS.synonym}: ` }), synonyms.join(', ')]),
        antonyms.length > 0 && el('p', { class: 'small' }, [el('b', { text: `${RELATIONS.antonym}: ` }), antonyms.join(', ')]),
        confusable.length > 0 &&
          el('p', { class: 'small' }, [el('b', { text: `${RELATIONS.confusable}: ` }), confusable.map((r) => r.text + (r.note ? ` (${r.note})` : '')).join(' · ')]),
        familyLine(w.wordFamily),
        w.mnemonic && el('p', { class: 'small mnemonic', text: `💡 ${w.mnemonic}` }),
      ]),
      rateButtons(suggested),
    );
    // Thẻ gõ chữ: phát âm sau khi lật (phát trước sẽ lộ đáp án)
    if (autoPlay && current.kind !== 'recognize') play();
    card.querySelector('.rate-btn.suggested, .rate-good')?.focus();
  }

  function familyLine(family) {
    const parts = Object.entries(family ?? {}).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    return parts.length > 0 && el('p', { class: 'small' }, [el('b', { text: 'Word family: ' }), parts.join(' · ')]);
  }

  function highlight(sentence, answer) {
    const i = sentence.toLowerCase().indexOf(answer.toLowerCase());
    if (i < 0) return [sentence];
    return [sentence.slice(0, i), el('mark', { text: sentence.slice(i, i + answer.length) }), sentence.slice(i + answer.length)];
  }

  // ---------- Chấm ----------
  async function grade(rating) {
    if (busy || phase !== 'back') return;
    busy = true;
    const responseMs = Math.round(performance.now() - shownAt);
    const { ok, data: body } = await api(`/api/reviews/${current.id}`, {
      method: 'POST',
      body: { rating, responseMs, answerText: typed?.value || undefined },
    });
    busy = false;
    if (!ok) return toast(body?.error ?? 'Không lưu được', 'error');

    tally[rating]++;
    reviewedBefore++;
    queue.shift();
    if (body.card.becameLeech) {
      toast(
        current.word
          ? `"${current.word.term}" là từ cứng đầu – thử thêm mẹo nhớ hoặc câu mới`
          : 'Câu này sai nhiều lần – xem lại "Bài học" trong Sổ lỗi sai nhé',
        'info',
        5000,
      );
    }
    if (rating === 'again') {
      // Quên → quay lại cuối phiên hôm nay
      queue.push({ ...current, isNew: false, step: body.card.step, previews: body.card.previews });
    } else {
      doneIds.add(current.id);
    }
    next();
  }

  function next() {
    renderCounts();
    current = queue[0] ?? null;
    if (!current) return renderDone();
    renderFront();
  }

  function renderDone() {
    $('keys').hidden = true;
    const reviewed = Object.values(tally).reduce((a, b) => a + b, 0);
    card.replaceChildren(
      el('div', { class: 'done' }, [
        el('div', { class: 'done-emoji', text: reviewed ? '🎉' : '✅' }),
        el('h2', { text: reviewed ? 'Xong bài ôn hôm nay!' : 'Hôm nay không còn thẻ nào cần ôn' }),
        reviewed > 0 &&
          el('p', { class: 'muted', text: `Đã chấm ${reviewed} lần: Quên ${tally.again} · Khó ${tally.hard} · Nhớ ${tally.good} · Dễ ${tally.easy}` }),
        !reviewed &&
          el('p', {
            class: 'muted',
            text: 'Từ mới chỉ thành thẻ ôn khi đã có nghĩa (thẻ "Điền vào câu" cần thêm câu tự đặt). Thêm từ ở trang Từ vựng nhé.',
          }),
        el('div', { class: 'row done-links' }, [
          el('a', { class: 'btn btn-auto', href: '/', text: 'Về trang chủ' }),
          el('a', { class: 'btn btn-ghost', href: '/vocabulary', text: 'Thêm từ mới' }),
        ]),
      ]),
    );
  }

  // ---------- Phím tắt ----------
  document.addEventListener('keydown', (e) => {
    if (!current || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e.target)) return; // đang gõ đáp án: Enter do ô nhập xử lý
    if (phase === 'front' && (e.key === ' ' || e.key === 'Enter') && (current.kind === 'recognize' || current.kind === 'mistake')) {
      e.preventDefault();
      renderBack();
    } else if (phase === 'front' && current.kind === 'mistake' && current.mistake.correctAnswer && CHOICES.includes(e.key.toUpperCase())) {
      e.preventDefault();
      choose(e.key.toUpperCase());
    } else if (phase === 'back') {
      const r = RATING_UI.find((x) => x.key === e.key);
      if (r) {
        e.preventDefault();
        grade(r.rating);
      }
    }
    if (e.key === 'r' || e.key === 'R') play();
  });

  next();
}
