import { pool } from '../../db/pool.js';
import { withTransaction } from '../../db/tx.js';
import { HttpError } from '../../utils/http-error.js';
import { type Cloze, makeCloze } from './cloze.js';
import { previewIntervals, type Rating, schedule } from './srs.js';

/** Kiểu thẻ từ vựng đã có giao diện ôn. */
export const WORD_CARD_KINDS = ['recognize', 'cloze', 'type_meaning'] as const;
export type WordCardKind = (typeof WORD_CARD_KINDS)[number];

/**
 * Tạo thẻ còn thiếu cho các từ của người dùng (theo kiểu thẻ đang bật):
 *   recognize (Anh → Việt), type_meaning (Việt → Anh): từ đã có nghĩa
 *   cloze (điền vào câu): từ có nghĩa + ít nhất 1 câu tự đặt
 * Chạy mỗi lần mở trang ôn – rẻ vì có unique index (word_id, card_kind).
 */
export async function syncWordCards(userId: number) {
  await pool.query(
    `INSERT INTO cards (user_id, word_id, card_kind)
     SELECT w.user_id, w.id, k.kind
       FROM words w
       JOIN user_settings s ON s.user_id = w.user_id
      CROSS JOIN LATERAL unnest(s.enabled_card_kinds) AS k(kind)
      WHERE w.user_id = $1
        AND k.kind = ANY ($2::text[])
        AND nullif(trim(w.meaning_vi), '') IS NOT NULL
        AND (k.kind <> 'cloze'
             OR EXISTS (SELECT 1 FROM word_sentences x WHERE x.word_id = w.id AND x.kind = 'own'))
     ON CONFLICT DO NOTHING`,
    [userId, WORD_CARD_KINDS],
  );
}

interface QueueRow {
  id: number;
  kind: WordCardKind | 'mistake';
  step: number;
  lapses: number;
  isLeech: boolean;
  isNew: boolean;
  dueDate: string;
  wordId: number | null;
  mistakeId: number | null;
}

interface Settings {
  today: string;
  srsIntervals: number[];
  newCardsPerDay: number;
  maxReviewsPerDay: number;
  preferredAccent: 'us' | 'uk';
  autoPlayAudio: boolean;
  enabledCardKinds: string[];
}

async function getSettings(userId: number): Promise<Settings> {
  const { rows } = await pool.query<Settings>(
    `SELECT user_today($1)::text AS today, srs_intervals AS "srsIntervals",
            new_cards_per_day AS "newCardsPerDay", max_reviews_per_day AS "maxReviewsPerDay",
            preferred_accent AS "preferredAccent", auto_play_audio AS "autoPlayAudio",
            enabled_card_kinds AS "enabledCardKinds"
       FROM user_settings WHERE user_id = $1`,
    [userId],
  );
  if (!rows[0]) throw new HttpError(500, 'Thiếu cài đặt người dùng');
  return rows[0];
}

/**
 * Thẻ cần ôn hôm nay: thẻ đến hạn (quá hạn lâu nhất trước) rồi thẻ mới.
 * - Thẻ mới tối đa new_cards_per_day / ngày (trừ số thẻ từ mới đã học hôm nay).
 * - Một từ mới chỉ học thẻ "Anh → Việt" trước; các kiểu khác mở từ hôm sau.
 * - Thẻ câu sai ("làm lại") không tính vào giới hạn từ mới: đến hạn (từ hôm sau ngày sai) là vào hàng ôn.
 * - Tổng không quá max_reviews_per_day.
 */
