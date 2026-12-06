import type { PoolClient } from 'pg';
import { pool } from '../../db/pool.js';
import { withTransaction } from '../../db/tx.js';
import { HttpError } from '../../utils/http-error.js';
import {
  type CreateMistakeInput,
  ERROR_TYPES,
  type ListMistakesQuery,
  MISTAKE_STATUSES,
  type MistakeStatus,
  STAGES,
  type UpdateMistakeInput,
  type WeakPointInput,
} from './mistakes.schemas.js';

const FIELD_COLUMNS: Record<string, string> = {
  mistakeDate: 'mistake_date',
  sessionNo: 'session_no',
  source: 'source',
  toeicPart: 'toeic_part',
  questionNo: 'question_no',
  chosenAnswer: 'chosen_answer',
  correctAnswer: 'correct_answer',
  errorType: 'error_type',
  topic: 'topic',
  content: 'content',
  whyWrong: 'why_wrong',
  lesson: 'lesson',
  note: 'note',
  review: 'review',
};

/** Tình trạng tính từ thẻ ôn của câu sai (xem MISTAKE_STATUSES). */
const STATUS_SQL = `CASE
    WHEN c.last_reviewed_at IS NULL THEN CASE WHEN m.review THEN 'pending' ELSE 'off' END
    WHEN c.step = 0 THEN 'relearn'
    WHEN c.step >= least(3, cardinality(s.srs_intervals)) THEN 'mastered'
    ELSE 'learning'
  END`;

const FROM_SQL = `FROM mistakes m
  JOIN user_settings s ON s.user_id = m.user_id
  LEFT JOIN cards c ON c.mistake_id = m.id`;

const COLUMNS = `m.id, m.mistake_date::text AS "mistakeDate", m.session_no AS "sessionNo", m.source,
  m.toeic_part AS "toeicPart", m.skill, m.question_no AS "questionNo",
  m.chosen_answer AS "chosenAnswer", m.correct_answer AS "correctAnswer", m.error_type AS "errorType",
  m.topic, m.content, m.why_wrong AS "whyWrong", m.lesson, m.note, m.review, m.created_at AS "createdAt",
  ${STATUS_SQL} AS status,
  CASE WHEN c.id IS NULL THEN NULL ELSE json_build_object(
    'id', c.id, 'step', c.step, 'dueDate', c.due_date::text, 'reps', c.reps, 'lapses', c.lapses,
    'suspended', c.suspended, 'isLeech', c.is_leech) END AS card`;

const likeEscape = (s: string) => `%${s.replace(/[\\%_]/g, '\\$&')}%`;

/**
 * Câu sai có thẻ ôn khi: bật "ôn lại" + có nội dung câu (mặt trước thẻ).
 * Thẻ mới đến hạn từ hôm sau ngày sai ("vài ngày sau che đáp án làm lại").
 * Tắt "ôn lại" hoặc xóa nội dung → tạm dừng thẻ (giữ tiến độ).
 */
async function syncMistakeCard(client: PoolClient, userId: number, mistakeId: number) {
  await client.query(
    `INSERT INTO cards (user_id, mistake_id, card_kind, due_date)
     SELECT m.user_id, m.id, 'basic', m.mistake_date + 1
       FROM mistakes m
      WHERE m.id = $1 AND m.user_id = $2 AND m.review AND nullif(trim(m.content), '') IS NOT NULL
     ON CONFLICT DO NOTHING`,
    [mistakeId, userId],
  );
  await client.query(
    `UPDATE cards c SET suspended = NOT (m.review AND nullif(trim(m.content), '') IS NOT NULL)
       FROM mistakes m
      WHERE c.mistake_id = m.id AND m.id = $1 AND m.user_id = $2`,
    [mistakeId, userId],
  );
}

export async function listMistakes(userId: number, q: ListMistakesQuery) {
  const where = ['m.user_id = $1'];
  const values: unknown[] = [userId];
  const add = (sql: (n: number) => string, value: unknown) => {
    values.push(value);
    where.push(sql(values.length));
  };
  if (q.q) {
    add(
      (n) => `(m.content ILIKE $${n} OR m.why_wrong ILIKE $${n} OR m.lesson ILIKE $${n} OR m.topic ILIKE $${n}
               OR m.source ILIKE $${n} OR m.question_no ILIKE $${n} OR m.note ILIKE $${n})`,
      likeEscape(q.q),
    );
  }
  if (q.part) add((n) => `m.toeic_part = $${n}`, q.part);
  if (q.skill) add((n) => `m.skill = $${n}`, q.skill);
  if (q.errorType) add((n) => `m.error_type = $${n}`, q.errorType);
  if (q.status) add((n) => `(${STATUS_SQL}) = $${n}`, q.status);

  const whereSql = where.join(' AND ');
  const order = q.sort === 'oldest' ? 'm.mistake_date, m.id' : 'm.mistake_date DESC, m.id DESC';
  const { rows: countRows } = await pool.query(`SELECT count(*)::int AS total ${FROM_SQL} WHERE ${whereSql}`, values);
  const total: number = countRows[0].total;
  const pages = Math.max(Math.ceil(total / q.limit), 1);
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} ${FROM_SQL} WHERE ${whereSql} ORDER BY ${order}
      LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
    [...values, q.limit, (q.page - 1) * q.limit],
  );
  return { items: rows, total, page: q.page, pages, limit: q.limit };
}

