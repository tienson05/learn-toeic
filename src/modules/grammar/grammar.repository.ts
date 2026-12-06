import { pool } from '../../db/pool.js';
import { HttpError } from '../../utils/http-error.js';
import type { CreateTopicInput, PracticeInput, UpdateTopicInput } from './grammar.schemas.js';

const COLUMNS = `g.id, g.title, g.rules, g.signals, g.example, g.common_mistake AS "commonMistake",
  g.practiced, g.correct, g.mastery, g.review_date::text AS "reviewDate",
  g.suggested_day AS "suggestedDay", g.sort_order AS "sortOrder", g.category, g.template_id AS "templateId",
  t.lesson, (SELECT count(*)::int FROM template_grammar_questions q WHERE q.topic_id = g.template_id) AS "questionCount"`;

/** Bài học & câu luyện lấy từ chủ điểm mẫu (dùng chung, cập nhật được cho mọi tài khoản). */
const FROM = `grammar_topics g LEFT JOIN template_grammar_topics t ON t.id = g.template_id`;

const FIELDS: Record<string, string> = {
  title: 'title',
  rules: 'rules',
  signals: 'signals',
  example: 'example',
  commonMistake: 'common_mistake',
  suggestedDay: 'suggested_day',
  mastery: 'mastery',
  reviewDate: 'review_date',
  practiced: 'practiced',
  correct: 'correct',
  category: 'category',
};

/** Lỗi ràng buộc của Postgres → lỗi dễ hiểu. */
function mapDbError(err: unknown): never {
  const code = (err as { code?: string }).code;
  if (code === '23505') throw new HttpError(409, 'Đã có chủ điểm trùng tên');
  if (code === '23514') throw new HttpError(400, 'Số câu đúng không được lớn hơn số câu đã luyện');
  throw err;
}

/** Lộ trình đang học gần nhất: để biết buổi gợi ý của chủ điểm rơi vào ngày nào, hôm nay là buổi mấy. */
export async function activePlan(userId: number) {
  const { rows } = await pool.query(
    `SELECT id, title, start_date::text AS "startDate", total_days AS "totalDays",
            user_today($1) - start_date + 1 AS "todayIndex"
       FROM study_plans
      WHERE user_id = $1 AND status = 'active' AND start_date IS NOT NULL
      ORDER BY start_date DESC, id DESC LIMIT 1`,
    [userId],
  );
  return rows[0] ?? null;
}

/** Chủ điểm ngữ pháp (thay sheet "Chủ điểm ngữ pháp") + tổng kết theo mức nắm vững. */
export async function listTopics(userId: number) {
  const [{ rows: topics }, { rows: todayRows }, plan] = await Promise.all([
    pool.query(
      `SELECT ${COLUMNS} FROM ${FROM} WHERE g.user_id = $1
        ORDER BY g.category, g.suggested_day NULLS LAST, g.sort_order, g.id`,
      [userId],
    ),
    pool.query<{ today: string }>(`SELECT user_today($1)::text AS today`, [userId]),
    activePlan(userId),
  ]);
  const today = todayRows[0]!.today;
  const summary = {
    total: topics.length,
    byMastery: { not_started: 0, vague: 0, ok: 0, solid: 0 } as Record<string, number>,
    byCategory: { grammar: 0, reading: 0 } as Record<string, number>,
    questions: 0,
    practiced: 0,
    correct: 0,
    due: 0,
  };
  for (const t of topics) {
    summary.byMastery[t.mastery] = (summary.byMastery[t.mastery] ?? 0) + 1;
    summary.byCategory[t.category] = (summary.byCategory[t.category] ?? 0) + 1;
    summary.questions += t.questionCount;
    summary.practiced += t.practiced;
    summary.correct += t.correct;
    if (t.reviewDate && t.reviewDate <= today) summary.due++;
  }
  return { topics, summary, today, plan };
}

async function getTopic(userId: number, id: number) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM ${FROM} WHERE g.id = $1 AND g.user_id = $2`, [id, userId]);
  if (!rows[0]) throw new HttpError(404, 'Không tìm thấy chủ điểm');
  return rows[0];
}

export async function createTopic(userId: number, input: CreateTopicInput) {
  const columns = ['user_id', 'sort_order'];
  const values: unknown[] = [userId];
  const params = ['$1', `(SELECT coalesce(max(sort_order), 0) + 1 FROM grammar_topics WHERE user_id = $1)`];
  for (const [key, value] of Object.entries(input)) {
    const column = FIELDS[key];
    if (!column || value === undefined) continue;
    columns.push(column);
    values.push(value);
    params.push(`$${values.length}`);
  }
  try {
    const { rows } = await pool.query<{ id: number }>(
      `INSERT INTO grammar_topics (${columns.join(', ')}) VALUES (${params.join(', ')}) RETURNING id`,
      values,
    );
    return getTopic(userId, rows[0]!.id);
  } catch (err) {
    mapDbError(err);
  }
}

export async function updateTopic(userId: number, id: number, input: UpdateTopicInput) {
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
    const { rowCount } = await pool.query(`UPDATE grammar_topics SET ${sets.join(', ')} WHERE id = $1 AND user_id = $2`, values);
    if (!rowCount) throw new HttpError(404, 'Không tìm thấy chủ điểm');
  } catch (err) {
    mapDbError(err);
  }
  return getTopic(userId, id);
}

/** Cộng 1 lần luyện vào tổng (an toàn khi bấm 2 tab cùng lúc). Chưa học → tự chuyển "Mơ hồ". */
export async function addPractice(userId: number, id: number, input: PracticeInput) {
  const { rowCount } = await pool.query(
    `UPDATE grammar_topics
        SET practiced = practiced + $3, correct = correct + $4,
            mastery = CASE WHEN mastery = 'not_started' THEN 'vague' ELSE mastery END
      WHERE id = $1 AND user_id = $2`,
    [id, userId, input.questions, input.correct],
  );
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy chủ điểm');
  return getTopic(userId, id);
}

export async function deleteTopic(userId: number, id: number) {
  const { rowCount } = await pool.query('DELETE FROM grammar_topics WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy chủ điểm');
}

/** Câu luyện tập kiểu TOEIC của chủ điểm (từ chủ điểm mẫu). Chủ điểm tự thêm → danh sách rỗng. */
export async function listQuestions(userId: number, id: number) {
  const topic = await getTopic(userId, id);
  const { rows } = await pool.query(
    `SELECT id, toeic_part AS part, passage, question, options, answer, explanation
       FROM template_grammar_questions WHERE topic_id = $1 ORDER BY sort_order, id`,
    [topic.templateId ?? 0],
  );
  return { topic: { id: topic.id, title: topic.title, category: topic.category }, questions: rows };
}
