-- =====================================================================
-- 001 – Tạo bảng (PostgreSQL 15+; máy đang dùng 17)
--
-- Nguyên tắc:
--  * Mỗi tài khoản là một không gian riêng: mọi bảng dữ liệu đều có user_id NOT NULL.
--  * Khóa ngoại giữa các bảng dữ liệu dùng cặp (id, user_id) → database tự chặn việc
--    trỏ sang dữ liệu của người khác.
--  * Xóa user → xóa toàn bộ dữ liệu của user đó (ON DELETE CASCADE).
--  * Giá trị tự tính (tổng điểm, %, trạng thái…) không lưu cột, tính trong VIEW (002).
--  * Danh sách giá trị cố định dùng CHECK (dễ đổi hơn ENUM).
-- =====================================================================

BEGIN;

CREATE EXTENSION IF NOT EXISTS pg_trgm;   -- tìm kiếm gần đúng (từ, câu)

-- Tự cập nhật cột updated_at
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;

-- =====================================================================
-- 1. TÀI KHOẢN
-- =====================================================================

CREATE TABLE users (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email          text        NOT NULL CHECK (email ~ '^[^@\s]+@[^@\s]+$'),
  password_hash  text        NOT NULL,
  display_name   text,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX users_email_uq ON users (lower(email));

CREATE TABLE user_settings (
  user_id              bigint   PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  timezone             text     NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
  exam_date            date,
  target_score         smallint CHECK (target_score BETWEEN 10 AND 990),
  -- Thang khoảng lặp (ngày) cho bậc 1, 2, 3…
  srs_intervals        int[]    NOT NULL DEFAULT '{1,3,7,14,30,90,180}'
                       CHECK (cardinality(srs_intervals) >= 1 AND 0 < ALL (srs_intervals)),
  new_cards_per_day    smallint NOT NULL DEFAULT 20  CHECK (new_cards_per_day BETWEEN 0 AND 500),
  max_reviews_per_day  smallint NOT NULL DEFAULT 200 CHECK (max_reviews_per_day BETWEEN 1 AND 5000),
  leech_threshold      smallint NOT NULL DEFAULT 4   CHECK (leech_threshold >= 1),
  enabled_card_kinds   text[]   NOT NULL DEFAULT '{recognize,cloze}'
                       CHECK (enabled_card_kinds <@ ARRAY['recognize','cloze','type_meaning','dictation',
                                                          'word_form','phrase_match','synonym','basic']),
  preferred_accent     text     NOT NULL DEFAULT 'us' CHECK (preferred_accent IN ('us','uk')),
  auto_play_audio      boolean  NOT NULL DEFAULT true,
  updated_at           timestamptz NOT NULL DEFAULT now()
);

-- Bảng session cho express-session + connect-pg-simple
CREATE TABLE user_sessions (
  sid     varchar      PRIMARY KEY,
  sess    json         NOT NULL,
  expire  timestamp(6) NOT NULL
);
CREATE INDEX user_sessions_expire_idx ON user_sessions (expire);

-- =====================================================================
-- 2. TỪ VỰNG
-- =====================================================================

CREATE TABLE decks (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      bigint NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  title        text   NOT NULL CHECK (btrim(title) <> ''),
  description  text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id)
);
CREATE UNIQUE INDEX decks_title_uq ON decks (user_id, lower(title));

CREATE TABLE words (
  id               bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id          bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  deck_id          bigint,
  term             text     NOT NULL CHECK (btrim(term) <> ''),
  part_of_speech   text     CHECK (part_of_speech IN ('n','v','adj','adv','phrasal_v','phrase',
                                                      'prep','conj','pron','det','idiom','other')),
  meaning_vi       text,
  ipa_uk           text,
  ipa_us           text,
  word_family      jsonb    NOT NULL DEFAULT '{}'::jsonb,   -- {"n":"","v":"","adj":"","adv":""}
  topic            text,
  toeic_part       smallint CHECK (toeic_part BETWEEN 1 AND 7),
  source           text,
  mnemonic         text,     -- mẹo nhớ
  image_url        text,
  -- Phát âm (Cambridge, lưu local)
  audio_uk_path    text,
  audio_us_path    text,
  audio_status     text     NOT NULL DEFAULT 'pending'
                   CHECK (audio_status IN ('pending','ok','not_found','error')),
  audio_fetched_at timestamptz,
  is_complete      boolean  NOT NULL DEFAULT false,         -- false = nằm trong "Hộp từ chưa hoàn thiện"
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id),
  FOREIGN KEY (deck_id, user_id) REFERENCES decks (id, user_id) ON DELETE SET NULL (deck_id)
);
-- Không trùng từ + loại từ trong cùng một tài khoản
CREATE UNIQUE INDEX words_term_uq ON words (user_id, lower(term), coalesce(part_of_speech, ''));
CREATE INDEX words_deck_idx      ON words (deck_id);
CREATE INDEX words_created_idx   ON words (user_id, created_at DESC);
CREATE INDEX words_incomplete_idx ON words (user_id) WHERE NOT is_complete;
CREATE INDEX words_audio_pending_idx ON words (user_id) WHERE audio_status IN ('pending','error');
CREATE INDEX words_term_trgm_idx ON words USING gin (term gin_trgm_ops);

