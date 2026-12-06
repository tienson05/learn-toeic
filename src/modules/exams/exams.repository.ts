import { pool } from '../../db/pool.js';
import { HttpError } from '../../utils/http-error.js';
import { examInfo } from '../study-plans/plans.repository.js';
import type { CreateExamInput, UpdateExamInput } from './exams.schemas.js';

const COLUMNS = `id, name, exam_date::text AS "examDate", is_full_test AS "isFullTest",
  l_correct AS "lCorrect", r_correct AS "rCorrect", l_score AS "lScore", r_score AS "rScore",
  (l_score + r_score) AS total, weakest_part AS "weakestPart", note`;

const FIELDS: Record<string, string> = {
  name: 'name',
  examDate: 'exam_date',
  isFullTest: 'is_full_test',
  lCorrect: 'l_correct',
  rCorrect: 'r_correct',
  lScore: 'l_score',
  rScore: 'r_score',
  weakestPart: 'weakest_part',
  note: 'note',
};

interface ExamRow {
  id: number;
  name: string;
  examDate: string;
  isFullTest: boolean;
  lCorrect: number | null;
  rCorrect: number | null;
  lScore: number | null;
  rScore: number | null;
  total: number | null;
  weakestPart: number | null;
  note: string | null;
}

/** Tên đề gợi ý từ nội dung buổi của lộ trình: "Làm Đề 3 (120 phút liền)" → "Đề 3". */
export function planExamName(task: string | null): { name: string; isFullTest: boolean } {
  const text = task ?? '';
  if (/mini\s*test/i.test(text)) return { name: 'Mini test', isFullTest: false };
  if (/chẩn đoán/i.test(text)) return { name: 'Chẩn đoán', isFullTest: true };
  const m = text.match(/Đề\s*(\d+)/i);
  if (m) return { name: `Đề ${m[1]}`, isFullTest: true };
  return { name: text.slice(0, 60) || 'Đề thi', isFullTest: true };
}

/**
 * Bảng điểm (thay sheet "Điểm đề thi"): mỗi đề kèm tổng, tăng/giảm so với đề trước (cùng loại full/mini),
 * còn thiếu so với mục tiêu; tổng kết (chẩn đoán, gần nhất, cao nhất) và các buổi làm đề trong lộ trình.
 */
export async function listExams(userId: number) {
  const [{ rows }, exam, { rows: planDays }] = await Promise.all([
    pool.query<ExamRow>(`SELECT ${COLUMNS} FROM exams WHERE user_id = $1 ORDER BY exam_date, id`, [userId]),
    examInfo(userId),
    // Buổi làm đề ("(cùng đề)" ở cột Reading) của lộ trình đang học gần nhất
    pool.query<{ planId: number; planTitle: string; dayIndex: number; date: string; task: string | null }>(
      `SELECT p.id AS "planId", p.title AS "planTitle", d.day_index AS "dayIndex",
              (p.start_date + d.day_index - 1)::text AS date, d.listening_task AS task
         FROM plan_days d JOIN study_plans p ON p.id = d.plan_id
        WHERE d.plan_id = (SELECT id FROM study_plans
                            WHERE user_id = $1 AND status = 'active' AND start_date IS NOT NULL
                            ORDER BY start_date DESC, id DESC LIMIT 1)
          AND d.reading_task ~* '^\\s*\\(cùng đề\\)\\s*$'
        ORDER BY d.day_index`,
      [userId],
    ),
  ]);

  const target: number | null = exam?.targetScore ?? null;
  const lastTotal: Record<string, number | undefined> = {};
  const exams = rows.map((e) => {
    const kind = e.isFullTest ? 'full' : 'mini';
    const prev = lastTotal[kind];
    const delta = e.total != null && prev != null ? e.total - prev : null;
    if (e.total != null) lastTotal[kind] = e.total;
    return { ...e, delta, gap: e.total != null && target ? Math.max(0, target - e.total) : null };
  });

  const scored = exams.filter((e) => e.isFullTest && e.total != null);
  const first = scored[0] ?? null;
  const latest = scored.at(-1) ?? null;
  const best = scored.reduce<(typeof scored)[number] | null>((b, e) => (!b || e.total! > b.total! ? e : b), null);
  const summary = {
    count: exams.length,
    scoredCount: scored.length,
    diagnostic: first && { id: first.id, name: first.name, examDate: first.examDate, total: first.total, lScore: first.lScore, rScore: first.rScore },
    latest: latest && { id: latest.id, name: latest.name, examDate: latest.examDate, total: latest.total, lScore: latest.lScore, rScore: latest.rScore, delta: latest.delta },
    best: best && { id: best.id, name: best.name, examDate: best.examDate, total: best.total },
    improvement: first && latest && first.id !== latest.id ? latest.total! - first.total! : null,
    gap: best && target ? Math.max(0, target - best.total!) : null,
  };

  const planned = planDays.map((d) => {
    const suggestion = planExamName(d.task);
    const logged = exams.find((e) => e.examDate === d.date || e.name.toLowerCase() === suggestion.name.toLowerCase());
    return { ...d, ...suggestion, examId: logged?.id ?? null };
  });

  return { exams, summary, planned, exam };
}

export async function getExam(userId: number, id: number) {
  const { rows } = await pool.query<ExamRow>(`SELECT ${COLUMNS} FROM exams WHERE id = $1 AND user_id = $2`, [id, userId]);
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy đề');
  return rows[0];
}

export async function createExam(userId: number, input: CreateExamInput) {
  const columns = ['user_id'];
  const values: unknown[] = [userId];
  for (const [key, value] of Object.entries(input)) {
    const column = FIELDS[key];
    if (!column || value === undefined) continue;
    columns.push(column);
    values.push(value);
  }
  if (!input.examDate) {
    // Mặc định = hôm nay theo múi giờ của người dùng (không phải current_date của server)
    columns.push('exam_date');
    values.push((await examInfo(userId))?.today);
  }
  const { rows } = await pool.query<{ id: number }>(
    `INSERT INTO exams (${columns.join(', ')}) VALUES (${values.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING id`,
    values,
  );
  return getExam(userId, rows[0]!.id);
}

export async function updateExam(userId: number, id: number, input: UpdateExamInput) {
  const sets: string[] = [];
  const values: unknown[] = [id, userId];
  for (const [key, value] of Object.entries(input)) {
    const column = FIELDS[key];
    if (!column || value === undefined) continue;
    values.push(value);
    sets.push(`${column} = $${values.length}`);
  }
  if (!sets.length) throw new HttpError(400, 'Không có gì để cập nhật');
  const { rowCount } = await pool.query(`UPDATE exams SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy đề');
  return getExam(userId, id);
}

export async function deleteExam(userId: number, id: number) {
  const { rowCount } = await pool.query('DELETE FROM exams WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy đề');
}
