-- =====================================================================
-- 000 – Tạo database (chạy 1 lần, bằng user postgres, KHÔNG nằm trong transaction)
--   psql -U postgres -f database/migrations/000_create_database.sql
-- Sau đó chạy các migration còn lại vào database learn_toeic:
--   psql -U postgres -d learn_toeic -f database/migrations/001_init.sql
--   psql -U postgres -d learn_toeic -f database/migrations/002_views_functions.sql
--   psql -U postgres -d learn_toeic -f database/seeds/system/001_templates.sql
-- =====================================================================

CREATE DATABASE learn_toeic
  WITH ENCODING 'UTF8'
       TEMPLATE template0;
