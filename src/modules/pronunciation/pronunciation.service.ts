import { createHash, randomBytes } from 'node:crypto';
import { z } from 'zod';
import { pool } from '../../db/pool.js';
import { HttpError } from '../../utils/http-error.js';
import { createWord } from '../vocabulary/vocabulary.repository.js';
import { createWordSchema } from '../vocabulary/vocabulary.schemas.js';
import {
  audioExists,
  audioFileName,
  MAX_AUDIO_BYTES,
  relativeAudioPath,
  saveAudio,
} from './audio-store.js';
import { ipaOf, mapCambridgePos, termFromCambridgeUrl } from './cambridge.js';
import {
  type Accent,
  commonsDerivativesUrl,
  parseCommonsDerivatives,
  parseWiktionaryPronunciation,
  USER_AGENT,
  wiktionaryPageUrl,
} from './wiktionary.js';

const ACCENTS: Accent[] = ['uk', 'us'];
const TIMEOUT_MS = 10_000;

export interface PronunciationState {
  wordId: number;
  term: string;
  audioStatus: string;
  audioSource: string | null;
  audioUkPath: string | null;
  audioUsPath: string | null;
  ipaUk: string | null;
  ipaUs: string | null;
  partOfSpeech: string | null;
}

const STATE_COLUMNS = `id AS "wordId", term, audio_status AS "audioStatus", audio_source AS "audioSource",
  audio_uk_path AS "audioUkPath", audio_us_path AS "audioUsPath", ipa_uk AS "ipaUk", ipa_us AS "ipaUs", part_of_speech AS "partOfSpeech"`;

async function getState(userId: number, wordId: number): Promise<PronunciationState> {
  const { rows } = await pool.query<PronunciationState>(
    `SELECT ${STATE_COLUMNS} FROM words WHERE id = $1 AND user_id = $2`,
    [wordId, userId],
  );
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy từ');
  return rows[0];
}

// ---------------------------------------------------------------------------
// Gọi mạng lịch sự: lần lượt từng request, cách nhau ≥ 1 giây (Wikimedia giới hạn tốc độ),
// có thời gian chờ, thử lại 1 lần khi lỗi mạng / 5xx.
// ---------------------------------------------------------------------------
const MIN_GAP_MS = 1_000;
let lane: Promise<unknown> = Promise.resolve();

function politeFetch(url: string): Promise<Response> {
  const run = async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url, {
          signal: AbortSignal.timeout(TIMEOUT_MS),
          headers: { 'User-Agent': USER_AGENT, 'Api-User-Agent': USER_AGENT },
        });
        if (res.status < 500) return res;
        lastError = new Error(`HTTP ${res.status}`);
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError;
  };
  const result = lane.then(run);
  lane = result.catch(() => undefined).then(() => new Promise((r) => setTimeout(r, MIN_GAP_MS)));
  return result;
}

async function downloadMp3(url: string): Promise<Buffer> {
  const res = await politeFetch(url);
  if (!res.ok) throw new Error(`Tải âm thanh lỗi HTTP ${res.status}`);
  const size = Number(res.headers.get('content-length') ?? 0);
  if (size > MAX_AUDIO_BYTES) throw new Error('File âm thanh quá lớn');
  return Buffer.from(await res.arrayBuffer());
}

// ---------------------------------------------------------------------------
// Nguồn 1: Wiktionary (tự động)
// ---------------------------------------------------------------------------
/**
 * Lấy phát âm cho 1 từ từ Wiktionary, lưu mp3 vào storage/audio, cập nhật DB.
 * - Không ghi đè phát âm Cambridge (nguồn người dùng tự chọn).
 * - Phiên âm chỉ điền vào ô đang trống.
 */
