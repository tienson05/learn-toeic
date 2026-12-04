import type { PoolClient } from 'pg';
import { pool } from '../../db/pool.js';
import { PgCode, pgErrorCode, withTransaction } from '../../db/tx.js';
import { HttpError } from '../../utils/http-error.js';
import type {
  CreateWordInput,
  ListWordsQuery,
  PhraseInput,
  PhrasePatch,
  RelationInput,
  SentenceInput,
  SentencePatch,
  UpdateWordInput,
} from './vocabulary.schemas.js';

type Db = PoolClient | typeof pool;

// ---------------------------------------------------------------------------
// Cột trả về (đổi sang camelCase cho frontend)
// ---------------------------------------------------------------------------
const WORD_COLUMNS = `
  w.id, w.term, w.part_of_speech AS "partOfSpeech", w.meaning_vi AS "meaningVi",
  w.ipa_uk AS "ipaUk", w.ipa_us AS "ipaUs", w.word_family AS "wordFamily",
  w.topic, w.toeic_part AS "toeicPart", w.source, w.mnemonic, w.image_url AS "imageUrl",
  w.deck_id AS "deckId", d.title AS "deckTitle",
  w.audio_uk_path AS "audioUkPath", w.audio_us_path AS "audioUsPath", w.audio_status AS "audioStatus", w.audio_source AS "audioSource",
  w.is_complete AS "isComplete", w.created_at AS "createdAt", w.updated_at AS "updatedAt"`;

const SENTENCE_COLUMNS = `
  id, word_id AS "wordId", kind, en, vi, verified, original_en AS "originalEn",
  ai_explanation AS "aiExplanation", created_at AS "createdAt"`;

const PHRASE_COLUMNS = `id, word_id AS "wordId", kind, phrase, meaning_vi AS "meaningVi", example`;

// Trường của bảng words được phép sửa (camelCase → tên cột)
const WORD_FIELD_COLUMNS: Record<string, string> = {
  term: 'term',
  partOfSpeech: 'part_of_speech',
  meaningVi: 'meaning_vi',
  ipaUk: 'ipa_uk',
  ipaUs: 'ipa_us',
  wordFamily: 'word_family',
  topic: 'topic',
  toeicPart: 'toeic_part',
  source: 'source',
  mnemonic: 'mnemonic',
  imageUrl: 'image_url',
  deckId: 'deck_id',
};

const SENTENCE_FIELD_COLUMNS: Record<string, string> = {
  en: 'en',
  vi: 'vi',
  kind: 'kind',
  verified: 'verified',
  originalEn: 'original_en',
  aiExplanation: 'ai_explanation',
};

const PHRASE_FIELD_COLUMNS: Record<string, string> = {
  phrase: 'phrase',
  meaningVi: 'meaning_vi',
  example: 'example',
  kind: 'kind',
};

/** Dựng "col1 = $3, col2 = $4" từ các trường được gửi lên (bỏ qua undefined). */
function buildSet(patch: Record<string, unknown>, columns: Record<string, string>, startAt: number) {
  const sets: string[] = [];
  const values: unknown[] = [];
  for (const [key, value] of Object.entries(patch)) {
    const column = columns[key];
    if (!column || value === undefined) continue;
    values.push(column === 'word_family' ? JSON.stringify(value ?? {}) : value);
    sets.push(`${column} = $${startAt + values.length - 1}`);
  }
  return { sets, values };
}

function wordLabel(term: string, pos?: string | null) {
  return pos ? `"${term}" (${pos})` : `"${term}"`;
}

/** Chuyển lỗi PostgreSQL thường gặp thành lỗi dễ hiểu. */
function mapWordError(err: unknown, term?: string, pos?: string | null): never {
  const code = pgErrorCode(err);
  if (code === PgCode.UNIQUE_VIOLATION && term) {
    throw new HttpError(409, `Từ ${wordLabel(term, pos)} đã có trong kho`);
  }
  if (code === PgCode.FOREIGN_KEY_VIOLATION) throw new HttpError(400, 'Bộ từ không tồn tại');
  throw err;
}

// ---------------------------------------------------------------------------
// Hoàn thiện: có nghĩa + ít nhất 1 câu tự đặt
// ---------------------------------------------------------------------------
async function refreshCompleteness(db: Db, userId: number, wordId: number) {
  await db.query(
    `UPDATE words w
        SET is_complete = (coalesce(btrim(w.meaning_vi), '') <> ''
                           AND EXISTS (SELECT 1 FROM word_sentences s
                                        WHERE s.word_id = w.id AND s.kind = 'own'))
      WHERE w.id = $1 AND w.user_id = $2`,
    [wordId, userId],
  );
}

