-- 007: Ngữ pháp & Reading đầy đủ hơn
--   * Bài học chi tiết (lesson) + nhóm (grammar = Part 5–6, reading = Part 6–7) cho chủ điểm mẫu
--   * Câu luyện tập kiểu TOEIC cho từng chủ điểm mẫu (dùng chung, chỉ đọc)
--   * Chủ điểm của người dùng nối với chủ điểm mẫu (template_id) để lấy bài học & câu luyện
-- Nội dung nạp bằng database/seeds/system/002_grammar_lessons.sql (sinh từ scripts/build-grammar-seed.mjs).
BEGIN;

ALTER TABLE template_grammar_topics
  ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'grammar' CHECK (category IN ('grammar', 'reading')),
  ADD COLUMN IF NOT EXISTS lesson   text;

ALTER TABLE grammar_topics
  ADD COLUMN IF NOT EXISTS category    text NOT NULL DEFAULT 'grammar' CHECK (category IN ('grammar', 'reading')),
  ADD COLUMN IF NOT EXISTS template_id int REFERENCES template_grammar_topics (id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS grammar_topics_template_idx ON grammar_topics (template_id);

CREATE TABLE IF NOT EXISTS template_grammar_questions (
  id           int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  topic_id     int      NOT NULL REFERENCES template_grammar_topics (id) ON DELETE CASCADE,
  toeic_part   smallint NOT NULL DEFAULT 5 CHECK (toeic_part BETWEEN 5 AND 7),
  passage      text,                 -- đoạn văn (Part 6–7)
  question     text     NOT NULL,
  options      text[]   NOT NULL CHECK (cardinality(options) = 4),
  answer       char(1)  NOT NULL CHECK (answer IN ('A', 'B', 'C', 'D')),
  explanation  text,
  sort_order   int      NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS template_grammar_questions_topic_idx ON template_grammar_questions (topic_id, sort_order);

-- Nối chủ điểm đã chép trước đây với mẫu (theo tên)
UPDATE grammar_topics g
   SET template_id = t.id
  FROM template_grammar_topics t
 WHERE g.template_id IS NULL AND lower(g.title) = lower(t.title);

-- Tài khoản mới: chép cả nhóm + liên kết mẫu
CREATE OR REPLACE FUNCTION init_user_space(p_user_id bigint) RETURNS void
LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO user_settings (user_id) VALUES (p_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO decks (user_id, title, description)
  VALUES (p_user_id, 'Từ vựng của tôi', 'Bộ từ mặc định')
  ON CONFLICT DO NOTHING;

  INSERT INTO traps (user_id, skill, toeic_parts, name, description, example, how_to_avoid, is_tip, sort_order)
  SELECT p_user_id, skill, toeic_parts, name, description, example, how_to_avoid, is_tip, sort_order
  FROM template_traps
  ON CONFLICT DO NOTHING;

  INSERT INTO grammar_topics (user_id, title, rules, signals, example, suggested_day, sort_order, category, template_id)
  SELECT p_user_id, title, rules, signals, example, suggested_day, sort_order, category, id
  FROM template_grammar_topics
  ON CONFLICT DO NOTHING;

  INSERT INTO paraphrases (user_id, original, paraphrased, toeic_parts, example, source)
  SELECT p_user_id, original, paraphrased, toeic_parts, example, 'Mẫu thường gặp'
  FROM template_paraphrases;
END $$;

COMMIT;
