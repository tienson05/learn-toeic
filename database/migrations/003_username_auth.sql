-- =====================================================================
-- 003 – Đăng nhập bằng TÊN TÀI KHOẢN (duy nhất) + mật khẩu, bỏ email
--   Tên tài khoản: 3–32 ký tự, chữ không dấu / số / "_" / ".", bắt đầu bằng chữ hoặc số.
--   Duy nhất không phân biệt hoa thường (Son = son).
-- =====================================================================

BEGIN;

ALTER TABLE users ADD COLUMN username text;

-- Tài khoản cũ (nếu có): lấy phần trước @ của email làm tên tài khoản
UPDATE users SET username = split_part(email, '@', 1) WHERE username IS NULL;

ALTER TABLE users
  ALTER COLUMN username SET NOT NULL,
  ADD CONSTRAINT users_username_format CHECK (username ~ '^[A-Za-z0-9][A-Za-z0-9_.]{2,31}$'),
  ADD COLUMN last_login_at timestamptz;

CREATE UNIQUE INDEX users_username_uq ON users (lower(username));

DROP INDEX users_email_uq;
ALTER TABLE users DROP COLUMN email;

COMMIT;