export async function fetchFromWiktionary(userId: number, wordId: number): Promise<PronunciationState> {
  const word = await getState(userId, wordId);
  if (word.audioSource === 'cambridge') return word;

  const setStatus = async (status: 'not_found' | 'error') => {
    await pool.query(
      `UPDATE words SET audio_status = $3, audio_fetched_at = now() WHERE id = $1 AND user_id = $2`,
      [wordId, userId, status],
    );
    return { ...word, audioStatus: status };
  };

  // Câu / cụm dài: từ điển không có mục riêng → dùng giọng trình duyệt
  if (word.term.trim().split(/\s+/).length > 4) return setStatus('not_found');

  let found: ReturnType<typeof parseWiktionaryPronunciation>;
  let mp3Urls: Map<string, string>;
  try {
    const page = await politeFetch(wiktionaryPageUrl(word.term));
    if (!page.ok) return setStatus(page.status === 404 ? 'not_found' : 'error');
    const json = (await page.json()) as { parse?: { wikitext?: string }; error?: { code?: string } };
    if (json.error) return setStatus(json.error.code === 'missingtitle' ? 'not_found' : 'error');
    found = parseWiktionaryPronunciation(json.parse?.wikitext ?? '', word.partOfSpeech);

    const files = ACCENTS.map((a) => found[a].file).filter((f): f is string => Boolean(f));
    mp3Urls = new Map();
    if (files.length) {
      const res = await politeFetch(commonsDerivativesUrl(files));
      if (!res.ok) return setStatus('error');
      mp3Urls = parseCommonsDerivatives(await res.json());
    }
  } catch (err) {
    console.warn(`[pronunciation] ${word.term}: ${err instanceof Error ? err.message : err}`);
    return setStatus('error');
  }

  const paths: Partial<Record<Accent, string>> = {};
  for (const accent of ACCENTS) {
    const url = found[accent].file && mp3Urls.get(found[accent].file.toLowerCase());
    if (!url) continue;
    const rel = relativeAudioPath(accent, audioFileName('wiktionary', url));
    try {
      if (!(await audioExists(rel))) await saveAudio(rel, await downloadMp3(url));
      paths[accent] = rel;
    } catch (err) {
      console.warn(`[pronunciation] ${word.term} (${accent}): ${err instanceof Error ? err.message : err}`);
    }
  }
  const ipaUk = found.uk.ipa ? ipaOf(found.uk.ipa) : null;
  const ipaUs = found.us.ipa ? ipaOf(found.us.ipa) : null;
  const gotAudio = Boolean(paths.uk || paths.us);
  if (!gotAudio && (found.uk.file || found.us.file)) return setStatus('error');

  const { rows } = await pool.query<PronunciationState>(
    `UPDATE words
        SET audio_uk_path = $3, audio_us_path = $4,
            audio_status = CASE WHEN $7 THEN 'ok' ELSE 'not_found' END,
            audio_source = CASE WHEN $7 THEN 'wiktionary' ELSE NULL END,
            audio_fetched_at = now(),
            ipa_uk = coalesce(nullif(ipa_uk, ''), $5),
            ipa_us = coalesce(nullif(ipa_us, ''), $6)
      WHERE id = $1 AND user_id = $2 AND audio_source IS DISTINCT FROM 'cambridge'
      RETURNING ${STATE_COLUMNS}`,
    [wordId, userId, paths.uk ?? null, paths.us ?? null, ipaUk, ipaUs, gotAudio],
  );
  return rows[0] ?? getState(userId, wordId);
}

// Hàng đợi tự động lấy phát âm khi thêm / đổi từ – chạy nền, lần lượt từng từ
let queue: Promise<unknown> = Promise.resolve();

export function scheduleAutoFetch(userId: number, wordId: number) {
  queue = queue
    .then(() => fetchFromWiktionary(userId, wordId))
    .catch((err: unknown) => {
      if (!(err instanceof HttpError)) console.warn('[pronunciation] auto fetch:', err);
    });
}

/** Gọi khi người dùng đổi chữ của từ: bỏ âm thanh cũ (không còn đúng) rồi lấy lại. */
export async function onTermChanged(userId: number, wordId: number) {
  await pool.query(
    `UPDATE words SET audio_uk_path = NULL, audio_us_path = NULL, audio_source = NULL,
                      audio_status = 'pending', audio_fetched_at = NULL
      WHERE id = $1 AND user_id = $2`,
    [wordId, userId],
  );
  scheduleAutoFetch(userId, wordId);
}

// ---------------------------------------------------------------------------
// Nguồn 2: Cambridge – dữ liệu do bookmarklet gửi từ trang người dùng đang xem
// ---------------------------------------------------------------------------
const base64Audio = z
  .string()
  .max(Math.ceil((MAX_AUDIO_BYTES * 4) / 3) + 4, 'File âm thanh quá lớn')
  .regex(/^[A-Za-z0-9+/]+={0,2}$/, 'Âm thanh không hợp lệ');

const cambridgeEntry = z.object({
  pos: z.string().trim().max(60).default(''),
  ukIpa: z.string().trim().max(100).optional(),
  usIpa: z.string().trim().max(100).optional(),
  ukSrc: z.string().max(300).optional(),
  usSrc: z.string().max(300).optional(),
  ukAudio: base64Audio.optional(),
  usAudio: base64Audio.optional(),
});

export const cambridgeImportSchema = z.object({
  headword: z.string().trim().min(1).max(100),
  pageUrl: z.string().max(500).default(''),
  wordId: z.number().int().positive().optional(),
  entries: z.array(cambridgeEntry).min(1, 'Không tìm thấy mục từ nào trên trang').max(6),
});
export type CambridgeImport = z.infer<typeof cambridgeImportSchema>;
type CambridgeEntry = CambridgeImport['entries'][number];

function pickEntry(entries: CambridgeEntry[], partOfSpeech: string | null) {
  const hasAudio = (e: CambridgeEntry) => Boolean(e.ukAudio || e.usAudio);
  return (
    entries.find((e) => partOfSpeech && mapCambridgePos(e.pos) === partOfSpeech && hasAudio(e)) ??
    entries.find(hasAudio) ??
    entries[0]!
  );
}

