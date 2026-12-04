/**
 * Thẻ "điền vào câu": che từ đang học trong câu tự đặt. Hàm thuần.
 * Nhận cả dạng biến đổi thường gặp: postpone → postponed / postponing / postpones / postponement,
 * apply → applied, plan → planned, look forward to → looking forward to.
 */

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Từ + các đuôi biến đổi thường gặp (không dùng w* để tránh che nhầm: plan ≠ plant).
 */
function stemPattern(word: string): string {
  const w = word.toLowerCase();
  const ENDINGS = 'ed|ing|er|ers|ment|ments|ation|ations|ion|ions|al|ance|ence';
  if (w.length > 3 && w.endsWith('e')) return `${escape(w.slice(0, -1))}(?:e|es|ed|ing|er|ers|ement|ements|ation|ations|ion|ions|al)`;
  if (w.length > 3 && /[^aeiou]y$/.test(w)) return `${escape(w.slice(0, -1))}(?:y|ies|ied|ying|ier|iers|iment|iments)`;
  const last = escape(w.slice(-1));
  return `${escape(w)}(?:${last}?(?:ed|ing|er|ers)|s|es|d|${ENDINGS})?`;
}

export function termPattern(term: string): RegExp | null {
  const words = term.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  // Từ đầu (thường là động từ) được biến đổi; các từ sau giữ nguyên
  const parts = words.map((w, i) => (i === 0 ? stemPattern(w) : escape(w.toLowerCase())));
  return new RegExp(`(?<![\\w'])${parts.join('\\s+')}(?![\\w'])`, 'i');
}

export interface Cloze {
  /** Câu đã che, chỗ trống là "_____" */
  masked: string;
  /** Đúng chữ trong câu (vd "postponed") */
  answer: string;
  sentence: string;
}

export function makeCloze(sentence: string, term: string): Cloze | null {
  const re = termPattern(term);
  if (!re) return null;
  const m = re.exec(sentence);
  if (!m) return null;
  return {
    masked: sentence.slice(0, m.index) + '_____' + sentence.slice(m.index + m[0].length),
    answer: m[0],
    sentence,
  };
}

/** Chuẩn hóa câu trả lời gõ vào để so sánh. */
export const normalizeAnswer = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^\p{L}\p{N}'\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Đúng nếu khớp chữ trong câu hoặc khớp từ gốc. */
export function isCorrectAnswer(input: string, accepted: string[]): boolean {
  const value = normalizeAnswer(input);
  return value.length > 0 && accepted.some((a) => normalizeAnswer(a) === value);
}
