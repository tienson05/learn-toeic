-- =====================================================================
-- 005 – Sổ lỗi sai: thêm cột cho giống file Excel 02_So_Loi_Sai.xlsx
--   session_no : "Buổi" thứ mấy của lộ trình (1–45…) – dùng thống kê theo giai đoạn
--                khi chưa có module Lộ trình (plan_day_id vẫn giữ cho sau này)
--   note       : "Ghi chú"
--   review     : có tạo thẻ ôn ("làm lại" câu này) trong trang Ôn tập không
-- Cột "Làm lại lần 1 / 2" và "Tình trạng" của Excel được thay bằng thẻ ôn ngắt quãng.
-- =====================================================================

ALTER TABLE mistakes
  ADD COLUMN IF NOT EXISTS session_no smallint CHECK (session_no BETWEEN 1 AND 365),
  ADD COLUMN IF NOT EXISTS note       text,
  ADD COLUMN IF NOT EXISTS review     boolean NOT NULL DEFAULT true;

-- Thẻ ôn của câu sai: mỗi câu 1 thẻ kiểu 'basic' (đã có unique index cards_mistake_uq)
CREATE INDEX IF NOT EXISTS cards_mistake_idx ON cards (user_id, mistake_id) WHERE mistake_id IS NOT NULL;