export async function getMistake(userId: number, id: number) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} ${FROM_SQL} WHERE m.user_id = $1 AND m.id = $2`, [userId, id]);
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy câu sai');
  return rows[0];
}

export async function createMistake(userId: number, input: CreateMistakeInput) {
  const id = await withTransaction(async (client) => {
    const columns = ['user_id'];
    const placeholders = ['$1'];
    const values: unknown[] = [userId];
    for (const [key, value] of Object.entries(input)) {
      const column = FIELD_COLUMNS[key];
      if (!column || value === undefined) continue;
      values.push(value);
      columns.push(column);
      placeholders.push(`$${values.length}`);
    }
    if (input.mistakeDate === undefined) {
      columns.push('mistake_date');
      placeholders.push('user_today($1)');
    }
    const { rows } = await client.query<{ id: number }>(
      `INSERT INTO mistakes (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING id`,
      values,
    );
    const newId = rows[0]!.id;
    await syncMistakeCard(client, userId, newId);
    return newId;
  });
  return getMistake(userId, id);
}

export async function updateMistake(userId: number, id: number, input: UpdateMistakeInput) {
  await withTransaction(async (client) => {
    const sets: string[] = [];
    const values: unknown[] = [id, userId];
    for (const [key, value] of Object.entries(input)) {
      const column = FIELD_COLUMNS[key];
      if (!column || value === undefined) continue;
      values.push(value);
      sets.push(`${column} = $${values.length}`);
    }
    if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
    const { rowCount } = await client.query(`UPDATE mistakes SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
    if (!rowCount) throw new HttpError(404, 'Không tìm thấy câu sai');
    await syncMistakeCard(client, userId, id);
  });
  return getMistake(userId, id);
}

export async function deleteMistake(userId: number, id: number) {
  const { rowCount } = await pool.query('DELETE FROM mistakes WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy câu sai');
}

/**
 * Thống kê (thay sheet "Thống kê" của Excel):
 *   ma trận Loại lỗi × Part, xếp hạng (3 loại nhiều nhất = điểm yếu), theo kỹ năng / tình trạng / giai đoạn,
 *   chủ điểm sai nhiều nhất.
 */
export async function getStats(userId: number) {
  const [cells, statuses, sessions, topics] = await Promise.all([
    pool.query<{ errorType: string; part: number; n: number }>(
      `SELECT error_type AS "errorType", toeic_part AS part, count(*)::int AS n
         FROM mistakes WHERE user_id = $1 GROUP BY 1, 2`,
      [userId],
    ),
    pool.query<{ status: MistakeStatus; n: number }>(
      `SELECT ${STATUS_SQL} AS status, count(*)::int AS n ${FROM_SQL} WHERE m.user_id = $1 GROUP BY 1`,
      [userId],
    ),
    pool.query<{ sessionNo: number; n: number }>(
      `SELECT session_no AS "sessionNo", count(*)::int AS n FROM mistakes
        WHERE user_id = $1 AND session_no IS NOT NULL GROUP BY 1`,
      [userId],
    ),
    pool.query<{ topic: string; n: number }>(
      `SELECT min(trim(topic)) AS topic, count(*)::int AS n FROM mistakes
        WHERE user_id = $1 AND nullif(trim(topic), '') IS NOT NULL
        GROUP BY lower(trim(topic)) ORDER BY n DESC, topic LIMIT 5`,
      [userId],
    ),
  ]);

  // Ma trận: các loại gợi ý trước (đúng thứ tự Excel), loại tự gõ xếp sau
  const types: string[] = [...ERROR_TYPES];
  for (const c of cells.rows) if (!types.includes(c.errorType)) types.push(c.errorType);
  const total = cells.rows.reduce((sum, c) => sum + c.n, 0);
  const partTotals = [0, 0, 0, 0, 0, 0, 0];
  const matrix = types.map((errorType) => {
    const parts = [0, 0, 0, 0, 0, 0, 0];
    for (const c of cells.rows) if (c.errorType === errorType) parts[c.part - 1]! += c.n;
    parts.forEach((n, i) => (partTotals[i]! += n));
    const rowTotal = parts.reduce((a, b) => a + b, 0);
    return { errorType, parts, total: rowTotal, percent: total ? rowTotal / total : 0, rank: 0, weak: false };
  });
  for (const row of matrix) {
    row.rank = row.total ? 1 + matrix.filter((r) => r.total > row.total).length : 0;
    row.weak = row.total > 0 && row.rank <= 3;
  }

  const byStatus = Object.fromEntries(MISTAKE_STATUSES.map((s) => [s, 0])) as Record<MistakeStatus, number>;
  for (const s of statuses.rows) byStatus[s.status] = s.n;

  const stages = STAGES.map((st) => ({
    ...st,
    count: sessions.rows.filter((s) => s.sessionNo >= st.from && s.sessionNo <= st.to).reduce((a, s) => a + s.n, 0),
  }));
  const withSession = sessions.rows.reduce((a, s) => a + s.n, 0);

  return {
    total,
    listening: partTotals.slice(0, 4).reduce((a, b) => a + b, 0),
    reading: partTotals.slice(4).reduce((a, b) => a + b, 0),
    byStatus,
    matrix: matrix.filter((r) => r.total > 0 || (ERROR_TYPES as readonly string[]).includes(r.errorType)),
    partTotals,
    weakest: matrix.filter((r) => r.weak).sort((a, b) => a.rank - b.rank).map((r) => r.errorType),
    stages,
    noSession: total - withSession,
    topTopics: topics.rows.map((t) => ({ topic: t.topic, count: t.n })),
  };
}

