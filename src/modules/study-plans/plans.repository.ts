import { pool } from '../../db/pool.js';
import { withTransaction } from '../../db/tx.js';
import { HttpError } from '../../utils/http-error.js';
import type { CreatePlanInput, UpdateDayInput, UpdatePlanInput } from './plans.schemas.js';

const PLAN_COLUMNS = `p.id, p.title, p.description, p.total_days AS "totalDays", p.start_date::text AS "startDate",
  (p.start_date + p.total_days - 1)::text AS "endDate", p.status,
  (user_today(p.user_id) - p.start_date + 1) AS "todayIndex"`;

/** Tổng kết lộ trình (thay các ô "Buổi đã xong", "Tổng giờ học", "% đúng"… của sheet Tổng quan). */
const SUMMARY_COLUMNS = `
  count(d.id) FILTER (WHERE d.status = 'done')::int    AS done,
  count(d.id) FILTER (WHERE d.status = 'partial')::int AS partial,
  count(d.id) FILTER (WHERE d.status = 'moved')::int   AS moved,
  count(d.id) FILTER (WHERE d.status = 'skipped')::int AS skipped,
  count(d.id) FILTER (WHERE d.status IS NULL AND p.start_date + d.day_index - 1 < user_today(p.user_id))::int AS "unmarkedPast",
  coalesce(sum(d.minutes), 0)::int   AS minutes,
  coalesce(sum(d.new_words), 0)::int AS "newWords",
  coalesce(sum(d.l_correct) FILTER (WHERE d.l_total > 0), 0)::int AS "lCorrect",
  coalesce(sum(d.l_total)   FILTER (WHERE d.l_correct IS NOT NULL), 0)::int AS "lTotal",
  coalesce(sum(d.r_correct) FILTER (WHERE d.r_total > 0), 0)::int AS "rCorrect",
  coalesce(sum(d.r_total)   FILTER (WHERE d.r_correct IS NOT NULL), 0)::int AS "rTotal"`;

const DAY_COLUMNS = `d.id, d.day_index AS "dayIndex", (p.start_date + d.day_index - 1)::text AS date, d.stage,
  d.listening_task AS "listeningTask", d.reading_task AS "readingTask", d.notes, d.status, d.minutes,
  d.new_words AS "newWords", d.l_correct AS "lCorrect", d.l_total AS "lTotal",
  d.r_correct AS "rCorrect", d.r_total AS "rTotal", d.journal`;

/** Việc đã làm trong ngày đó ở các phần khác của app (gợi ý khi ghi nhật ký). */
const ACTIVITY_COLUMNS = `
  (SELECT count(*)::int FROM words w
    WHERE w.user_id = d.user_id AND (w.created_at AT TIME ZONE s.timezone)::date = p.start_date + d.day_index - 1) AS "wordsAdded",
  (SELECT count(*)::int FROM mistakes m
    WHERE m.user_id = d.user_id AND m.mistake_date = p.start_date + d.day_index - 1) AS "mistakesLogged",
  (SELECT count(*)::int FROM review_logs l
    WHERE l.user_id = d.user_id AND l.review_date = p.start_date + d.day_index - 1) AS reviews`;

const DAY_FIELDS: Record<string, string> = {
  status: 'status',
  minutes: 'minutes',
  newWords: 'new_words',
  lCorrect: 'l_correct',
  lTotal: 'l_total',
  rCorrect: 'r_correct',
  rTotal: 'r_total',
  journal: 'journal',
  stage: 'stage',
  listeningTask: 'listening_task',
  readingTask: 'reading_task',
  notes: 'notes',
};

const PLAN_FIELDS: Record<string, string> = {
  title: 'title',
  description: 'description',
  startDate: 'start_date',
  status: 'status',
};

export async function listTemplates() {
  const { rows } = await pool.query(
    `SELECT id, title, description, total_days AS "totalDays" FROM template_plans ORDER BY id`,
  );
  return rows;
}