-- Câu: tự đặt / câu trong đề / ví dụ từ AI
CREATE TABLE word_sentences (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint  NOT NULL,
  word_id         bigint  NOT NULL,
  kind            text    NOT NULL DEFAULT 'own' CHECK (kind IN ('own','from_test','ai_example')),
  en              text    NOT NULL CHECK (btrim(en) <> ''),
  vi              text,
  verified        boolean NOT NULL DEFAULT false,   -- đã nhờ AI / người kiểm tra
  original_en     text,                             -- câu trước khi sửa
  ai_explanation  text,                             -- giải thích lỗi
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (word_id, user_id) REFERENCES words (id, user_id) ON DELETE CASCADE
);
CREATE INDEX word_sentences_word_idx ON word_sentences (word_id);
CREATE INDEX word_sentences_en_trgm_idx ON word_sentences USING gin (en gin_trgm_ops);

-- Cụm từ: collocation, phrasal verb, thành ngữ
CREATE TABLE word_phrases (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     bigint NOT NULL,
  word_id     bigint NOT NULL,
  kind        text   NOT NULL DEFAULT 'collocation'
              CHECK (kind IN ('collocation','phrasal_verb','idiom','other')),
  phrase      text   NOT NULL CHECK (btrim(phrase) <> ''),
  meaning_vi  text,
  example     text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id),
  FOREIGN KEY (word_id, user_id) REFERENCES words (id, user_id) ON DELETE CASCADE
);
CREATE UNIQUE INDEX word_phrases_uq ON word_phrases (word_id, lower(phrase));

-- Đồng nghĩa / trái nghĩa / dễ nhầm
CREATE TABLE word_relations (
  id               bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id          bigint NOT NULL,
  word_id          bigint NOT NULL,
  relation         text   NOT NULL CHECK (relation IN ('synonym','antonym','confusable')),
  related_text     text   NOT NULL CHECK (btrim(related_text) <> ''),
  related_word_id  bigint,          -- NULL nếu từ đó chưa có trong kho
  note             text,            -- vd: điểm khác nhau với từ dễ nhầm
  created_at       timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (word_id, user_id)         REFERENCES words (id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (related_word_id, user_id) REFERENCES words (id, user_id) ON DELETE SET NULL (related_word_id),
  CHECK (related_word_id IS NULL OR related_word_id <> word_id)
);
CREATE UNIQUE INDEX word_relations_uq ON word_relations (word_id, relation, lower(related_text));
CREATE INDEX word_relations_related_idx ON word_relations (related_word_id);

CREATE TABLE tags (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id  bigint NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  name     text   NOT NULL CHECK (btrim(name) <> ''),
  UNIQUE (id, user_id)
);
CREATE UNIQUE INDEX tags_name_uq ON tags (user_id, lower(name));

CREATE TABLE word_tags (
  user_id  bigint NOT NULL,
  word_id  bigint NOT NULL,
  tag_id   bigint NOT NULL,
  PRIMARY KEY (word_id, tag_id),
  FOREIGN KEY (word_id, user_id) REFERENCES words (id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id,  user_id) REFERENCES tags  (id, user_id) ON DELETE CASCADE
);
CREATE INDEX word_tags_tag_idx ON word_tags (tag_id);

-- Paraphrase: cụm trong bài ↔ cách nói trong đáp án
CREATE TABLE paraphrases (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      bigint     NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  original     text       NOT NULL CHECK (btrim(original) <> ''),
  paraphrased  text       NOT NULL CHECK (btrim(paraphrased) <> ''),
  toeic_parts  smallint[] NOT NULL DEFAULT '{}' CHECK (toeic_parts <@ ARRAY[1,2,3,4,5,6,7]::smallint[]),
  example      text,
  source       text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id)
);
CREATE INDEX paraphrases_user_idx ON paraphrases (user_id);