async function queueRows(userId: number, kinds: string[]): Promise<QueueRow[]> {
  const { rows } = await pool.query<QueueRow>(
    `WITH s AS (
       SELECT us.*, user_today($1) AS today FROM user_settings us WHERE us.user_id = $1
     ),
     new_today AS (
       SELECT count(DISTINCT l.card_id) AS n
         FROM review_logs l JOIN cards c ON c.id = l.card_id, s
        WHERE l.user_id = $1 AND l.review_date = s.today AND l.due_before IS NULL AND c.word_id IS NOT NULL
     ),
     due AS (
       SELECT c.id, false AS is_new, 1 AS grp, c.due_date AS sort_date, c.id AS sort_id
         FROM cards c, s
        WHERE c.user_id = $1 AND NOT c.suspended AND c.due_date <= s.today
          AND ((c.word_id IS NOT NULL AND c.last_reviewed_at IS NOT NULL AND c.card_kind = ANY ($2::text[]))
               OR c.mistake_id IS NOT NULL)
        ORDER BY c.due_date, c.id
        LIMIT (SELECT max_reviews_per_day FROM s)
     ),
     fresh AS (
       SELECT c.id, true AS is_new, 2 AS grp, w.created_at::date AS sort_date, w.id AS sort_id
         FROM cards c JOIN words w ON w.id = c.word_id, s
        WHERE c.user_id = $1 AND NOT c.suspended AND c.last_reviewed_at IS NULL
          AND c.card_kind = ANY ($2::text[])
          AND (c.card_kind = 'recognize'
               OR NOT ('recognize' = ANY ($2::text[]))
               OR EXISTS (SELECT 1 FROM cards r
                           WHERE r.word_id = c.word_id AND r.card_kind = 'recognize'
                             AND r.last_reviewed_at IS NOT NULL
                             AND (r.last_reviewed_at AT TIME ZONE s.timezone)::date < s.today))
        ORDER BY w.created_at, w.id, array_position(ARRAY['recognize','cloze','type_meaning'], c.card_kind)
        LIMIT greatest((SELECT new_cards_per_day FROM s) - (SELECT n FROM new_today), 0)
     ),
     picked AS (
       SELECT * FROM due UNION ALL SELECT * FROM fresh
       ORDER BY grp, sort_date, sort_id
       LIMIT (SELECT max_reviews_per_day FROM s)
     )
     SELECT c.id, CASE WHEN c.mistake_id IS NOT NULL THEN 'mistake' ELSE c.card_kind END AS kind,
            c.step, c.lapses, c.is_leech AS "isLeech", p.is_new AS "isNew",
            c.due_date::text AS "dueDate", c.word_id AS "wordId", c.mistake_id AS "mistakeId"
       FROM picked p JOIN cards c ON c.id = p.id
      ORDER BY p.grp, p.sort_date, p.sort_id`,
    [userId, kinds],
  );
  return rows;
}

/** Nội dung từ cho mặt trước / mặt sau thẻ (lấy 1 lần cho cả hàng ôn). */
async function loadWords(userId: number, wordIds: number[]) {
  if (!wordIds.length) return new Map<number, WordContent>();
  const [words, sentences, phrases, relations] = await Promise.all([
    pool.query(
      `SELECT id, term, part_of_speech AS "partOfSpeech", meaning_vi AS "meaningVi",
              ipa_uk AS "ipaUk", ipa_us AS "ipaUs", word_family AS "wordFamily", mnemonic,
              audio_uk_path AS "audioUkPath", audio_us_path AS "audioUsPath", audio_source AS "audioSource"
         FROM words WHERE user_id = $1 AND id = ANY ($2::bigint[])`,
      [userId, wordIds],
    ),
    pool.query(
      `SELECT word_id AS "wordId", kind, en, vi FROM word_sentences
        WHERE user_id = $1 AND word_id = ANY ($2::bigint[])
        ORDER BY word_id, (kind = 'own') DESC, id`,
      [userId, wordIds],
    ),
    pool.query(
      `SELECT word_id AS "wordId", phrase, meaning_vi AS "meaningVi" FROM word_phrases
        WHERE user_id = $1 AND word_id = ANY ($2::bigint[]) ORDER BY word_id, id`,
      [userId, wordIds],
    ),
    pool.query(
      `SELECT word_id AS "wordId", relation, related_text AS text, note FROM word_relations
        WHERE user_id = $1 AND word_id = ANY ($2::bigint[]) ORDER BY word_id, id`,
      [userId, wordIds],
    ),
  ]);
  const map = new Map<number, WordContent>();
  for (const w of words.rows) map.set(w.id, { ...w, sentences: [], phrases: [], relations: [] });
  for (const s of sentences.rows) map.get(s.wordId)?.sentences.push({ kind: s.kind, en: s.en, vi: s.vi });
  for (const p of phrases.rows) map.get(p.wordId)?.phrases.push({ phrase: p.phrase, meaningVi: p.meaningVi });
  for (const r of relations.rows) map.get(r.wordId)?.relations.push({ relation: r.relation, text: r.text, note: r.note });
  return map;
}

interface WordContent {
  id: number;
  term: string;
  meaningVi: string | null;
  sentences: { kind: string; en: string; vi: string | null }[];
  phrases: { phrase: string; meaningVi: string | null }[];
  relations: { relation: string; text: string; note: string | null }[];
  [key: string]: unknown;
}

