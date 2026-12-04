/**
 * Tạo prompt cho ChatGPT và đọc kết quả JSON dán về (không gọi API, không cần key).
 * Hàm thuần – chạy được cả trên trình duyệt lẫn vitest.
 */
import { POS, TOPICS } from './constants.js';

const POS_ALIASES = {
  noun: 'n', 'n.': 'n', 'danh từ': 'n',
  verb: 'v', 'v.': 'v', 'động từ': 'v',
  adjective: 'adj', 'adj.': 'adj', 'a': 'adj', 'tính từ': 'adj',
  adverb: 'adv', 'adv.': 'adv', 'trạng từ': 'adv',
  'phrasal verb': 'phrasal_v', 'phrasal-verb': 'phrasal_v', phrasal_verb: 'phrasal_v', 'phr.v': 'phrasal_v', 'cụm động từ': 'phrasal_v',
  'noun phrase': 'phrase', 'cụm từ': 'phrase', expression: 'phrase',
  preposition: 'prep', 'prep.': 'prep', 'giới từ': 'prep',
  conjunction: 'conj', 'conj.': 'conj', 'liên từ': 'conj',
  pronoun: 'pron', 'pron.': 'pron', 'đại từ': 'pron',
  determiner: 'det', 'det.': 'det',
  'thành ngữ': 'idiom',
};

/** "Noun", "n.", "v | n", "verb (transitive)" → 'n' / 'v' / ... (null nếu không nhận ra) */
export function normalizePos(value) {
  if (typeof value !== 'string') return null;
  const first = value.split(/[|,/;]/)[0].trim().toLowerCase();
  const clean = first.replace(/\s*\(.*\)\s*$/, '').trim();
  if (clean in POS) return clean;
  return POS_ALIASES[clean] ?? POS_ALIASES[clean.replace(/\.$/, '')] ?? null;
}

export function buildWordPrompt(term, partOfSpeech) {
  const word = term.trim();
  const posHint = partOfSpeech ? ` (loại từ: ${partOfSpeech})` : '';
  return `Bạn là giáo viên TOEIC. Với từ "${word}"${posHint}, hãy trả về DUY NHẤT một khối JSON đúng mẫu sau.
Nghĩa và giải thích bằng tiếng Việt, ví dụ trong bối cảnh công sở / TOEIC, không viết thêm gì ngoài JSON:
{
  "word": "${word}",
  "part_of_speech": "n | v | adj | adv | phrasal_v | phrase | prep | conj",
  "ipa_uk": "/.../",
  "ipa_us": "/.../",
  "meaning_vi": "nghĩa ngắn gọn, hay gặp trong TOEIC",
  "topic": "chọn 1 trong: ${TOPICS.join(', ')}",
  "word_family": { "n": "", "v": "", "adj": "", "adv": "" },
  "synonyms": ["..."],
  "antonyms": ["..."],
  "phrases": [ { "phrase": "...", "meaning_vi": "...", "example": "..." } ],
  "examples": [ { "en": "...", "vi": "..." } ],
  "confusables": [ { "word": "...", "difference_vi": "..." } ]
}
Yêu cầu: 3–5 phrases (collocation hay gặp trong TOEIC), 2–3 examples, mảng nào không có thì để [].`;
}

export function buildSentenceCheckPrompt(term, sentence) {
  return `Tôi đang học từ "${term.trim()}". Đây là câu tôi tự đặt: "${sentence.trim()}".
Câu đúng ngữ pháp và tự nhiên chưa? Nếu chưa, đưa ra câu đã sửa và giải thích lỗi ngắn gọn bằng tiếng Việt.
Trả về DUY NHẤT JSON: { "is_correct": true/false, "corrected": "...", "explanation_vi": "..." }`;
}

/**
 * Lấy object JSON từ đoạn văn bản dán về (bỏ ```json, chữ thừa trước/sau, dấu phẩy thừa, ngoặc kép cong).
 * @returns {object} - ném Error nếu không đọc được
 */
