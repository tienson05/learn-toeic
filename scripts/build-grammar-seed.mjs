/**
 * Sinh database/seeds/system/002_grammar_lessons.sql từ nội dung trong database/seeds/system/grammar/*.mjs
 *   node scripts/build-grammar-seed.mjs
 * File SQL sinh ra:
 *   - thêm / cập nhật chủ điểm mẫu (bài học, nhóm, thứ tự; tóm tắt chỉ ghi đè khi có trong nội dung)
 *   - thay toàn bộ câu luyện của các chủ điểm đó
 *   - đồng bộ cho MỌI tài khoản đã có: nối template_id, cập nhật nhóm / thứ tự, thêm chủ điểm mới còn thiếu
 * Chạy lại nhiều lần không sao (idempotent).
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import core from '../database/seeds/system/grammar/part5-core.mjs';
import more from '../database/seeds/system/grammar/part5-more.mjs';
import reading from '../database/seeds/system/grammar/reading.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const topics = [...core, ...more, ...reading];

// ---------- Kiểm tra nội dung ----------
const errors = [];
const seen = new Set();
for (const t of topics) {
  if (!t.title) errors.push('Thiếu title');
  if (seen.has(t.title.toLowerCase())) errors.push(`Trùng chủ điểm: ${t.title}`);
  seen.add(t.title.toLowerCase());
  if (!['grammar', 'reading'].includes(t.category)) errors.push(`${t.title}: category sai`);
  if (!t.lesson?.trim()) errors.push(`${t.title}: thiếu bài học`);
  for (const [i, q] of (t.questions ?? []).entries()) {
    const where = `${t.title} – câu ${i + 1}`;
    if (!q.q?.trim()) errors.push(`${where}: thiếu câu hỏi`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => !String(o).trim())) errors.push(`${where}: cần đúng 4 đáp án`);
    if (!['A', 'B', 'C', 'D'].includes(q.answer)) errors.push(`${where}: answer phải là A–D`);
    if (new Set(q.options).size !== 4) errors.push(`${where}: đáp án bị trùng`);
    if (!q.explain?.trim()) errors.push(`${where}: thiếu giải thích`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

// ---------- Sinh SQL ----------
const lit = (v) => (v == null || v === '' ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);
const num = (v) => (v == null ? 'NULL' : String(Number(v)));
const arr = (a) => `ARRAY[${a.map(lit).join(', ')}]::text[]`;

const out = [];
out.push(`-- SINH TỰ ĐỘNG bởi scripts/build-grammar-seed.mjs – đừng sửa tay, sửa database/seeds/system/grammar/*.mjs rồi chạy lại.
-- ${topics.length} chủ điểm, ${topics.reduce((s, t) => s + (t.questions?.length ?? 0), 0)} câu luyện. Cần migration 007 trước.
BEGIN;
`);

out.push('-- 1. Chủ điểm mẫu');
out.push(`INSERT INTO template_grammar_topics (title, category, lesson, rules, signals, example, suggested_day, sort_order) VALUES`);
out.push(
  topics
    .map((t, i) => `  (${lit(t.title)}, ${lit(t.category)}, ${lit(t.lesson.trim())}, ${lit(t.rules)}, ${lit(t.signals)}, ${lit(t.example)}, ${num(t.suggestedDay)}, ${i + 1})`)
    .join(',\n'),
);
out.push(`ON CONFLICT (title) DO UPDATE SET
  category      = EXCLUDED.category,
  lesson        = EXCLUDED.lesson,
  sort_order    = EXCLUDED.sort_order,
  rules         = coalesce(EXCLUDED.rules, template_grammar_topics.rules),
  signals       = coalesce(EXCLUDED.signals, template_grammar_topics.signals),
  example       = coalesce(EXCLUDED.example, template_grammar_topics.example),
  suggested_day = coalesce(EXCLUDED.suggested_day, template_grammar_topics.suggested_day);
`);

out.push('-- 2. Câu luyện (thay toàn bộ)');
out.push(`DELETE FROM template_grammar_questions WHERE topic_id IN (SELECT id FROM template_grammar_topics WHERE title IN (${topics.map((t) => lit(t.title)).join(', ')}));`);
for (const t of topics) {
  if (!t.questions?.length) continue;
  out.push(`INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES`);
  out.push(
    t.questions
      .map((q, i) => `    (${num(q.part ?? (t.category === 'reading' ? 7 : 5))}, ${lit(q.passage)}, ${lit(q.q)}, ${arr(q.options)}, ${lit(q.answer)}, ${lit(q.explain)}, ${i + 1})`)
      .join(',\n'),
  );
  out.push(`  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = ${lit(t.title)};`);
}

out.push(`
-- 3. Đồng bộ cho các tài khoản đã có
UPDATE grammar_topics g
   SET template_id = t.id
  FROM template_grammar_topics t
 WHERE g.template_id IS NULL AND lower(g.title) = lower(t.title);

UPDATE grammar_topics g
   SET category = t.category, sort_order = t.sort_order
  FROM template_grammar_topics t
 WHERE g.template_id = t.id;

INSERT INTO grammar_topics (user_id, title, rules, signals, example, suggested_day, sort_order, category, template_id)
SELECT u.id, t.title, t.rules, t.signals, t.example, t.suggested_day, t.sort_order, t.category, t.id
  FROM users u CROSS JOIN template_grammar_topics t
 WHERE NOT EXISTS (
         SELECT 1 FROM grammar_topics g
          WHERE g.user_id = u.id AND (g.template_id = t.id OR lower(g.title) = lower(t.title)))
ON CONFLICT DO NOTHING;

COMMIT;
`);

const file = join(root, 'database/seeds/system/002_grammar_lessons.sql');
writeFileSync(file, out.join('\n'));
console.log(`Đã ghi ${file}: ${topics.length} chủ điểm (${topics.filter((t) => t.category === 'reading').length} reading), ${topics.reduce((s, t) => s + (t.questions?.length ?? 0), 0)} câu luyện.`);