/** Gợi ý cho form: loại lỗi, nguồn, chủ điểm đã dùng; câu vừa ghi gần nhất (để điền sẵn ngày / buổi / nguồn / Part). */
export async function getOptions(userId: number) {
  const [types, sources, topics, last, today, planDay] = await Promise.all([
    pool.query<{ t: string }>(`SELECT DISTINCT error_type AS t FROM mistakes WHERE user_id = $1 ORDER BY 1`, [userId]),
    pool.query<{ s: string }>(
      `SELECT source AS s FROM mistakes WHERE user_id = $1 AND nullif(trim(source), '') IS NOT NULL
        GROUP BY source ORDER BY max(created_at) DESC LIMIT 30`,
      [userId],
    ),
    pool.query<{ t: string }>(
      `SELECT min(trim(topic)) AS t FROM mistakes WHERE user_id = $1 AND nullif(trim(topic), '') IS NOT NULL
        GROUP BY lower(trim(topic)) ORDER BY count(*) DESC, 1 LIMIT 80`,
      [userId],
    ),
    pool.query(
      `SELECT mistake_date::text AS "mistakeDate", session_no AS "sessionNo", source, toeic_part AS "toeicPart"
         FROM mistakes WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT 1`,
      [userId],
    ),
    pool.query<{ today: string }>(`SELECT user_today($1)::text AS today`, [userId]),
    // Buổi hôm nay của lộ trình đang chạy → điền sẵn cột "Buổi"
    pool.query<{ n: number }>(
      `SELECT user_today($1) - start_date + 1 AS n FROM study_plans
        WHERE user_id = $1 AND status = 'active' AND start_date IS NOT NULL
          AND user_today($1) - start_date + 1 BETWEEN 1 AND total_days
        ORDER BY start_date DESC, id DESC LIMIT 1`,
      [userId],
    ),
  ]);
  const custom = types.rows.map((r) => r.t).filter((t) => !(ERROR_TYPES as readonly string[]).includes(t));
  return {
    today: today.rows[0]!.today,
    errorTypes: [...ERROR_TYPES],
    customErrorTypes: custom,
    sources: sources.rows.map((r) => r.s),
    topics: topics.rows.map((r) => r.t),
    last: last.rows[0] ?? null,
    planDay: planDay.rows[0]?.n ?? null,
  };
}

// ---------- 3 điểm yếu nhất theo mốc ----------
const WEAK_COLUMNS = `id, label, checkpoint_date::text AS "checkpointDate", weaknesses, action_plan AS "actionPlan", improved`;
const WEAK_FIELDS: Record<string, string> = {
  label: 'label',
  checkpointDate: 'checkpoint_date',
  weaknesses: 'weaknesses',
  actionPlan: 'action_plan',
  improved: 'improved',
};

export async function listWeakPoints(userId: number) {
  const { rows } = await pool.query(
    `SELECT ${WEAK_COLUMNS} FROM weak_points WHERE user_id = $1 ORDER BY checkpoint_date, id`,
    [userId],
  );
  return rows;
}

export async function createWeakPoint(userId: number, input: WeakPointInput) {
  const { rows } = await pool.query(
    `INSERT INTO weak_points (user_id, label, checkpoint_date, weaknesses, action_plan, improved)
     VALUES ($1, $2, coalesce($3::date, user_today($1)), $4, $5, $6)
     RETURNING ${WEAK_COLUMNS}`,
    [userId, input.label ?? null, input.checkpointDate ?? null, input.weaknesses ?? [], input.actionPlan ?? null, input.improved ?? null],
  );
  return rows[0];
}

export async function updateWeakPoint(userId: number, id: number, input: Partial<WeakPointInput>) {
  const sets: string[] = [];
  const values: unknown[] = [id, userId];
  for (const [key, value] of Object.entries(input)) {
    const column = WEAK_FIELDS[key];
    if (!column || value === undefined) continue;
    values.push(key === 'weaknesses' && value === null ? [] : value);
    sets.push(`${column} = $${values.length}`);
  }
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  const { rows } = await pool.query(
    `UPDATE weak_points SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2 RETURNING ${WEAK_COLUMNS}`,
    values,
  );
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy mốc');
  return rows[0];
}

export async function deleteWeakPoint(userId: number, id: number) {
  const { rowCount } = await pool.query('DELETE FROM weak_points WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy mốc');
}