export function extractJson(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Chưa dán kết quả');
  let body = text.replace(/```(?:json)?/gi, '');
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('Không tìm thấy khối JSON { ... } trong kết quả');
  body = body.slice(start, end + 1);
  const attempts = [
    body,
    body.replace(/,\s*([}\]])/g, '$1'),
    body.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, '$1'),
  ];
  for (const candidate of attempts) {
    try {
      const value = JSON.parse(candidate);
      if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    } catch {
      /* thử cách tiếp theo */
    }
  }
  throw new Error('JSON không hợp lệ – hãy copy lại nguyên khối JSON từ ChatGPT');
}

const str = (v) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const list = (v) => {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') return v.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
  return [];
};
const ipa = (v) => {
  const s = str(v);
  if (!s) return '';
  return s.startsWith('/') || s.startsWith('[') ? s : `/${s}/`;
};
const lower = (s) => s.toLowerCase();

function uniqueBy(items, key) {
  const seen = new Set();
  return items.filter((item) => {
    const k = key(item);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * Đọc kết quả "thông tin từ" → dữ liệu khớp với API POST /api/words.
 * Chỉ trả trường có giá trị; ô trống bị bỏ.
 */
export function parseWordResult(text) {
  const raw = extractJson(text);
  const term = str(raw.word ?? raw.term);

  const family = {};
  const rawFamily = raw.word_family && typeof raw.word_family === 'object' ? raw.word_family : {};
  for (const key of ['n', 'v', 'adj', 'adv']) {
    const value = rawFamily[key] ?? rawFamily[{ n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb' }[key]];
    const joined = Array.isArray(value) ? value.map(str).filter(Boolean).join(', ') : str(value);
    if (joined && joined !== '-') family[key] = joined;
  }

  const sentences = uniqueBy(
    list(raw.examples ?? raw.sentences)
      .map((e) => (typeof e === 'string' ? { en: e.trim(), vi: '' } : { en: str(e?.en ?? e?.sentence), vi: str(e?.vi ?? e?.meaning_vi) }))
      .filter((e) => e.en)
      .map((e) => ({ ...e, kind: 'ai_example' })),
    (e) => lower(e.en),
  );

  const phrases = uniqueBy(
    list(raw.phrases ?? raw.collocations)
      .map((p) =>
        typeof p === 'string'
          ? { phrase: p.trim(), meaningVi: '', example: '' }
          : { phrase: str(p?.phrase), meaningVi: str(p?.meaning_vi ?? p?.meaning), example: str(p?.example) },
      )
      .filter((p) => p.phrase),
    (p) => lower(p.phrase),
  );

  const relations = [];
  const self = lower(term);
  const pushRel = (relation, items) => {
    for (const item of list(items)) {
      const textValue = typeof item === 'string' ? item.trim() : str(item?.word ?? item?.text);
      const note = typeof item === 'string' ? '' : str(item?.difference_vi ?? item?.note ?? item?.difference);
      if (textValue && lower(textValue) !== self) relations.push({ relation, text: textValue, note });
    }
  };
  pushRel('synonym', raw.synonyms);
  pushRel('antonym', raw.antonyms);
  pushRel('confusable', raw.confusables ?? raw.confusable_with);

  const topicRaw = str(raw.topic);
  const topic = TOPICS.find((t) => lower(t) === lower(topicRaw)) ?? (topicRaw && !topicRaw.includes(',') ? topicRaw : '');

  return {
    term,
    partOfSpeech: normalizePos(raw.part_of_speech ?? raw.pos),
    ipaUk: ipa(raw.ipa_uk ?? raw.ipa),
    ipaUs: ipa(raw.ipa_us ?? raw.ipa),
    meaningVi: str(raw.meaning_vi ?? raw.meaning),
    topic,
    wordFamily: family,
    sentences,
    phrases,
    relations: uniqueBy(relations, (r) => `${r.relation}:${lower(r.text)}`),
  };
}

/** Đọc kết quả "kiểm tra câu" → { isCorrect, corrected, explanation } */
export function parseSentenceCheck(text) {
  const raw = extractJson(text);
  const isCorrect = raw.is_correct === true || raw.is_correct === 'true';
  const corrected = str(raw.corrected ?? raw.correction);
  const explanation = str(raw.explanation_vi ?? raw.explanation);
  if (!isCorrect && !corrected) throw new Error('Kết quả thiếu "corrected" (câu đã sửa)');
  return { isCorrect, corrected, explanation };
}
