-- =====================================================================
-- Số liệu trang chủ của 1 người dùng
--   $1 = user_id
-- =====================================================================

SELECT
  user_today($1)                                                          AS today,
  us.exam_date,
  us.exam_date - user_today($1)                                           AS days_to_exam,
  us.target_score,
  -- Ôn tập
  (SELECT count(*) FROM v_cards c WHERE c.user_id = $1 AND c.is_due AND NOT c.suspended) AS cards_due,
  (SELECT count(*) FROM cards c   WHERE c.user_id = $1 AND c.last_reviewed_at IS NULL
                                    AND NOT c.suspended)                  AS cards_new,
  (SELECT count(*) FROM review_logs l WHERE l.user_id = $1
                                        AND l.review_date = user_today($1)) AS reviewed_today,
  (SELECT count(*) FROM cards c   WHERE c.user_id = $1 AND c.is_leech)    AS leech_cards,
  -- Từ vựng
  (SELECT count(*) FROM words w   WHERE w.user_id = $1)                   AS total_words,
  (SELECT count(*) FROM words w   WHERE w.user_id = $1 AND NOT w.is_complete) AS incomplete_words,
  (SELECT count(*) FROM words w   WHERE w.user_id = $1
                                    AND (w.created_at AT TIME ZONE us.timezone)::date = user_today($1)) AS words_added_today,
  -- Lỗi sai & điểm
  (SELECT count(*) FROM mistakes m WHERE m.user_id = $1)                  AS total_mistakes,
  (SELECT max(total_score) FROM v_exam_scores e WHERE e.user_id = $1 AND e.is_full_test) AS best_score,
  (SELECT total_score FROM v_exam_scores e WHERE e.user_id = $1 AND e.is_full_test
                                             AND e.total_score IS NOT NULL
   ORDER BY e.exam_date DESC, e.id DESC LIMIT 1)                          AS latest_score,
  -- Chuỗi ngày ôn liên tục (tính đến hôm nay hoặc hôm qua)
  (WITH days AS (
     SELECT DISTINCT review_date AS d FROM review_logs WHERE user_id = $1
   ), grp AS (
     SELECT d, d - (row_number() OVER (ORDER BY d))::int AS g FROM days
   )
   SELECT count(*) FROM grp
   WHERE g = (SELECT g FROM grp ORDER BY d DESC LIMIT 1)
     AND (SELECT max(d) FROM days) >= user_today($1) - 1)                 AS streak_days
FROM user_settings us
WHERE us.user_id = $1;