export async function examInfo(userId: number) {
  const { rows } = await pool.query(
    `SELECT user_today($1)::text AS today, exam_date::text AS "examDate", target_score AS "targetScore",
            (exam_date - user_today($1)) AS "daysToExam"
       FROM user_settings WHERE user_id = $1`,
    [userId],
  );
  return rows[0];
}

export async function listPlans(userId: number) {
  const { rows } = await pool.query(
    `SELECT ${PLAN_COLUMNS}, ${SUMMARY_COLUMNS}
       FROM study_plans p LEFT JOIN plan_days d ON d.plan_id = p.id
      WHERE p.user_id = $1
      GROUP BY p.id
      ORDER BY (p.status = 'active') DESC, p.start_date DESC NULLS LAST, p.id DESC`,
    [userId],
  );
  return rows;
}

async function planRow(userId: number, planId: number) {
  const { rows } = await pool.query(
    `SELECT ${PLAN_COLUMNS}, ${SUMMARY_COLUMNS}
       FROM study_plans p LEFT JOIN plan_days d ON d.plan_id = p.id
      WHERE p.user_id = $1 AND p.id = $2
      GROUP BY p.id`,
    [userId, planId],
  );
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy lộ trình');
  return rows[0];
}

export async function getPlan(userId: number, planId: number) {
  const plan = await planRow(userId, planId);
  const [{ rows: days }, exam] = await Promise.all([
    pool.query(
      `SELECT ${DAY_COLUMNS}, ${ACTIVITY_COLUMNS}
         FROM plan_days d
         JOIN study_plans p ON p.id = d.plan_id
         JOIN user_settings s ON s.user_id = d.user_id
        WHERE d.user_id = $1 AND d.plan_id = $2
        ORDER BY d.day_index`,
      [userId, planId],
    ),
    examInfo(userId),
  ]);
  return { plan, days, exam };
}

