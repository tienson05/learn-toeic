import { pool } from '../../db/pool.js';
import { HttpError } from '../../utils/http-error.js';
import { activePlan } from '../grammar/grammar.repository.js';
import { TARGET_MIN_PER_Q, targetMinutes, type CreateSpeedInput, type UpdateSpeedInput } from './speed.schemas.js';

/** % đúng, giây/câu, đạt thời gian (giống các cột "tự tính" của sheet Tốc độ làm bài). */
const COLUMNS = `id, log_date::text AS "logDate", session_no AS "sessionNo", source,
  toeic_parts::int[] AS parts, questions, target_minutes::float AS "targetMinutes",
  actual_minutes::float AS "actualMinutes", correct, note,
  round(correct * 100.0 / questions)::int AS accuracy,
  round(actual_minutes * 60 / questions)::int AS "secPerQ",
  CASE WHEN target_minutes IS NULL OR actual_minutes IS NULL THEN NULL ELSE actual_minutes <= target_minutes END AS met`;

const FIELDS: Record<string, string> = {
  logDate: 'log_date',
  sessionNo: 'session_no',
  source: 'source',
  parts: 'toeic_parts',
  questions: 'questions',
  targetMinutes: 'target_minutes',
  actualMinutes: 'actual_minutes',
  correct: 'correct',
  note: 'note',
};

function mapDbError(err: unknown): never {
  if ((err as { code?: string }).code === '23514') throw new HttpError(400, 'Số câu đúng không được lớn hơn số câu');
  throw err;
}

/** Nhật ký bấm giờ + thống kê theo Part (chỉ tính các lần bấm riêng 1 Part) + gợi ý cho form. */
export async function listLogs(userId: number) {
  const [{ rows: logs }, { rows: todayRows }, plan, { rows: sources }] = await Promise.all([
    pool.query(`SELECT ${COLUMNS} FROM speed_logs WHERE user_id = $1 ORDER BY log_date DESC, id DESC`, [userId]),
    pool.query<{ today: string }>(`SELECT user_today($1)::text AS today`, [userId]),
    activePlan(userId),
    pool.query<{ s: string }>(
      `SELECT source AS s FROM speed_logs WHERE user_id = $1 AND nullif(trim(source), '') IS NOT NULL
        GROUP BY source ORDER BY max(created_at) DESC LIMIT 20`,
      [userId],
    ),
  ]);

  const byPart = [5, 6, 7].map((part) => {
    const own = logs.filter((l) => l.parts.length === 1 && l.parts[0] === part);
    const timed = own.filter((l) => l.actualMinutes != null);
    const scored = own.filter((l) => l.correct != null);
    const recent = timed.slice(0, 5); // 5 lần gần nhất
    const sum = (arr: typeof own, f: (l: (typeof own)[number]) => number) => arr.reduce((s, l) => s + f(l), 0);
    return {
      part,
      count: own.length,
      targetSecPerQ: Math.round(TARGET_MIN_PER_Q[part]! * 60),
      // Giây/câu trung bình 5 lần gần nhất (tính theo tổng thời gian / tổng câu)
      recentSecPerQ: recent.length ? Math.round((sum(recent, (l) => l.actualMinutes) * 60) / sum(recent, (l) => l.questions)) : null,
      bestSecPerQ: timed.length ? Math.min(...timed.map((l) => l.secPerQ)) : null,
      accuracy: scored.length ? Math.round((sum(scored, (l) => l.correct) * 100) / sum(scored, (l) => l.questions)) : null,
      metCount: own.filter((l) => l.met === true).length,
      timedCount: own.filter((l) => l.met != null).length,
      last: own[0] ?? null,
    };
  });

  const today = todayRows[0]!.today;
  const planDay = plan && plan.todayIndex >= 1 && plan.todayIndex <= plan.totalDays ? plan.todayIndex : null;
  return { logs, byPart, today, planDay, sources: sources.map((s) => s.s) };
}

async function getLog(userId: number, id: number) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM speed_logs WHERE id = $1 AND user_id = $2`, [id, userId]);
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy lần bấm giờ');
  return rows[0];
}

export async function createLog(userId: number, input: CreateSpeedInput) {
  const data: Record<string, unknown> = { ...input };
  // Không nhập mục tiêu → tự tính theo Part + số câu
  if (data.targetMinutes == null) data.targetMinutes = targetMinutes(input.parts, input.questions);
  const columns = ['user_id', 'log_date'];
  const values: unknown[] = [userId];
  const params = ['$1', 'user_today($1)'];
  for (const [key, value] of Object.entries(data)) {
    const column = FIELDS[key];
    if (!column || value === undefined) continue;
    if (key === 'logDate') {
      values.push(value);
      params[1] = `$${values.length}`;
      continue;
    }
    columns.push(column);
    values.push(value);
    params.push(`$${values.length}`);
  }
  try {
    const { rows } = await pool.query<{ id: number }>(
      `INSERT INTO speed_logs (${columns.join(', ')}) VALUES (${params.join(', ')}) RETURNING id`,
      values,
    );
    return getLog(userId, rows[0]!.id);
  } catch (err) {
    mapDbError(err);
  }
}

export async function updateLog(userId: number, id: number, input: UpdateSpeedInput) {
  const sets: string[] = [];
  const values: unknown[] = [id, userId];
  for (const [key, value] of Object.entries(input)) {
    const column = FIELDS[key];
    if (!column || value === undefined) continue;
    values.push(value);
    sets.push(`${column} = $${values.length}`);
  }
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  try {
    const { rowCount } = await pool.query(`UPDATE speed_logs SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
    if (!rowCount) throw new HttpError(404, 'Không tìm thấy lần bấm giờ');
  } catch (err) {
    mapDbError(err);
  }
  return getLog(userId, id);
}

export async function deleteLog(userId: number, id: number) {
  const { rowCount } = await pool.query('DELETE FROM speed_logs WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy lần bấm giờ');
}