-- =====================================================================
-- 3. LỘ TRÌNH HỌC (đặt trước mistakes vì mistakes có thể gắn với 1 buổi)
-- =====================================================================

CREATE TABLE study_plans (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  title        text     NOT NULL CHECK (btrim(title) <> ''),
  description  text,
  total_days   smallint NOT NULL CHECK (total_days BETWEEN 1 AND 730),
  start_date   date,     -- NULL = chưa bắt đầu
  status       text     NOT NULL DEFAULT 'active'
               CHECK (status IN ('active','paused','completed','archived')),
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id)
);
CREATE INDEX study_plans_user_idx ON study_plans (user_id, status);

-- Mỗi buổi của lộ trình + nhật ký buổi đó (ngày = start_date + day_index - 1, tính trong view)
CREATE TABLE plan_days (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint   NOT NULL,
  plan_id         bigint   NOT NULL,
  day_index       smallint NOT NULL CHECK (day_index >= 1),
  stage           text,               -- giai đoạn
  listening_task  text,
  reading_task    text,
  notes           text,               -- ghi chú của lộ trình
  -- Nhật ký
  status          text     CHECK (status IN ('done','partial','moved','skipped')),
  minutes         smallint CHECK (minutes BETWEEN 0 AND 1440),
  new_words       smallint CHECK (new_words >= 0),
  l_correct       smallint CHECK (l_correct >= 0),
  l_total         smallint CHECK (l_total   >= 0),
  r_correct       smallint CHECK (r_correct >= 0),
  r_total         smallint CHECK (r_total   >= 0),
  journal         text,               -- ghi chú / cảm nhận của người học
  completed_at    timestamptz,
  updated_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id),
  UNIQUE (plan_id, day_index),
  FOREIGN KEY (plan_id, user_id) REFERENCES study_plans (id, user_id) ON DELETE CASCADE,
  CHECK (l_correct IS NULL OR l_total IS NULL OR l_correct <= l_total),
  CHECK (r_correct IS NULL OR r_total IS NULL OR r_correct <= r_total)
);

-- =====================================================================
-- 4. SỔ LỖI SAI
-- =====================================================================

CREATE TABLE mistakes (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  plan_day_id     bigint,               -- buổi học (nếu đang theo lộ trình)
  mistake_date    date     NOT NULL DEFAULT current_date,
  source          text,                 -- đề / sách
  toeic_part      smallint NOT NULL CHECK (toeic_part BETWEEN 1 AND 7),
  skill           char(1)  GENERATED ALWAYS AS (CASE WHEN toeic_part <= 4 THEN 'L' ELSE 'R' END) STORED,
  question_no     text,
  chosen_answer   char(1)  CHECK (chosen_answer  IN ('A','B','C','D')),
  correct_answer  char(1)  CHECK (correct_answer IN ('A','B','C','D')),
  -- Danh sách gợi ý (app): Từ vựng, Ngữ pháp, Dính bẫy, Nghe không ra, Không nhận ra paraphrase,
  -- Hiểu sai câu hỏi, Không tìm được thông tin, Hết giờ / làm vội, Bất cẩn, Đoán mò
  error_type      text     NOT NULL,
  topic           text,                 -- chủ điểm cụ thể
  content         text,                 -- nội dung câu / trích đoạn
  why_wrong       text,
  lesson          text,                 -- bài học / cách nhận biết lần sau
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id),
  FOREIGN KEY (plan_day_id, user_id) REFERENCES plan_days (id, user_id) ON DELETE SET NULL (plan_day_id)
);
CREATE INDEX mistakes_user_date_idx ON mistakes (user_id, mistake_date DESC);
CREATE INDEX mistakes_user_type_idx ON mistakes (user_id, error_type, toeic_part);