/** Nội dung câu sai cho thẻ "làm lại". */
async function loadMistakes(userId: number, ids: number[]) {
  const map = new Map<number, Record<string, unknown>>();
  if (!ids.length) return map;
  const { rows } = await pool.query(
    `SELECT id, mistake_date::text AS "mistakeDate", source, toeic_part AS "toeicPart", question_no AS "questionNo",
            chosen_answer AS "chosenAnswer", correct_answer AS "correctAnswer", error_type AS "errorType",
            topic, content, why_wrong AS "whyWrong", lesson, note
       FROM mistakes WHERE user_id = $1 AND id = ANY ($2::bigint[])`,
    [userId, ids],
  );
  for (const m of rows) map.set(m.id, m);
  return map;
}

/** Chọn câu tự đặt che được từ – đổi câu theo ngày để không học thuộc vị trí. */
function pickCloze(word: WordContent, today: string): (Cloze & { vi: string | null }) | null {
  const options = word.sentences
    .filter((s) => s.kind === 'own')
    .map((s) => ({ cloze: makeCloze(s.en, word.term), vi: s.vi }))
    .filter((x): x is { cloze: Cloze; vi: string | null } => x.cloze !== null);
  if (!options.length) return null;
  const day = Number(today.replaceAll('-', ''));
  const chosen = options[day % options.length]!;
  return { ...chosen.cloze, vi: chosen.vi };
}

export async function getTodayQueue(userId: number) {
  await syncWordCards(userId);
  const settings = await getSettings(userId);
  const kinds = settings.enabledCardKinds.filter((k) => (WORD_CARD_KINDS as readonly string[]).includes(k));
  const rows = await queueRows(userId, kinds);
  const [words, mistakes] = await Promise.all([
    loadWords(userId, [...new Set(rows.flatMap((r) => (r.wordId ? [r.wordId] : [])))]),
    loadMistakes(userId, rows.flatMap((r) => (r.mistakeId ? [r.mistakeId] : []))),
  ]);

  const cards = [];
  for (const row of rows) {
    const base = {
      id: row.id,
      kind: row.kind,
      isNew: row.isNew,
      step: row.step,
      lapses: row.lapses,
      isLeech: row.isLeech,
      dueDate: row.dueDate,
      previews: previewIntervals(row.step, settings.srsIntervals),
    };
    if (row.mistakeId) {
      const mistake = mistakes.get(row.mistakeId);
      if (mistake) cards.push({ ...base, mistake });
      continue;
    }
    const word = row.wordId ? words.get(row.wordId) : undefined;
    if (!word) continue;
    let cloze = null;
    if (row.kind === 'cloze') {
      cloze = pickCloze(word, settings.today);
      if (!cloze) continue; // câu tự đặt không chứa từ (vd dạng bất quy tắc) → bỏ qua
    }
    cards.push({ ...base, word, cloze });
  }

  const { rows: stats } = await pool.query(
    `SELECT count(*)::int AS "reviewedToday",
            count(DISTINCT l.card_id) FILTER (WHERE l.due_before IS NULL AND c.word_id IS NOT NULL)::int AS "learnedNewToday"
       FROM review_logs l LEFT JOIN cards c ON c.id = l.card_id
      WHERE l.user_id = $1 AND l.review_date = user_today($1)`,
    [userId],
  );

  return {
    today: settings.today,
    settings: { preferredAccent: settings.preferredAccent, autoPlayAudio: settings.autoPlayAudio },
    counts: {
      due: cards.filter((c) => !c.isNew).length,
      new: cards.filter((c) => c.isNew).length,
      ...stats[0],
    },
    cards,
  };
}