/** Các quan hệ đang ghi chữ = từ này nhưng chưa liên kết → liên kết lại. */
async function linkIncomingRelations(db: Db, userId: number, wordId: number, term: string) {
  await db.query(
    `UPDATE word_relations SET related_word_id = $2
      WHERE user_id = $1 AND related_word_id IS NULL AND word_id <> $2
        AND lower(related_text) = lower($3)`,
    [userId, wordId, term],
  );
}

async function insertSentence(db: Db, userId: number, wordId: number, s: SentenceInput) {
  const { rows } = await db.query(
    `INSERT INTO word_sentences (user_id, word_id, kind, en, vi, verified, original_en, ai_explanation)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${SENTENCE_COLUMNS}`,
    [userId, wordId, s.kind, s.en, s.vi ?? null, s.verified, s.originalEn ?? null, s.aiExplanation ?? null],
  );
  return rows[0];
}

async function insertPhrase(db: Db, userId: number, wordId: number, p: PhraseInput, skipDuplicate: boolean) {
  const { rows } = await db.query(
    `INSERT INTO word_phrases (user_id, word_id, kind, phrase, meaning_vi, example)
     VALUES ($1, $2, $3, $4, $5, $6)
     ${skipDuplicate ? 'ON CONFLICT DO NOTHING' : ''}
     RETURNING ${PHRASE_COLUMNS}`,
    [userId, wordId, p.kind, p.phrase, p.meaningVi ?? null, p.example ?? null],
  );
  return rows[0] ?? null;
}

async function insertRelation(db: Db, userId: number, wordId: number, r: RelationInput, skipDuplicate: boolean) {
  const { rows } = await db.query(
    `INSERT INTO word_relations (user_id, word_id, relation, related_text, related_word_id, note)
     VALUES ($1, $2, $3, $4,
             (SELECT id FROM words WHERE user_id = $1 AND id <> $2 AND lower(term) = lower($4)
               ORDER BY id LIMIT 1),
             $5)
     ${skipDuplicate ? 'ON CONFLICT DO NOTHING' : ''}
     RETURNING id`,
    [userId, wordId, r.relation, r.text, r.note ?? null],
  );
  return rows[0] ?? null;
}