export async function createPlan(userId: number, input: CreatePlanInput) {
  const id = await withTransaction(async (client) => {
    const { rows: todayRows } = await client.query<{ today: string }>(`SELECT user_today($1)::text AS today`, [userId]);
    const startDate = input.startDate ?? todayRows[0]!.today;
    let planId: number;
    if (input.templateId !== undefined) {
      const { rowCount } = await client.query('SELECT 1 FROM template_plans WHERE id = $1', [input.templateId]);
      if (!rowCount) throw new HttpError(400, 'Không có lộ trình mẫu này');
      const { rows } = await client.query<{ id: number }>(
        `SELECT start_plan_from_template($1, $2, $3::date) AS id`,
        [userId, input.templateId, startDate],
      );
      planId = Number(rows[0]!.id);
      if (input.title || input.description) {
        await client.query(
          `UPDATE study_plans SET title = coalesce($2, title), description = coalesce($3, description) WHERE id = $1`,
          [planId, input.title ?? null, input.description ?? null],
        );
      }
    } else {
      const { rows } = await client.query<{ id: number }>(
        `INSERT INTO study_plans (user_id, title, description, total_days, start_date)
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [userId, input.title, input.description ?? null, input.totalDays, startDate],
      );
      planId = rows[0]!.id;
      await client.query(
        `INSERT INTO plan_days (user_id, plan_id, day_index)
         SELECT $1, $2, gs FROM generate_series(1, $3::int) gs`,
        [userId, planId, input.totalDays],
      );
    }
    return planId;
  });
  return getPlan(userId, id);
}

export async function updatePlan(userId: number, planId: number, input: UpdatePlanInput) {
  const sets: string[] = [];
  const values: unknown[] = [planId, userId];
  for (const [key, value] of Object.entries(input)) {
    const column = PLAN_FIELDS[key];
    if (!column || value === undefined) continue;
    values.push(value);
    sets.push(`${column} = $${values.length}`);
  }
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  const { rowCount } = await pool.query(`UPDATE study_plans SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy lộ trình');
  return planRow(userId, planId);
}

export async function deletePlan(userId: number, planId: number) {
  const { rowCount } = await pool.query('DELETE FROM study_plans WHERE id = $1 AND user_id = $2', [planId, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy lộ trình');
}

/** Ghi nhật ký / sửa nội dung 1 buổi. */
export async function updateDay(userId: number, dayId: number, input: UpdateDayInput) {
  const sets: string[] = [];
  const values: unknown[] = [dayId, userId];
  let statusParam = 0;
  for (const [key, value] of Object.entries(input)) {
    const column = DAY_FIELDS[key];
    if (!column || value === undefined) continue;
    values.push(value);
    sets.push(`${column} = $${values.length}`);
    if (key === 'status') statusParam = values.length;
  }
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  if (statusParam) {
    // Biểu thức trong SET đọc giá trị CŨ của cột → so với trạng thái mới (tham số)
    sets.push(`completed_at = CASE WHEN $${statusParam} IN ('done', 'partial') THEN coalesce(completed_at, now()) ELSE NULL END`);
  }
  try {
    const { rowCount } = await pool.query(`UPDATE plan_days SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
    if (!rowCount) throw new HttpError(404, 'Không tìm thấy buổi học');
  } catch (err) {
    // Số câu đúng > tổng câu (khi chỉ gửi 1 trong 2 số, phần còn lại đã lưu trước đó)
    if ((err as { code?: string }).code === '23514') throw new HttpError(400, 'Số câu đúng không được lớn hơn tổng câu');
    throw err;
  }
  const { rows } = await pool.query(
    `SELECT ${DAY_COLUMNS}, ${ACTIVITY_COLUMNS}
       FROM plan_days d
       JOIN study_plans p ON p.id = d.plan_id
       JOIN user_settings s ON s.user_id = d.user_id
      WHERE d.id = $1 AND d.user_id = $2`,
    [dayId, userId],
  );
  return rows[0];
}

/**
 * "Hôm nay học gì" (trang chủ, Sổ lỗi sai): lộ trình đang chạy gần nhất + buổi hôm nay.
 *   state: none (chưa có lộ trình) | upcoming (chưa tới ngày bắt đầu) | running | finished (đã qua buổi cuối)
 */
export async function getToday(userId: number) {
  const exam = await examInfo(userId);
  const { rows: plans } = await pool.query(
    `SELECT ${PLAN_COLUMNS}, ${SUMMARY_COLUMNS}
       FROM study_plans p LEFT JOIN plan_days d ON d.plan_id = p.id
      WHERE p.user_id = $1 AND p.status = 'active' AND p.start_date IS NOT NULL
      GROUP BY p.id
      ORDER BY p.start_date DESC, p.id DESC
      LIMIT 1`,
    [userId],
  );
  const plan = plans[0];
  if (!plan) return { state: 'none' as const, plan: null, day: null, unmarked: [], exam };

  const state = plan.todayIndex < 1 ? 'upcoming' : plan.todayIndex > plan.totalDays ? 'finished' : 'running';
  const dayIndex = state === 'upcoming' ? 1 : state === 'finished' ? null : plan.todayIndex;
  const [{ rows: days }, { rows: unmarked }] = await Promise.all([
    pool.query(
      `SELECT ${DAY_COLUMNS}, ${ACTIVITY_COLUMNS}
         FROM plan_days d
         JOIN study_plans p ON p.id = d.plan_id
         JOIN user_settings s ON s.user_id = d.user_id
        WHERE d.plan_id = $1 AND d.day_index = $2`,
      [plan.id, dayIndex],
    ),
    pool.query<{ dayIndex: number }>(
      `SELECT d.day_index AS "dayIndex" FROM plan_days d JOIN study_plans p ON p.id = d.plan_id
        WHERE d.plan_id = $1 AND d.status IS NULL AND p.start_date + d.day_index - 1 < user_today(p.user_id)
        ORDER BY d.day_index`,
      [plan.id],
    ),
  ]);
  return { state, plan, day: days[0] ?? null, unmarked: unmarked.map((u) => u.dayIndex), exam };
}