-- 3 điểm yếu nhất tại các mốc
CREATE TABLE weak_points (
  id               bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id          bigint NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  checkpoint_date  date   NOT NULL DEFAULT current_date,
  label            text,              -- vd: "Sau đề chẩn đoán"
  weaknesses       text[] NOT NULL DEFAULT '{}',
  action_plan      text,
  improved         text   CHECK (improved IN ('yes','partial','no')),
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX weak_points_user_idx ON weak_points (user_id, checkpoint_date DESC);

-- =====================================================================
-- 5. LISTENING
-- =====================================================================

CREATE TABLE listening_notes (
  id                  bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id             bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  note_date           date     NOT NULL DEFAULT current_date,
  source              text,
  toeic_part          smallint CHECK (toeic_part BETWEEN 1 AND 4),
  question_no         text,
  heard_as            text,              -- mình nghe thành
  actual              text     NOT NULL, -- thực tế là (transcript)
  -- Gợi ý: Nối âm, Nuốt âm / âm cuối, Âm gần giống / đồng âm, Giọng lạ tai, Tốc độ nhanh,
  -- Từ chưa biết, Số / ngày giờ / tên riêng, Trọng âm / ngữ điệu, Mất tập trung, Không kịp đọc trước câu hỏi
  cause               text,
  accent              text     CHECK (accent IN ('us','uk','au','ca','unknown')),  -- giọng trong đề thi
  pronunciation_note  text,
  dictated            boolean  NOT NULL DEFAULT false,
  shadow_count        smallint NOT NULL DEFAULT 0 CHECK (shadow_count >= 0),
  resolved            boolean  NOT NULL DEFAULT false,  -- giờ đã nghe rõ
  note                text,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX listening_notes_user_idx ON listening_notes (user_id, note_date DESC);

-- Nhật ký chép chính tả / shadowing
CREATE TABLE practice_logs (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id        bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  practice_date  date     NOT NULL DEFAULT current_date,
  kind           text     NOT NULL CHECK (kind IN ('dictation','shadowing','both')),
  source         text,
  toeic_part     smallint CHECK (toeic_part BETWEEN 1 AND 4),
  segment        text,               -- câu / đoạn
  minutes        smallint CHECK (minutes >= 0),
  words_total    int      CHECK (words_total >= 0),
  words_correct  int      CHECK (words_correct >= 0),
  repeat_count   smallint CHECK (repeat_count >= 0),
  self_rating    smallint CHECK (self_rating BETWEEN 1 AND 5),
  note           text,
  created_at     timestamptz NOT NULL DEFAULT now(),
  CHECK (words_correct IS NULL OR words_total IS NULL OR words_correct <= words_total)
);
CREATE INDEX practice_logs_user_idx ON practice_logs (user_id, practice_date DESC);

-- =====================================================================
-- 6. BẪY (Listening & Reading)
-- =====================================================================

CREATE TABLE traps (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       bigint     NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  skill         char(1)    NOT NULL CHECK (skill IN ('L','R')),
  toeic_parts   smallint[] NOT NULL DEFAULT '{}' CHECK (toeic_parts <@ ARRAY[1,2,3,4,5,6,7]::smallint[]),
  name          text       NOT NULL CHECK (btrim(name) <> ''),
  description   text,
  example       text,
  how_to_avoid  text,
  is_tip        boolean    NOT NULL DEFAULT false,   -- mẹo (vd: câu trả lời gián tiếp thường đúng), không phải bẫy
  sort_order    int        NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id)
);
CREATE UNIQUE INDEX traps_name_uq ON traps (user_id, skill, lower(name));

CREATE TABLE trap_hits (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint   NOT NULL,
  trap_id         bigint   NOT NULL,
  hit_date        date     NOT NULL DEFAULT current_date,
  source          text,
  toeic_part      smallint CHECK (toeic_part BETWEEN 1 AND 7),
  question_no     text,
  context         text,      -- câu hỏi / đoạn liên quan
  chosen_answer   text,      -- đáp án bẫy đã chọn
  correct_answer  text,
  why_fooled      text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (trap_id, user_id) REFERENCES traps (id, user_id) ON DELETE CASCADE
);
CREATE INDEX trap_hits_trap_idx ON trap_hits (trap_id);
CREATE INDEX trap_hits_user_idx ON trap_hits (user_id, hit_date DESC);

-- =====================================================================
-- 7. NGỮ PHÁP & TỐC ĐỘ READING
-- =====================================================================

CREATE TABLE grammar_topics (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  title           text     NOT NULL CHECK (btrim(title) <> ''),
  rules           text,
  signals         text,     -- dấu hiệu nhận biết
  example         text,
  common_mistake  text,     -- lỗi mình hay mắc
  practiced       int      NOT NULL DEFAULT 0 CHECK (practiced >= 0),
  correct         int      NOT NULL DEFAULT 0 CHECK (correct >= 0),
  mastery         text     NOT NULL DEFAULT 'not_started'
                  CHECK (mastery IN ('not_started','vague','ok','solid')),
  review_date     date,
  suggested_day   smallint, -- buổi gợi ý trong lộ trình mẫu
  sort_order      int      NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  CHECK (correct <= practiced)
);
CREATE UNIQUE INDEX grammar_topics_title_uq ON grammar_topics (user_id, lower(title));

CREATE TABLE speed_logs (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint       NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  log_date        date         NOT NULL DEFAULT current_date,
  source          text,
  toeic_parts     smallint[]   NOT NULL CHECK (cardinality(toeic_parts) >= 1
                                               AND toeic_parts <@ ARRAY[5,6,7]::smallint[]),
  questions       smallint     NOT NULL CHECK (questions > 0),
  target_minutes  numeric(5,1) CHECK (target_minutes > 0),
  actual_minutes  numeric(5,1) CHECK (actual_minutes > 0),
  correct         smallint     CHECK (correct >= 0),
  note            text,
  created_at      timestamptz  NOT NULL DEFAULT now(),
  CHECK (correct IS NULL OR correct <= questions)
);
CREATE INDEX speed_logs_user_idx ON speed_logs (user_id, log_date DESC);

-- =====================================================================
-- 8. ĐIỂM ĐỀ THI
-- =====================================================================

CREATE TABLE exams (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  name          text     NOT NULL,          -- vd: "Chẩn đoán", "ETS 2024 – Test 3"
  exam_date     date     NOT NULL DEFAULT current_date,
  is_full_test  boolean  NOT NULL DEFAULT true,   -- false = mini test (nửa đề)
  l_correct     smallint CHECK (l_correct BETWEEN 0 AND 100),
  r_correct     smallint CHECK (r_correct BETWEEN 0 AND 100),
  l_score       smallint CHECK (l_score BETWEEN 5 AND 495),
  r_score       smallint CHECK (r_score BETWEEN 5 AND 495),
  weakest_part  smallint CHECK (weakest_part BETWEEN 1 AND 7),
  note          text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX exams_user_idx ON exams (user_id, exam_date);

-- =====================================================================
-- 9. ÔN TẬP NGẮT QUÃNG
-- =====================================================================

-- Mỗi thẻ gắn với đúng 1 nội dung (từ / paraphrase / câu sai / bẫy) và 1 kiểu ôn.
CREATE TABLE cards (
  id                bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id           bigint   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  word_id           bigint,
  paraphrase_id     bigint,
  mistake_id        bigint,
  trap_id           bigint,
  card_kind         text     NOT NULL DEFAULT 'recognize'
                    CHECK (card_kind IN ('recognize','cloze','type_meaning','dictation',
                                         'word_form','phrase_match','synonym','basic')),
  step              smallint NOT NULL DEFAULT 0 CHECK (step >= 0),  -- bậc trong thang srs_intervals
  due_date          date     NOT NULL DEFAULT current_date,         -- theo ngày của người dùng
  reps              int      NOT NULL DEFAULT 0 CHECK (reps >= 0),
  lapses            int      NOT NULL DEFAULT 0 CHECK (lapses >= 0), -- số lần "Quên"
  is_leech          boolean  NOT NULL DEFAULT false,                -- từ "cứng đầu"
  suspended         boolean  NOT NULL DEFAULT false,
  last_reviewed_at  timestamptz,                                    -- NULL = thẻ mới
  created_at        timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id),
  FOREIGN KEY (word_id,       user_id) REFERENCES words       (id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (paraphrase_id, user_id) REFERENCES paraphrases (id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (mistake_id,    user_id) REFERENCES mistakes    (id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (trap_id,       user_id) REFERENCES traps       (id, user_id) ON DELETE CASCADE,
  CHECK (num_nonnulls(word_id, paraphrase_id, mistake_id, trap_id) = 1),
  -- Kiểu ôn đặc thù từ vựng chỉ dùng cho thẻ từ vựng
  CHECK (word_id IS NOT NULL OR card_kind = 'basic')
);
CREATE UNIQUE INDEX cards_word_kind_uq    ON cards (word_id, card_kind)       WHERE word_id       IS NOT NULL;
CREATE UNIQUE INDEX cards_paraphrase_uq   ON cards (paraphrase_id, card_kind) WHERE paraphrase_id IS NOT NULL;
CREATE UNIQUE INDEX cards_mistake_uq      ON cards (mistake_id, card_kind)    WHERE mistake_id    IS NOT NULL;
CREATE UNIQUE INDEX cards_trap_uq         ON cards (trap_id, card_kind)       WHERE trap_id       IS NOT NULL;
-- Hàng ôn hôm nay
CREATE INDEX cards_due_idx ON cards (user_id, due_date) WHERE NOT suspended AND last_reviewed_at IS NOT NULL;
CREATE INDEX cards_new_idx ON cards (user_id, created_at) WHERE NOT suspended AND last_reviewed_at IS NULL;
CREATE INDEX cards_leech_idx ON cards (user_id) WHERE is_leech;

CREATE TABLE review_logs (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id        bigint   NOT NULL,
  card_id        bigint   NOT NULL,
  reviewed_at    timestamptz NOT NULL DEFAULT now(),
  review_date    date     NOT NULL,           -- ngày theo múi giờ người dùng
  rating         text     NOT NULL CHECK (rating IN ('again','hard','good','easy')),
  step_before    smallint NOT NULL,
  step_after     smallint NOT NULL,
  interval_days  int      NOT NULL CHECK (interval_days >= 0),
  due_before     date,
  response_ms    int      CHECK (response_ms >= 0),
  answer_text    text,                       -- câu trả lời đã gõ (thẻ gõ chữ)
  FOREIGN KEY (card_id, user_id) REFERENCES cards (id, user_id) ON DELETE CASCADE
);
CREATE INDEX review_logs_user_date_idx ON review_logs (user_id, review_date);
CREATE INDEX review_logs_card_idx      ON review_logs (card_id, reviewed_at);

-- =====================================================================
-- 10. DỮ LIỆU MẪU (chỉ để chép vào tài khoản mới – nạp ở database/seeds/system/)
-- =====================================================================

CREATE TABLE template_traps (
  id            int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  skill         char(1)    NOT NULL CHECK (skill IN ('L','R')),
  toeic_parts   smallint[] NOT NULL DEFAULT '{}',
  name          text       NOT NULL,
  description   text,
  example       text,
  how_to_avoid  text,
  is_tip        boolean    NOT NULL DEFAULT false,
  sort_order    int        NOT NULL DEFAULT 0,
  UNIQUE (skill, name)
);

CREATE TABLE template_grammar_topics (
  id             int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title          text NOT NULL UNIQUE,
  rules          text,
  signals        text,
  example        text,
  suggested_day  smallint,
  sort_order     int  NOT NULL DEFAULT 0
);

CREATE TABLE template_paraphrases (
  id           int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  original     text       NOT NULL,
  paraphrased  text       NOT NULL,
  toeic_parts  smallint[] NOT NULL DEFAULT '{}',
  example      text,
  UNIQUE (original, paraphrased)
);

CREATE TABLE template_plans (
  id           int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title        text     NOT NULL UNIQUE,
  description  text,
  total_days   smallint NOT NULL CHECK (total_days >= 1)
);

CREATE TABLE template_plan_days (
  id              int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plan_id         int      NOT NULL REFERENCES template_plans (id) ON DELETE CASCADE,
  day_index       smallint NOT NULL CHECK (day_index >= 1),
  stage           text,
  listening_task  text,
  reading_task    text,
  notes           text,
  UNIQUE (plan_id, day_index)
);

-- =====================================================================
-- Trigger updated_at
-- =====================================================================
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['users','user_settings','decks','words','word_sentences','word_phrases',
                           'paraphrases','study_plans','plan_days','mistakes','weak_points',
                           'listening_notes','traps','grammar_topics','exams']
  LOOP
    EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION set_updated_at()',
                   t || '_set_updated_at', t);
  END LOOP;
END $$;

COMMIT;