// ---------------------------------------------------------------------------
// Danh sách từ
// ---------------------------------------------------------------------------
export async function listWords(userId: number, q: ListWordsQuery) {
  const where = ['w.user_id = $1'];
  const params: unknown[] = [userId];
  const add = (sql: string, value: unknown) => {
    params.push(value);
    where.push(sql.replaceAll('?', `$${params.length}`));
  };

  if (q.q) {
    const like = `%${q.q.replace(/[\\%_]/g, (c) => '\\' + c)}%`;
    add('(w.term ILIKE ? OR w.meaning_vi ILIKE ?)', like);
  }
  if (q.deckId) add('w.deck_id = ?', q.deckId);
  if (q.topic) add('w.topic = ?', q.topic);
  if (q.part) add('w.toeic_part = ?', q.part);
  if (q.incomplete) where.push('NOT w.is_complete');

  const order = {
    newest: 'w.created_at DESC, w.id DESC',
    oldest: 'w.created_at ASC, w.id ASC',
    alpha: 'lower(w.term) ASC, w.id ASC',
  }[q.sort];

  params.push(q.limit, (q.page - 1) * q.limit);
  const { rows } = await pool.query(
    `SELECT ${WORD_COLUMNS},
            (SELECT count(*) FROM word_sentences s WHERE s.word_id = w.id) AS "sentenceCount",
            (SELECT count(*) FROM word_phrases   p WHERE p.word_id = w.id) AS "phraseCount",
            count(*) OVER () AS "totalCount"
       FROM words w
       LEFT JOIN decks d ON d.id = w.deck_id
      WHERE ${where.join(' AND ')}
      ORDER BY ${order}
      LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  const total = rows[0]?.totalCount ?? 0;
  const items = rows.map(({ totalCount: _t, ...rest }) => rest);
  return { items, total, page: q.page, limit: q.limit, pages: Math.max(1, Math.ceil(total / q.limit)) };
}

// ---------------------------------------------------------------------------
// Chi tiết 1 từ (kèm câu, cụm từ, quan hệ, và các từ khác nhắc tới từ này)
// ---------------------------------------------------------------------------
export async function getWord(userId: number, wordId: number, db: Db = pool) {
  const { rows } = await db.query(
    `SELECT ${WORD_COLUMNS} FROM words w LEFT JOIN decks d ON d.id = w.deck_id
      WHERE w.id = $1 AND w.user_id = $2`,
    [wordId, userId],
  );
  const word = rows[0];
  if (!word) throw new HttpError(404, 'Không tìm thấy từ');

  const [sentences, phrases, relations, referencedBy] = await Promise.all([
    db.query(
      `SELECT ${SENTENCE_COLUMNS} FROM word_sentences
        WHERE word_id = $1 AND user_id = $2
        ORDER BY (kind = 'own') DESC, created_at, id`,
      [wordId, userId],
    ),
    db.query(
      `SELECT ${PHRASE_COLUMNS} FROM word_phrases WHERE word_id = $1 AND user_id = $2 ORDER BY id`,
      [wordId, userId],
    ),
    db.query(
      `SELECT r.id, r.relation, r.related_text AS "text", r.note,
              r.related_word_id AS "relatedWordId", rw.meaning_vi AS "relatedMeaningVi"
         FROM word_relations r
         LEFT JOIN words rw ON rw.id = r.related_word_id
        WHERE r.word_id = $1 AND r.user_id = $2
        ORDER BY r.relation, r.id`,
      [wordId, userId],
    ),
    db.query(
      `SELECT r.relation, w.id AS "wordId", w.term, w.meaning_vi AS "meaningVi"
         FROM word_relations r JOIN words w ON w.id = r.word_id
        WHERE r.related_word_id = $1 AND r.user_id = $2
        ORDER BY w.term`,
      [wordId, userId],
    ),
  ]);

  return {
    ...word,
    sentences: sentences.rows,
    phrases: phrases.rows,
    relations: relations.rows,
    referencedBy: referencedBy.rows,
  };
}

// ---------------------------------------------------------------------------
// Tạo / sửa / xóa từ
// ---------------------------------------------------------------------------
export async function createWord(userId: number, input: CreateWordInput) {
  return withTransaction(async (client) => {
    let wordId: number;
    try {
      const { rows } = await client.query<{ id: number }>(
        `INSERT INTO words (user_id, deck_id, term, part_of_speech, meaning_vi, ipa_uk, ipa_us,
                            word_family, topic, toeic_part, source, mnemonic, image_url)
         VALUES ($1,
                 -- không chọn bộ từ → cho vào bộ từ đầu tiên (bộ mặc định)
                 CASE WHEN $2::bigint IS NOT NULL THEN $2::bigint
                      WHEN $14 THEN NULL
                      ELSE (SELECT id FROM decks WHERE user_id = $1 ORDER BY id LIMIT 1) END,
                 $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         RETURNING id`,
        [
          userId,
          input.deckId ?? null,
          input.term,
          input.partOfSpeech ?? null,
          input.meaningVi ?? null,
          input.ipaUk ?? null,
          input.ipaUs ?? null,
          JSON.stringify(input.wordFamily ?? {}),
          input.topic ?? null,
          input.toeicPart ?? null,
          input.source ?? null,
          input.mnemonic ?? null,
          input.imageUrl ?? null,
          input.deckId === null, // gửi deckId: null = cố ý không gắn bộ từ
        ],
      );
      wordId = rows[0]!.id;
    } catch (err) {
      mapWordError(err, input.term, input.partOfSpeech);
    }

    for (const s of input.sentences) await insertSentence(client, userId, wordId, s);
    for (const p of input.phrases) await insertPhrase(client, userId, wordId, p, true);
    for (const r of input.relations) {
      if (r.text.toLowerCase() === input.term.toLowerCase()) continue;
      await insertRelation(client, userId, wordId, r, true);
    }
    await linkIncomingRelations(client, userId, wordId, input.term);
    await refreshCompleteness(client, userId, wordId);
    return getWord(userId, wordId, client);
  });
}

export async function updateWord(userId: number, wordId: number, patch: UpdateWordInput) {
  return withTransaction(async (client) => {
    const { sets, values } = buildSet(patch, WORD_FIELD_COLUMNS, 3);
    if (sets.length) {
      try {
        const { rowCount } = await client.query(
          `UPDATE words SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`,
          [wordId, userId, ...values],
        );
        if (!rowCount) throw new HttpError(404, 'Không tìm thấy từ');
      } catch (err) {
        if (err instanceof HttpError) throw err;
        mapWordError(err, patch.term, patch.partOfSpeech);
      }
    }
    if (patch.term) await linkIncomingRelations(client, userId, wordId, patch.term);
    await refreshCompleteness(client, userId, wordId);
    return getWord(userId, wordId, client);
  });
}

export async function deleteWord(userId: number, wordId: number) {
  const { rowCount } = await pool.query('DELETE FROM words WHERE id = $1 AND user_id = $2', [wordId, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy từ');
}

// ---------------------------------------------------------------------------
// Câu
// ---------------------------------------------------------------------------
export async function addSentence(userId: number, wordId: number, input: SentenceInput) {
  return withTransaction(async (client) => {
    try {
      const sentence = await insertSentence(client, userId, wordId, input);
      await refreshCompleteness(client, userId, wordId);
      return sentence;
    } catch (err) {
      if (pgErrorCode(err) === PgCode.FOREIGN_KEY_VIOLATION) throw new HttpError(404, 'Không tìm thấy từ');
      throw err;
    }
  });
}

export async function updateSentence(userId: number, sentenceId: number, patch: SentencePatch) {
  return withTransaction(async (client) => {
    const { sets, values } = buildSet(patch, SENTENCE_FIELD_COLUMNS, 3);
    if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
    const { rows } = await client.query(
      `UPDATE word_sentences SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2
       RETURNING ${SENTENCE_COLUMNS}`,
      [sentenceId, userId, ...values],
    );
    if (!rows[0]) throw new HttpError(404, 'Không tìm thấy câu');
    await refreshCompleteness(client, userId, rows[0].wordId);
    return rows[0];
  });
}

export async function deleteSentence(userId: number, sentenceId: number) {
  return withTransaction(async (client) => {
    const { rows } = await client.query<{ wordId: number }>(
      'DELETE FROM word_sentences WHERE id = $1 AND user_id = $2 RETURNING word_id AS "wordId"',
      [sentenceId, userId],
    );
    if (!rows[0]) throw new HttpError(404, 'Không tìm thấy câu');
    await refreshCompleteness(client, userId, rows[0].wordId);
  });
}

// ---------------------------------------------------------------------------
// Cụm từ
// ---------------------------------------------------------------------------
export async function addPhrase(userId: number, wordId: number, input: PhraseInput) {
  try {
    return await insertPhrase(pool, userId, wordId, input, false);
  } catch (err) {
    const code = pgErrorCode(err);
    if (code === PgCode.UNIQUE_VIOLATION) throw new HttpError(409, `Cụm "${input.phrase}" đã có`);
    if (code === PgCode.FOREIGN_KEY_VIOLATION) throw new HttpError(404, 'Không tìm thấy từ');
    throw err;
  }
}

export async function updatePhrase(userId: number, phraseId: number, patch: PhrasePatch) {
  const { sets, values } = buildSet(patch, PHRASE_FIELD_COLUMNS, 3);
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  try {
    const { rows } = await pool.query(
      `UPDATE word_phrases SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2 RETURNING ${PHRASE_COLUMNS}`,
      [phraseId, userId, ...values],
    );
    if (!rows[0]) throw new HttpError(404, 'Không tìm thấy cụm từ');
    return rows[0];
  } catch (err) {
    if (pgErrorCode(err) === PgCode.UNIQUE_VIOLATION) throw new HttpError(409, 'Cụm từ này đã có');
    throw err;
  }
}

export async function deletePhrase(userId: number, phraseId: number) {
  const { rowCount } = await pool.query('DELETE FROM word_phrases WHERE id = $1 AND user_id = $2', [
    phraseId,
    userId,
  ]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy cụm từ');
}

// ---------------------------------------------------------------------------
// Đồng nghĩa / trái nghĩa / dễ nhầm
// ---------------------------------------------------------------------------
export async function addRelation(userId: number, wordId: number, input: RelationInput) {
  try {
    const row = await insertRelation(pool, userId, wordId, input, false);
    return row;
  } catch (err) {
    const code = pgErrorCode(err);
    if (code === PgCode.UNIQUE_VIOLATION) throw new HttpError(409, `"${input.text}" đã có trong danh sách`);
    if (code === PgCode.FOREIGN_KEY_VIOLATION) throw new HttpError(404, 'Không tìm thấy từ');
    throw err;
  }
}

export async function deleteRelation(userId: number, relationId: number) {
  const { rowCount } = await pool.query('DELETE FROM word_relations WHERE id = $1 AND user_id = $2', [
    relationId,
    userId,
  ]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy');
}

// ---------------------------------------------------------------------------
// Danh sách chủ đề đang dùng (gợi ý cho ô chủ đề)
// ---------------------------------------------------------------------------
export async function listTopics(userId: number): Promise<string[]> {
  const { rows } = await pool.query<{ topic: string }>(
    `SELECT DISTINCT topic FROM words WHERE user_id = $1 AND topic IS NOT NULL ORDER BY topic`,
    [userId],
  );
  return rows.map((r) => r.topic);
}
