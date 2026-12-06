-- 006: Tốc độ Reading – thêm cột "Buổi" như sheet "Tốc độ làm bài" của 04_Ngu_Phap_Reading.xlsx;
--      thời gian lưu 2 chữ số thập phân (13:40 = 13,67 phút, không bị làm tròn thành 13:42).
BEGIN;

ALTER TABLE speed_logs
  ADD COLUMN IF NOT EXISTS session_no smallint CHECK (session_no BETWEEN 1 AND 365);

-- View phụ thuộc kiểu cột → xóa, đổi kiểu, tạo lại (giống 002, thêm session_no qua s.*)
DROP VIEW IF EXISTS v_speed_logs;

ALTER TABLE speed_logs
  ALTER COLUMN target_minutes TYPE numeric(6,2),
  ALTER COLUMN actual_minutes TYPE numeric(6,2);

CREATE VIEW v_speed_logs AS
SELECT s.*,
       round(s.correct::numeric / s.questions, 3)          AS accuracy,
       round(s.actual_minutes * 60 / s.questions, 1)       AS seconds_per_question,
       CASE WHEN s.target_minutes IS NULL OR s.actual_minutes IS NULL THEN NULL
            ELSE s.actual_minutes <= s.target_minutes END   AS met_target
FROM speed_logs s;

COMMIT;
