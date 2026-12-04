-- =====================================================================
-- Hàng ôn hôm nay của 1 người dùng
--   $1 = user_id
-- Thứ tự: thẻ quá hạn lâu nhất trước → rồi thẻ mới (tối đa new_cards_per_day,
-- trừ số thẻ mới đã học hôm nay). Tổng không quá max_reviews_per_day.
-- =====================================================================

WITH s AS (
  SELECT us.*, user_today(us.user_id) AS today
  FROM user_settings us
  WHERE us.user_id = $1
),
learned_new_today AS (       -- số thẻ mới đã học lần đầu trong hôm nay
  SELECT count(*) AS n
  FROM review_logs l, s
  WHERE l.user_id = $1 AND l.review_date = s.today AND l.step_before = 0
    AND NOT EXISTS (SELECT 1 FROM review_logs x
                    WHERE x.card_id = l.card_id AND x.reviewed_at < l.reviewed_at)
),
due AS (
  SELECT c.id, c.card_kind, c.word_id, c.paraphrase_id, c.mistake_id, c.trap_id,
         c.step, c.due_date, false AS is_new, 1 AS grp
  FROM cards c, s
  WHERE c.user_id = $1 AND NOT c.suspended
    AND c.last_reviewed_at IS NOT NULL
    AND c.due_date <= s.today
    AND c.card_kind = ANY (s.enabled_card_kinds || '{basic}')
  ORDER BY c.due_date, c.id
  LIMIT (SELECT max_reviews_per_day FROM s)
),
fresh AS (
  SELECT c.id, c.card_kind, c.word_id, c.paraphrase_id, c.mistake_id, c.trap_id,
         c.step, c.due_date, true AS is_new, 2 AS grp
  FROM cards c, s
  WHERE c.user_id = $1 AND NOT c.suspended
    AND c.last_reviewed_at IS NULL
    AND c.card_kind = ANY (s.enabled_card_kinds || '{basic}')
  ORDER BY c.created_at, c.id
  LIMIT greatest((SELECT new_cards_per_day FROM s) - (SELECT n FROM learned_new_today), 0)
)
SELECT * FROM (
  SELECT * FROM due
  UNION ALL
  SELECT * FROM fresh
) q
ORDER BY grp, due_date, id
LIMIT (SELECT max_reviews_per_day FROM s);
