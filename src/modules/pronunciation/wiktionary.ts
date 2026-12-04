/**
 * Nguồn phát âm tự động: Wiktionary (API MediaWiki chính thức, cho phép gọi tự động).
 * - Đọc wikitext mục English → phiên âm IPA (RP = UK, GA = US) và file ghi âm người thật.
 * - File gốc .ogg trên Wikimedia Commons; Commons có sẵn bản chuyển sang mp3 (derivatives).
 * (Free Dictionary API dùng chính các bản ghi này nhưng link mp3 của họ đã hỏng – 404.)
 */

export type Accent = 'uk' | 'us';

export interface AccentPron {
  /** Tên file trên Commons, vd "en-us-postpone.ogg" */
  file?: string;
  ipa?: string;
}
export type WiktionaryPron = Record<Accent, AccentPron>;

export const WIKIMEDIA_AUDIO_HOSTS = new Set(['upload.wikimedia.org']);
export const USER_AGENT = 'LearnToeicLocal/0.1 (personal study app; local use)';

export function wiktionaryPageUrl(term: string) {
  const page = encodeURIComponent(term.trim().toLowerCase().replace(/\s+/g, ' '));
  return `https://en.wiktionary.org/w/api.php?action=parse&page=${page}&prop=wikitext&format=json&formatversion=2&redirects=1`;
}

export function commonsDerivativesUrl(files: string[]) {
  const titles = files.map((f) => `File:${f}`).join('|');
  return `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles)}&prop=videoinfo&viprop=derivatives&format=json&formatversion=2`;
}

// ---------------------------------------------------------------------------
// Đọc wikitext
// ---------------------------------------------------------------------------
const UK_TAGS = /\b(RP|UK|GB|SSB|Received Pronunciation|British|England)\b/i;
const US_TAGS = /\b(GA|US|USA|General American|American)\b/i;
const POS_WORDS: [RegExp, string][] = [
  [/\bnoun\b/i, 'n'],
  [/\bverb\b/i, 'v'],
  [/\badjective\b|\badj\b/i, 'adj'],
  [/\badverb\b/i, 'adv'],
];

interface Item {
  kind: 'ipa' | 'audio';
  accent: Accent | 'both' | null;
  value: string;
  pos: string | null;
}

/** Tham số của template, vd {{IPA|en|/x/|a=RP}} → ['en','/x/'] + { a: 'RP' } */
function templates(line: string, name: string) {
  const out: { args: string[]; named: Record<string, string> }[] = [];
  const re = new RegExp(`\\{\\{${name}\\|([^{}]*)\\}\\}`, 'gi');
  for (const m of line.matchAll(re)) {
    const args: string[] = [];
    const named: Record<string, string> = {};
    for (const part of m[1]!.split('|')) {
      const eq = part.indexOf('=');
      if (eq > 0 && /^[a-z0-9]+$/i.test(part.slice(0, eq).trim())) named[part.slice(0, eq).trim()] = part.slice(eq + 1).trim();
      else args.push(part.trim());
    }
    out.push({ args, named });
  }
  return out;
}

function accentOf(text: string | undefined): Accent | null {
  if (!text) return null;
  if (UK_TAGS.test(text)) return 'uk';
  if (US_TAGS.test(text)) return 'us';
  return null;
}

function posOf(text: string): string | null {
  for (const [re, pos] of POS_WORDS) if (re.test(text)) return pos;
  return null;
}

/** Wiktionary viết âm r là ɹ; từ điển phổ thông (Cambridge, Oxford) viết r → đổi cho quen mắt. */
export const normalizeIpa = (ipa: string) => ipa.replace(/ɹ/g, 'r').trim();

/** Lấy phần ==English== của trang. */
export function englishSection(wikitext: string) {
  const parts = wikitext.split(/^==\s*English\s*==\s*$/m);
  if (parts.length < 2) return '';
  return parts[1]!.split(/^==[^=].*==\s*$/m)[0] ?? '';
}

/**
 * Đọc phát âm UK / US từ wikitext. partOfSpeech (n, v, …) giúp chọn đúng cách đọc
 * khi danh từ / động từ đọc khác nhau (vd record).
 */