async function saveCambridgeAudio(entry: CambridgeEntry) {
  const paths: Partial<Record<Accent, string>> = {};
  for (const accent of ACCENTS) {
    const b64 = accent === 'uk' ? entry.ukAudio : entry.usAudio;
    if (!b64) continue;
    const data = Buffer.from(b64, 'base64');
    const key = (accent === 'uk' ? entry.ukSrc : entry.usSrc) || createHash('sha256').update(data).digest('hex');
    const rel = relativeAudioPath(accent, audioFileName('cambridge', key));
    if (!(await audioExists(rel))) await saveAudio(rel, data); // ném lỗi nếu không phải mp3
    paths[accent] = rel;
  }
  return paths;
}

export interface CambridgeResult {
  wordId: number;
  term: string;
  created: boolean;
  accents: Accent[];
}

/**
 * Lưu phát âm Cambridge vào từ khớp trong kho (hoặc tạo từ mới nếu chưa có).
 * Cambridge là nguồn người dùng chủ động chọn → ghi đè âm thanh và phiên âm hiện có.
 */
export async function importCambridge(userId: number, input: CambridgeImport): Promise<CambridgeResult[]> {
  const terms = [input.headword, termFromCambridgeUrl(input.pageUrl)]
    .filter((t): t is string => Boolean(t))
    .map((t) => t.toLowerCase());

  let targets: { id: number; term: string; partOfSpeech: string | null; created: boolean }[];
  const params = input.wordId ? [userId, input.wordId] : [userId, terms];
  const { rows } = await pool.query<{ id: number; term: string; partOfSpeech: string | null }>(
    `SELECT id, term, part_of_speech AS "partOfSpeech" FROM words
      WHERE user_id = $1 AND ${input.wordId ? 'id = $2' : 'lower(term) = ANY($2::text[])'}
      ORDER BY id`,
    params,
  );
  targets = rows.map((r) => ({ ...r, created: false }));

  if (!targets.length) {
    const first = input.entries[0]!;
    const word = await createWord(
      userId,
      createWordSchema.parse({ term: input.headword, partOfSpeech: mapCambridgePos(first.pos) }),
    );
    targets = [{ id: word.id, term: word.term, partOfSpeech: word.partOfSpeech, created: true }];
  }

  const results: CambridgeResult[] = [];
  for (const target of targets) {
    const entry = pickEntry(input.entries, target.partOfSpeech);
    const paths = await saveCambridgeAudio(entry);
    const hasAudio = Boolean(paths.uk || paths.us);
    await pool.query(
      `UPDATE words
          SET audio_uk_path = coalesce($3, audio_uk_path),
              audio_us_path = coalesce($4, audio_us_path),
              audio_source  = CASE WHEN $7 THEN 'cambridge' ELSE audio_source END,
              audio_status  = CASE WHEN $7 THEN 'ok' ELSE audio_status END,
              audio_fetched_at = CASE WHEN $7 THEN now() ELSE audio_fetched_at END,
              ipa_uk = coalesce($5, ipa_uk),
              ipa_us = coalesce($6, ipa_us)
        WHERE id = $1 AND user_id = $2`,
      [target.id, userId, paths.uk ?? null, paths.us ?? null, ipaOf(entry.ukIpa), ipaOf(entry.usIpa), hasAudio],
    );
    results.push({ wordId: target.id, term: target.term, created: target.created, accents: ACCENTS.filter((a) => paths[a]) });
  }
  return results;
}

// ---------------------------------------------------------------------------
// Mã bí mật của bookmarklet
// ---------------------------------------------------------------------------
const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

/** Tạo mã mới (mã cũ hết hiệu lực). Trả về mã gốc – chỉ hiện 1 lần. */
export async function createImportToken(userId: number) {
  const token = `lt_${randomBytes(24).toString('base64url')}`;
  await pool.query('UPDATE users SET import_token_hash = $2 WHERE id = $1', [userId, hashToken(token)]);
  return token;
}

export async function revokeImportToken(userId: number) {
  await pool.query('UPDATE users SET import_token_hash = NULL WHERE id = $1', [userId]);
}

export async function hasImportToken(userId: number) {
  const { rows } = await pool.query('SELECT import_token_hash IS NOT NULL AS has FROM users WHERE id = $1', [userId]);
  return Boolean(rows[0]?.has);
}

export async function userIdFromToken(token: string): Promise<number | null> {
  if (!/^lt_[A-Za-z0-9_-]{32}$/.test(token)) return null;
  const { rows } = await pool.query<{ id: number }>('SELECT id FROM users WHERE import_token_hash = $1', [
    hashToken(token),
  ]);
  return rows[0]?.id ?? null;
}

/** File âm thanh này có thuộc một từ của người dùng không? (để phục vụ file) */
export async function userOwnsAudio(userId: number, relPath: string) {
  const { rowCount } = await pool.query(
    'SELECT 1 FROM words WHERE user_id = $1 AND (audio_uk_path = $2 OR audio_us_path = $2) LIMIT 1',
    [userId, relPath],
  );
  return Boolean(rowCount);
}

/** Chữ hiện tại của từ (để biết người dùng có đổi chữ khi sửa không). */
export async function currentTerm(userId: number, wordId: number): Promise<string | null> {
  const { rows } = await pool.query<{ term: string }>('SELECT term FROM words WHERE id = $1 AND user_id = $2', [
    wordId,
    userId,
  ]);
  return rows[0]?.term ?? null;
}
