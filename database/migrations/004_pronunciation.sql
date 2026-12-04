-- 004: Phát âm (Wiktionary tự động + Cambridge qua bookmarklet)
BEGIN;

-- Nguồn của file âm thanh đang dùng
ALTER TABLE words
  ADD COLUMN IF NOT EXISTS audio_source text
    CHECK (audio_source IN ('wiktionary', 'cambridge'));

-- Mã bí mật cho bookmarklet Cambridge (chỉ lưu SHA-256, không lưu mã gốc)
ALTER TABLE users ADD COLUMN IF NOT EXISTS import_token_hash text;
CREATE UNIQUE INDEX IF NOT EXISTS users_import_token_hash_key
  ON users (import_token_hash) WHERE import_token_hash IS NOT NULL;

COMMIT;