export function parseWiktionaryPronunciation(wikitext: string, partOfSpeech?: string | null): WiktionaryPron {
  const items: Item[] = [];
  let parentAccent: Accent | null = null;
  let lastHintIndex = 0;

  for (const raw of englishSection(wikitext).split('\n')) {
    const line = raw.trim();
    if (!line.startsWith('*')) continue;
    const isTop = !line.startsWith('**');
    const accentTags = [...templates(line, 'a'), ...templates(line, 'accent')].map((t) => t.args.join(' ')).join(' ');
    const lineAccent = accentOf(accentTags) ?? accentOf(line.match(/\|a=([^|}]*)/)?.[1]);
    if (isTop) parentAccent = lineAccent;
    const linePos = posOf(templates(line, 'q').map((t) => t.args.join(' ')).join(' ') + ' ' + (line.match(/\(''?([^)]*)''?\)/)?.[1] ?? ''));

    for (const t of templates(line, 'IPA')) {
      if (t.args[0] !== 'en') continue;
      const ipa = t.args.slice(1).find((a) => /^[/[]/.test(a));
      if (!ipa) continue;
      const accent = accentOf(t.named.a) ?? lineAccent ?? (isTop ? null : parentAccent);
      items.push({ kind: 'ipa', accent: accent ?? 'both', value: normalizeIpa(ipa), pos: linePos });
    }

    for (const t of templates(line, 'audio')) {
      if (t.args[0] !== 'en' || !t.args[1]) continue;
      const file = t.args[1];
      const fromName = /^en-(us|uk|gb)-/i.exec(file)?.[1]?.toLowerCase();
      const accent = accentOf(t.named.a) ?? (fromName === 'us' ? 'us' : fromName ? 'uk' : null);
      if (!accent) continue; // không rõ giọng (vd giọng Úc) → bỏ
      const pos = posOf(file.replace(/[-_.]/g, ' ')) ?? linePos;
      items.push({ kind: 'audio', accent, value: file, pos });
      // File ghi rõ loại từ (vd en-us-record-noun.ogg) → các phiên âm ngay trước nó cũng thuộc loại từ đó
      if (pos) {
        for (let i = lastHintIndex; i < items.length - 1; i++) items[i]!.pos ??= pos;
        lastHintIndex = items.length;
      }
    }
  }

  const pick = (kind: Item['kind'], accent: Accent) => {
    const candidates = items.filter((i) => i.kind === kind && (i.accent === accent || (kind === 'ipa' && i.accent === 'both')));
    const exact = candidates.filter((i) => i.accent === accent);
    const pool = exact.length ? exact : candidates;
    return (partOfSpeech && pool.find((i) => i.pos === partOfSpeech)) || pool.find((i) => !i.pos) || pool[0];
  };

  const result: WiktionaryPron = { uk: {}, us: {} };
  for (const accent of ['uk', 'us'] as const) {
    const file = pick('audio', accent)?.value;
    const ipa = pick('ipa', accent)?.value;
    if (file) result[accent].file = file;
    if (ipa) result[accent].ipa = ipa;
  }
  return result;
}

/** Từ kết quả API Commons: tên file → link mp3 (bản chuyển đổi). */
export function parseCommonsDerivatives(json: unknown): Map<string, string> {
  const out = new Map<string, string>();
  const query = (json as { query?: { normalized?: { from: string; to: string }[]; pages?: unknown[] } })?.query;
  if (!query?.pages) return out;
  const fromTitle = new Map((query.normalized ?? []).map((n) => [n.to, n.from]));
  for (const page of query.pages as { title?: string; videoinfo?: { derivatives?: { src?: string; type?: string }[] }[] }[]) {
    const mp3 = page.videoinfo?.[0]?.derivatives?.find((d) => d.type === 'audio/mpeg')?.src;
    if (!page.title || !mp3) continue;
    let url: URL;
    try {
      url = new URL(mp3);
    } catch {
      continue;
    }
    if (url.protocol !== 'https:' || !WIKIMEDIA_AUDIO_HOSTS.has(url.hostname)) continue;
    const original = fromTitle.get(page.title) ?? page.title;
    out.set(original.replace(/^File:/, '').toLowerCase(), url.href);
  }
  return out;
}
