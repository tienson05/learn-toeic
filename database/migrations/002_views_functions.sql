-- =====================================================================
-- 002 – Hàm & VIEW
--  * Khởi tạo không gian riêng cho tài khoản mới (trigger trên users)
--  * Bắt đầu lộ trình từ mẫu
--  * Các VIEW thay cho cột "tự tính" trong Excel
-- Logic ôn tập ngắt quãng (tính bậc / ngày đến hạn) nằm ở src/modules/reviews (TypeScript).
-- Mọi VIEW đều có user_id → app luôn lọc WHERE user_id = <người đang đăng nhập>.
-- =====================================================================

BEGIN;

-- ---------------------------------------------------------------------
-- "Hôm nay" theo múi giờ của người dùng
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION user_today(p_user_id bigint) RETURNS date
LANGUAGE sql STABLE AS $$
  SELECT (now() AT TIME ZONE coalesce(
            (SELECT timezone FROM user_settings WHERE user_id = p_user_id),
            'Asia/Ho_Chi_Minh'))::date
$$;

-- ---------------------------------------------------------------------
-- Khởi tạo không gian riêng: cài đặt mặc định, bộ từ mặc định,
-- chép bẫy / ngữ pháp / paraphrase mẫu
-- ---------------------------------------------------------------------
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

  INSERT INTO grammar_topics (user_id, title, rules, signals, example, suggested_day, sort_order)
  SELECT p_user_id, title, rules, signals, example, suggested_day, sort_order
  FROM template_grammar_topics
  ON CONFLICT DO NOTHING;

  INSERT INTO paraphrases (user_id, original, paraphrased, toeic_parts, example, source)
  SELECT p_user_id, original, paraphrased, toeic_parts, example, 'Mẫu thường gặp'
  FROM template_paraphrases;
END $$;

CREATE OR REPLACE FUNCTION users_after_insert() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  PERFORM init_user_space(NEW.id);
  RETURN NEW;
END $$;

CREATE TRIGGER users_init_space
  AFTER INSERT ON users
  FOR EACH ROW EXECUTE FUNCTION users_after_insert();

-- ---------------------------------------------------------------------
-- Bắt đầu một lộ trình từ mẫu → trả về id lộ trình mới của người dùng
--   SELECT start_plan_from_template(1, 1, '2026-12-03');
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION start_plan_from_template(p_user_id bigint, p_template_id int, p_start_date date)
RETURNS bigint
LANGUAGE plpgsql AS $$
DECLARE v_plan_id bigint;
BEGIN
  INSERT INTO study_plans (user_id, title, description, total_days, start_date)
  SELECT p_user_id, title, description, total_days, p_start_date
  FROM template_plans WHERE id = p_template_id
  RETURNING id INTO v_plan_id;

  IF v_plan_id IS NULL THEN
    RAISE EXCEPTION 'Không tìm thấy lộ trình mẫu id=%', p_template_id;
  END IF;

  INSERT INTO plan_days (user_id, plan_id, day_index, stage, listening_task, reading_task, notes)
  SELECT p_user_id, v_plan_id, day_index, stage, listening_task, reading_task, notes
  FROM template_plan_days WHERE plan_id = p_template_id;

  RETURN v_plan_id;
END $$;

-- ---------------------------------------------------------------------
-- VIEW: lộ trình – ngày học, thứ, % đúng
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_plan_days AS
SELECT d.*,
       p.title                                   AS plan_title,
       p.start_date + (d.day_index - 1)          AS study_date,
       CASE extract(isodow FROM p.start_date + (d.day_index - 1))
         WHEN 1 THEN 'T2' WHEN 2 THEN 'T3' WHEN 3 THEN 'T4' WHEN 4 THEN 'T5'
         WHEN 5 THEN 'T6' WHEN 6 THEN 'T7' WHEN 7 THEN 'CN' END AS weekday_vi,
       round(d.l_correct::numeric / nullif(d.l_total, 0), 3) AS l_ratio,
       round(d.r_correct::numeric / nullif(d.r_total, 0), 3) AS r_ratio
