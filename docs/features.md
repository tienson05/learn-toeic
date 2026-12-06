# Chức năng & mô hình dữ liệu

Nhiều người có thể đăng ký tài khoản, nhưng **mỗi tài khoản là một không gian riêng**:
chỉ thấy và sửa dữ liệu của chính mình, không chia sẻ với người khác.
Không giới hạn ở lộ trình 45 ngày.

## 1. Nguyên tắc thiết kế

1. **Mọi dữ liệu đều thuộc về đúng 1 tài khoản**
   - Mọi bảng (trừ `users` và các bảng mẫu) đều có `user_id NOT NULL`.
   - Mọi truy vấn đều lọc theo `user_id` của người đang đăng nhập. Không có API nào đọc dữ liệu của người khác.
   - Xóa tài khoản → xóa toàn bộ dữ liệu của tài khoản đó (`ON DELETE CASCADE`).
2. **Dữ liệu mẫu được sao chép vào từng tài khoản**
   - Bảng bẫy L & R, chủ điểm ngữ pháp, paraphrase mẫu, lộ trình 45 ngày nằm ở `database/seeds/system/`.
   - Khi tạo tài khoản mới, hệ thống **chép** các mẫu này thành dữ liệu của riêng người đó,
     để mỗi người tự sửa, xóa, thêm mà không ảnh hưởng ai.
   - Dữ liệu thử khi phát triển để ở `database/seeds/dev/`.
3. **Lộ trình là dữ liệu, không viết cứng**: 45 ngày chỉ là 1 lộ trình mẫu; người dùng có thể
   tạo lộ trình 30, 60, 90 ngày… hoặc học tự do không theo lộ trình.

## 2. Các module (`src/modules/`)

| Module | Chức năng | Thay cho (Excel) |
|---|---|---|
| `auth` | Đăng ký, đăng nhập, đăng xuất bằng **tên tài khoản + mật khẩu** (không cần email; mật khẩu băm argon2id, session lưu trong PostgreSQL). Đăng ký xong → chép dữ liệu mẫu vào tài khoản | – |
| `users` | Hồ sơ & cài đặt: múi giờ, ngày thi, điểm mục tiêu, thang khoảng lặp, số từ mới/ngày; xóa tài khoản | Ô "mục tiêu", "ngày thi" |
| `decks` | Bộ từ vựng để tự phân nhóm (vd: "600 Essential Words", "Từ trong đề ETS") – chỉ để sắp xếp, không chia sẻ | – |
| `vocabulary` | Hồ sơ từ: nghĩa, phiên âm, **câu tự đặt**, **cụm từ**, đồng nghĩa, **trái nghĩa**, word family, từ dễ nhầm, mẹo nhớ, ảnh, tag; điền nhanh bằng prompt ChatGPT (xem `vocabulary.md`); paraphrase | 01 – Từ mới, Paraphrase |
| `pronunciation` | Lấy phát âm UK/US + IPA từ Cambridge, lưu mp3 vào `storage/audio/`; dự phòng giọng trình duyệt (xem `vocabulary.md` mục 5) | – |
| `reviews` | Ôn tập ngắt quãng: hàng ôn hôm nay, chấm Quên/Khó/Nhớ/Dễ, lịch sử ôn (xem `spaced-repetition.md`) | Cột "Ngày ôn tiếp" |
| `mistakes` | Sổ lỗi sai: Part, loại lỗi, vì sao sai, bài học; câu sai có thể thành thẻ ôn | 02 – Sổ lỗi sai |
| ~~`listening`~~ | Đã bỏ: chỗ nghe không ra / dính bẫy ghi vào **Sổ lỗi sai** (loại lỗi, chủ điểm, vì sao sai) | 03 – Listening |
| ~~`traps`~~ | Đã bỏ: dính bẫy ghi vào **Sổ lỗi sai**. Bảng `traps`, `listening_notes` vẫn còn trong DB nhưng app không dùng | 03, 04 – Bẫy |
| `grammar` | Chủ điểm ngữ pháp + mức nắm vững | 04 – Chủ điểm |
| `reading-speed` | Bấm giờ Part 5–7: giây/câu, % đúng, đạt mục tiêu | 04 – Tốc độ |
| `study-plans` | Lộ trình N ngày (từ mẫu hoặc tự tạo), ngày bắt đầu, nhật ký từng buổi | 05 – Lịch 45 buổi |
| `exams` | Điểm các đề thi thử, biểu đồ tiến bộ | 05 – Điểm đề thi |
| `dashboard` | Trang chủ: hôm nay học gì, số thẻ cần ôn, chuỗi ngày học liên tục, thống kê lỗi | 05 – Tổng quan, các sheet Thống kê |