/** Chấm 1 thẻ: tính bậc / ngày ôn mới, ghi lịch sử ôn. */
export async function gradeCard(
  userId: number,
  cardId: number,
  input: { rating: Rating; responseMs?: number | undefined; answerText?: string | undefined },
) {
  return withTransaction(async (client) => {
    const { rows } = await client.query(
      `SELECT c.id, c.step, c.lapses, c.due_date::text AS "dueDate", c.last_reviewed_at IS NOT NULL AS reviewed, c.is_leech AS "wasLeech",
              s.srs_intervals AS intervals, s.leech_threshold AS "leechThreshold", user_today($2)::text AS today
         FROM cards c JOIN user_settings s ON s.user_id = c.user_id
        WHERE c.id = $1 AND c.user_id = $2
        FOR UPDATE OF c`,
      [cardId, userId],
    );
    const card = rows[0];
    if (!card) throw new HttpError(404, 'Không tìm thấy thẻ');

    const next = schedule({ step: card.step, lapses: card.lapses, reviewed: card.reviewed }, input.rating, {
      intervals: card.intervals,
      today: card.today,
      leechThreshold: card.leechThreshold,
    });

    await client.query(
      `UPDATE cards SET step = $3, due_date = $4, reps = reps + 1, lapses = $5, is_leech = $6, last_reviewed_at = now()
        WHERE id = $1 AND user_id = $2`,
      [cardId, userId, next.step, next.dueDate, next.lapses, next.isLeech],
    );
    await client.query(
      `INSERT INTO review_logs (user_id, card_id, review_date, rating, step_before, step_after, interval_days,
                                due_before, response_ms, answer_text)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        userId, cardId, card.today, input.rating, card.step, next.step, next.intervalDays,
        card.reviewed ? card.dueDate : null, input.responseMs ?? null, input.answerText ?? null,
      ],
    );
    return {
      id: cardId,
      ...next,
      becameLeech: next.isLeech && !card.wasLeech,
      // Khoảng của 4 nút cho lần hiện lại (thẻ "Quên" quay lại cuối phiên)
      previews: previewIntervals(next.step, card.intervals),
    };
  });
}

/** Tổng quan cho trang chủ. */
export async function getSummary(userId: number) {
  const queue = await getTodayQueue(userId);
  const { rows } = await pool.query(
    `SELECT
       (SELECT count(*)::int FROM cards c, user_settings s
         WHERE c.user_id = $1 AND s.user_id = $1 AND NOT c.suspended AND c.last_reviewed_at IS NULL
           AND c.card_kind = ANY (s.enabled_card_kinds)) AS "newTotal",
       (SELECT count(*)::int FROM cards WHERE user_id = $1 AND is_leech) AS leeches,
       (SELECT count(*)::int FROM cards WHERE user_id = $1 AND last_reviewed_at IS NOT NULL AND step >= 5) AS mature,
       (SELECT coalesce(json_agg(json_build_object('date', d::date::text, 'count', n) ORDER BY d), '[]')
          FROM (SELECT gs AS d,
                       (SELECT count(*)::int FROM cards c
                         WHERE c.user_id = $1 AND NOT c.suspended AND c.last_reviewed_at IS NOT NULL
                           AND c.due_date = gs::date) AS n
                  FROM generate_series(user_today($1) + 1, user_today($1) + 7, interval '1 day') gs) x
       ) AS upcoming,
       (SELECT count(*)::int FROM (
          SELECT review_date FROM review_logs WHERE user_id = $1 GROUP BY review_date
        ) d) AS "studyDays"`,
    [userId],
  );
  return { today: queue.today, ...queue.counts, ...rows[0] };
}

/** Lịch ôn của các thẻ thuộc 1 từ (hiện ở trang từ). */
export async function cardsOfWord(userId: number, wordId: number) {
  const { rows } = await pool.query(
    `SELECT id, card_kind AS kind, step, due_date::text AS "dueDate", reps, lapses, is_leech AS "isLeech",
            suspended, last_reviewed_at IS NULL AS "isNew"
       FROM cards WHERE user_id = $1 AND word_id = $2
      ORDER BY array_position(ARRAY['recognize','cloze','type_meaning'], card_kind)`,
    [userId, wordId],
  );
  return rows;
}

/** Học lại từ đầu (về thẻ mới) hoặc tạm dừng / bật lại một thẻ. */
export async function updateCard(userId: number, cardId: number, patch: { suspended?: boolean | undefined; reset?: boolean | undefined }) {
  const { rows } = await pool.query(
    `UPDATE cards
        SET suspended = coalesce($3, suspended),
            step      = CASE WHEN $4 THEN 0 ELSE step END,
            lapses    = CASE WHEN $4 THEN 0 ELSE lapses END,
            is_leech  = CASE WHEN $4 THEN false ELSE is_leech END,
            due_date  = CASE WHEN $4 THEN user_today($2) ELSE due_date END,
            last_reviewed_at = CASE WHEN $4 THEN NULL ELSE last_reviewed_at END
      WHERE id = $1 AND user_id = $2
      RETURNING id`,
    [cardId, userId, patch.suspended ?? null, patch.reset ?? false],
  );
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy thẻ');
}