FROM plan_days d
JOIN study_plans p ON p.id = d.plan_id;

-- ---------------------------------------------------------------------
-- VIEW: điểm đề – tổng và mức tăng/giảm so với đề full trước đó
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_exam_scores AS
SELECT e.*,
       e.l_score + e.r_score AS total_score,
       (e.l_score + e.r_score)
         - lag(e.l_score + e.r_score) OVER (PARTITION BY e.user_id, e.is_full_test
                                            ORDER BY e.exam_date, e.id) AS delta_from_previous
FROM exams e;

-- ---------------------------------------------------------------------
-- VIEW: thống kê lỗi sai theo loại lỗi × Part
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_mistake_stats AS
SELECT user_id, error_type, toeic_part, skill, count(*) AS mistake_count
FROM mistakes
GROUP BY user_id, error_type, toeic_part, skill;

-- ---------------------------------------------------------------------
-- VIEW: bẫy + số lần đã dính
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_trap_stats AS
SELECT t.*,
       count(h.id)     AS hit_count,
       max(h.hit_date) AS last_hit_date
FROM traps t
LEFT JOIN trap_hits h ON h.trap_id = t.id
GROUP BY t.id;

-- ---------------------------------------------------------------------
-- VIEW: ngữ pháp – tỉ lệ đúng
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_grammar_topics AS
SELECT g.*, round(g.correct::numeric / nullif(g.practiced, 0), 3) AS accuracy
FROM grammar_topics g;

-- ---------------------------------------------------------------------
-- VIEW: tốc độ Reading – % đúng, giây/câu, đạt mục tiêu
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_speed_logs AS
SELECT s.*,
       round(s.correct::numeric / s.questions, 3)          AS accuracy,
       round(s.actual_minutes * 60 / s.questions, 1)       AS seconds_per_question,
       CASE WHEN s.target_minutes IS NULL OR s.actual_minutes IS NULL THEN NULL
            ELSE s.actual_minutes <= s.target_minutes END   AS met_target
FROM speed_logs s;

-- ---------------------------------------------------------------------
-- VIEW: trạng thái thẻ (mới / đang học / đã thuộc lâu) + đến hạn chưa
--   đã thuộc lâu = bậc ≥ 5 (khoảng ≥ 30 ngày với thang mặc định)
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_cards AS
SELECT c.*,
       CASE WHEN c.last_reviewed_at IS NULL THEN 'new'
            WHEN c.step >= 5               THEN 'mature'
            ELSE 'learning' END                              AS state,
       (c.last_reviewed_at IS NOT NULL
        AND c.due_date <= user_today(c.user_id))             AS is_due,
       greatest(user_today(c.user_id) - c.due_date, 0)       AS days_overdue
FROM cards c;

-- ---------------------------------------------------------------------
-- VIEW: tổng quan từ vựng – mỗi từ kèm số câu, cụm từ, quan hệ và thẻ "Anh → Việt"
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_words AS
SELECT w.*,
       (SELECT count(*) FROM word_sentences s WHERE s.word_id = w.id)                      AS sentence_count,
       (SELECT count(*) FROM word_sentences s WHERE s.word_id = w.id AND s.kind = 'own')   AS own_sentence_count,
       (SELECT count(*) FROM word_phrases   p WHERE p.word_id = w.id)                      AS phrase_count,
       (SELECT count(*) FROM word_relations r WHERE r.word_id = w.id AND r.relation = 'synonym')    AS synonym_count,
       (SELECT count(*) FROM word_relations r WHERE r.word_id = w.id AND r.relation = 'antonym')    AS antonym_count,
       c.step     AS card_step,
       c.due_date AS card_due_date,
       c.lapses   AS card_lapses,
       c.is_leech
FROM words w
LEFT JOIN cards c ON c.word_id = w.id AND c.card_kind = 'recognize';

COMMIT;