## 3. Phác thảo bảng dữ liệu (chưa phải SQL)

Ngoài `users`, mọi bảng dưới đây đều có `user_id` (tham chiếu `users`, `ON DELETE CASCADE`).

```
users            id, username (duy nhất, không phân biệt hoa thường), password_hash, display_name, last_login_at, created_at
user_settings    user_id, timezone, exam_date, target_score, srs_intervals (int[]), new_cards_per_day, max_reviews_per_day

decks            id, user_id, title, description
words            id, user_id, deck_id, term, part_of_speech, ipa, meaning_vi, word_family (jsonb),
                 topic, toeic_part, source, mnemonic, image_url, is_complete
                 ipa_uk, ipa_us, audio_uk_path, audio_us_path, audio_status, audio_fetched_at
word_sentences   id, user_id, word_id, kind (own|from_test|ai_example), en, vi,
                 verified, original_en, ai_explanation, created_at
word_phrases     id, user_id, word_id, kind (collocation|phrasal_verb|idiom|other), phrase, meaning_vi, example
word_relations   id, user_id, word_id, relation (synonym|antonym|confusable),
                 related_text, related_word_id (NULL nếu chưa có trong kho), note
tags / word_tags id, user_id, name  /  word_id, tag_id
paraphrases      id, user_id, original, paraphrased, toeic_part, example

cards            id, user_id, item_type (word|paraphrase|mistake|trap), item_id,
                 card_kind (recognize|cloze|type_meaning|dictation|word_form|phrase_match|synonym),
                 step, due_date (DATE), last_reviewed_at, lapses, is_leech, suspended
review_logs      id, user_id, card_id, reviewed_at, rating (again|hard|good|easy),
                 step_before, step_after, interval_days, response_ms, answer_text

mistakes         id, user_id, date, source, toeic_part, question_no, chosen, correct,
                 error_type, topic, content, why_wrong, lesson
listening_notes  id, user_id, date, source, toeic_part, question_no, heard_as, actual, cause, accent, fixed
practice_logs    id, user_id, date, kind (dictation|shadowing), source, minutes, words_total, words_correct, self_rating

traps            id, user_id, skill (L|R), toeic_part, name, description, example, how_to_avoid
trap_hits        id, user_id, trap_id, date, source, question_no, note

grammar_topics   id, user_id, title, rules, signals, example, mastery, practiced, correct, common_mistake

speed_logs       id, user_id, date, toeic_part, questions, target_min, actual_min, correct

study_plans      id, user_id, title, total_days, start_date, status
plan_days        id, user_id, plan_id, day_index, listening_task, reading_task, notes,
                 status (done|partial|moved|skipped), minutes, new_words, l_correct, l_total, r_correct, r_total, note

exams            id, user_id, name, date, l_correct, r_correct, l_score, r_score, weakest_part, note
```

Các bảng mẫu (chỉ để chép khi tạo tài khoản, người dùng không sửa trực tiếp):
`template_traps`, `template_grammar_topics`, `template_paraphrases`, `template_plans`, `template_plan_days`.

Các giá trị tự tính trong Excel (tổng điểm, % đúng, trạng thái…) **không lưu thành cột**,
mà tính khi truy vấn hoặc bằng VIEW trong `database/queries/`.

## 4. Lộ trình phát triển gợi ý

1. **v0.1**: auth, users; vocabulary (hồ sơ từ đầy đủ + copy/dán prompt ChatGPT + thêm nhanh);
   reviews (thẻ Anh → Việt và điền vào câu, phím tắt, từ cứng đầu); mistakes (kèm thẻ ôn); dashboard; nhập từ Excel.
2. **v0.2**: grammar, reading-speed, study-plans (lộ trình 45 ngày mẫu), exams;
   thẻ nghe → viết, chọn từ loại, Việt → Anh; viết câu khi ôn; phát âm; đọc có tô sáng từ; thống kê & heatmap.
3. Sau này: các ý tưởng ⭐ trong `ideas.md` (PWA offline, nhắc nhở, API key AI, FSRS…).
