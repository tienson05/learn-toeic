# learn-toeic-with-ts

Web app ôn thi TOEIC L&R: từ vựng với **ôn tập ngắt quãng** (1 ngày – 1 tuần – 1 tháng…),
sổ lỗi sai (gồm cả chỗ nghe không ra và bẫy L/R), ngữ pháp, lộ trình học, điểm đề thi.
Nhiều người có thể đăng ký, nhưng **mỗi tài khoản là một không gian riêng** – không chia sẻ dữ liệu với nhau.
Node.js + TypeScript + PostgreSQL.

> Trạng thái: mới có cấu trúc thư mục và tài liệu thiết kế, chưa có code.

## Tài liệu

- [docs/features.md](docs/features.md) – chức năng, nguyên tắc tách riêng từng tài khoản, phác thảo bảng dữ liệu, lộ trình phát triển
- [docs/spaced-repetition.md](docs/spaced-repetition.md) – thuật toán ôn tập ngắt quãng, các kiểu thẻ
- [docs/vocabulary.md](docs/vocabulary.md) – hồ sơ từ (câu tự đặt, cụm từ, trái nghĩa…), prompt ChatGPT
- [docs/mistakes.md](docs/mistakes.md) – sổ lỗi sai: ghi câu sai, thẻ "làm lại", thống kê, 3 điểm yếu
- [docs/plan.md](docs/plan.md) – lộ trình N buổi: nhật ký từng buổi, tổng kết, đếm ngược ngày thi
- [docs/exams.md](docs/exams.md) – điểm đề thi: tổng, tăng/giảm, còn thiếu so với mục tiêu, biểu đồ
- [docs/grammar-reading.md](docs/grammar-reading.md) – chủ điểm ngữ pháp (mức nắm vững, ngày ôn lại) và bấm giờ Part 5–7
- [docs/ideas.md](docs/ideas.md) – ý tưởng tính năng nâng cao, có mức ưu tiên

## Công nghệ

| Mục đích | Thư viện |
|---|---|
| Web server | express 5, helmet |
| PostgreSQL | pg; session lưu trong DB bằng express-session + connect-pg-simple (bảng `user_sessions`) |
| Mật khẩu | argon2 |
| Kiểm tra dữ liệu nhập | zod |
| Đọc trang Cambridge (phát âm) | cheerio (+ fetch có sẵn của Node) |
| Biến môi trường | dotenv |
| Dev | TypeScript 7, tsx (chạy TS + tự reload), vitest (test), prettier |

| Lệnh | Tác dụng |
|---|---|
| `npm run dev` | Chạy server, tự khởi động lại khi sửa code (`src/server.ts`) |
| `npm run build` / `npm start` | Biên dịch sang `dist/` rồi chạy bản đã biên dịch |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |
| `npm test` | Chạy test (vitest) |
| `npm run format` | Định dạng code bằng prettier |

## Đăng nhập

- Trang: `/register` (đăng ký), `/login` (đăng nhập), `/` (trang chủ – cần đăng nhập).
- Tên tài khoản: 3–32 ký tự, chữ không dấu / số / `_` / `.`, duy nhất (không phân biệt hoa thường). Mật khẩu ≥ 8 ký tự.
- Mật khẩu băm bằng argon2id; phiên đăng nhập lưu ở bảng `user_sessions`, cookie `httpOnly`, giữ 30 ngày.
- Đăng nhập / đăng ký tối đa 20 lần / 15 phút mỗi IP.

| API | Mô tả |
|---|---|
| `POST /api/auth/register` | `{ username, password }` → tạo tài khoản + đăng nhập luôn |
| `POST /api/auth/login` | `{ username, password }` |
| `POST /api/auth/logout` | Đăng xuất |
| `GET /api/auth/me` | Người đang đăng nhập (401 nếu chưa) |

## Từ vựng

Trang `/vocabulary` (danh sách, tìm kiếm, thêm nhanh – phím `N`) và `/word` (thêm đầy đủ / xem / sửa, điền nhanh bằng ChatGPT).
Mọi API dưới đây cần đăng nhập và chỉ thấy dữ liệu của chính tài khoản đó.

| API | Mô tả |
|---|---|
| `GET /api/words` | `?q=&deckId=&topic=&part=&incomplete=1&sort=newest|oldest|alpha&page=&limit=` |
| `POST /api/words` | Tạo từ, có thể kèm `sentences`, `phrases`, `relations` |
| `GET /api/words/topics` | Các chủ đề đang dùng |
| `GET / PATCH / DELETE /api/words/:id` | Chi tiết (kèm câu, cụm, quan hệ, "được nhắc đến ở") / sửa / xóa |
| `POST /api/words/:id/sentences` · `PATCH / DELETE /api/sentences/:id` | Câu ví dụ (tự đặt, trong đề, ví dụ AI) |
| `POST /api/words/:id/phrases` · `PATCH / DELETE /api/phrases/:id` | Cụm từ đi kèm |
| `POST /api/words/:id/relations` · `DELETE /api/relations/:id` | Đồng nghĩa / trái nghĩa / dễ nhầm (tự liên kết nếu từ đã có trong kho) |
| `GET / POST /api/decks` · `PATCH / DELETE /api/decks/:id` | Bộ từ (xóa bộ không xóa từ) |
| `POST /api/words/:id/pronunciation` | Lấy (lại) phát âm từ Wiktionary (tự chạy khi thêm từ) |
| `GET /api/audio/:accent/:file` | Phát file mp3 đã lưu (`storage/audio/`) |
| `GET / POST / DELETE /api/pronunciation/token` | Mã bí mật cho bookmarklet Cambridge (tạo trong Cài đặt) |
| `POST /api/pronunciation/cambridge` | Bookmarklet gửi phát âm Cambridge (header `X-Import-Token`, CORS chỉ cho Cambridge) |

Phát âm: xem [docs/vocabulary.md §5](docs/vocabulary.md#5-phát-âm-âm-thanh).

## Ôn tập ngắt quãng

Trang `/review` (thẻ lật + thẻ gõ chữ, phím `Space` / `1`–`4` / `R`), thống kê ở trang chủ, lịch ôn từng thẻ ở `/word`,
cài đặt khoảng lặp ở `/settings`. Cách tính lịch: [docs/spaced-repetition.md](docs/spaced-repetition.md).

| API | Mô tả |
|---|---|
| `GET /api/reviews/today` | Hàng ôn hôm nay (thẻ đến hạn + thẻ mới trong giới hạn); tự tạo thẻ cho từ mới |
| `GET /api/reviews/summary` | Số thẻ cần ôn / mới / đã ôn hôm nay, từ cứng đầu, lịch 7 ngày tới, số ngày đã học |
| `POST /api/reviews/:cardId` | Chấm thẻ `{ rating: again\|hard\|good\|easy, responseMs?, answerText? }` |
| `GET /api/words/:id/cards` | Các thẻ của 1 từ (bậc, ngày ôn lại, số lần ôn / quên) |
| `PATCH /api/cards/:id` | `{ suspended: true\|false }` tạm dừng / bật lại · `{ reset: true }` học lại từ đầu |
| `GET / PATCH /api/settings` | Khoảng lặp, số thẻ mới/ngày, tối đa thẻ ôn/ngày, ngưỡng "cứng đầu", kiểu thẻ, giọng, múi giờ, tự phát âm |

## Sổ lỗi sai

Trang `/mistakes` gồm 3 tab: **Ghi & tra lỗi** (form + danh sách có lọc, phím `N` / `/`), **Thống kê**, **3 điểm yếu**.
Câu sai có nội dung thành thẻ "làm lại" trong trang Ôn tập. Chi tiết: [docs/mistakes.md](docs/mistakes.md).

| API | Mô tả |
|---|---|
| `GET /api/mistakes` | `?q=&part=&skill=L|R&errorType=&status=pending|relearn|learning|mastered|off&sort=newest|oldest&page=&limit=` |
| `POST /api/mistakes` | Ghi câu sai `{ toeicPart, errorType, mistakeDate?, sessionNo?, source?, questionNo?, chosenAnswer?, correctAnswer?, topic?, content?, whyWrong?, lesson?, note?, review? }` |
| `GET / PATCH / DELETE /api/mistakes/:id` | Chi tiết (kèm tình trạng + thẻ làm lại) / sửa / xóa |
| `GET /api/mistakes/stats` | Loại lỗi × Part (xếp hạng, điểm yếu), L/R, tình trạng, giai đoạn, chủ điểm sai nhiều |
| `GET /api/mistakes/options` | Gợi ý cho form: loại lỗi, nguồn, chủ điểm, câu ghi gần nhất, buổi hôm nay của lộ trình |
| `GET / POST /api/weak-points` · `PATCH / DELETE /api/weak-points/:id` | 3 điểm yếu nhất theo mốc |

## Lộ trình

Trang `/plan` thay file Tiến độ ôn thi: bắt đầu từ lộ trình mẫu 45 ngày hoặc tự tạo, ghi nhật ký từng buổi
(✔ Xong · ◐ Một phần · ↷ Dời · ✘ Bỏ, số từ mới, L/R đúng/tổng, giờ học), tổng kết và đếm ngược ngày thi.
Trang chủ hiện buổi hôm nay. Chi tiết: [docs/plan.md](docs/plan.md).

| API | Mô tả |
|---|---|
| `GET /api/plan-templates` | Lộ trình mẫu |
| `GET / POST /api/plans` | Danh sách / tạo `{ templateId, startDate?, title? }` hoặc `{ title, totalDays, startDate? }` |
| `GET /api/plans/today` | Buổi hôm nay của lộ trình đang học, buổi chưa đánh dấu, ngày thi |
| `GET / PATCH / DELETE /api/plans/:id` | Chi tiết kèm các buổi / sửa (tên, ngày bắt đầu, trạng thái) / xóa |
| `PATCH /api/plan-days/:id` | Ghi nhật ký hoặc sửa nội dung 1 buổi |

## Điểm thi

Trang `/exams` thay sheet "Điểm đề thi": ghi số câu đúng + điểm quy đổi từng đề (full / mini test),
tổng, tăng/giảm và còn thiếu so với mục tiêu tự tính; biểu đồ tổng điểm; các buổi làm đề trong lộ trình.
Chi tiết: [docs/exams.md](docs/exams.md).

| API | Mô tả |
|---|---|
| `GET /api/exams` | Bảng điểm + tổng kết (chẩn đoán, gần nhất, cao nhất, còn thiếu) + buổi làm đề của lộ trình |
| `POST /api/exams` | `{ name, examDate?, isFullTest?, lCorrect?, rCorrect?, lScore?, rScore?, weakestPart?, note? }` |
| `GET / PATCH / DELETE /api/exams/:id` | Xem / sửa / xóa |

## Ngữ pháp & Reading

Trang `/grammar` thay file 04: tab **Chủ điểm ngữ pháp** (29 chủ điểm Part 5–7, mỗi chủ điểm có bài học chi tiết + 5–7 câu luyện kiểu TOEIC chấm ngay, số câu luyện / đúng, mức nắm vững,
ngày ôn lại) và tab **Tốc độ Reading** (đồng hồ bấm giờ, tự tính giây/câu, % đúng, đạt mục tiêu; thống kê theo Part).
Chi tiết: [docs/grammar-reading.md](docs/grammar-reading.md).

| API | Mô tả |
|---|---|
| `GET / POST /api/grammar-topics` | Danh sách + tổng kết / thêm chủ điểm |
| `PATCH / DELETE /api/grammar-topics/:id` | Sửa nội dung, mức nắm vững, ngày ôn lại / xóa |
| `GET /api/grammar-topics/:id/questions` | Câu luyện tập kiểu TOEIC của chủ điểm |
| `POST /api/grammar-topics/:id/practice` | `{ questions, correct }` – cộng 1 lần luyện |
| `GET / POST /api/speed-logs` | Nhật ký bấm giờ + thống kê theo Part / ghi 1 lần bấm giờ |
| `PATCH / DELETE /api/speed-logs/:id` | Sửa / xóa |
## Tạo database (PostgreSQL 15+)

Chạy lần lượt (thay `postgres` bằng user của bạn):

```powershell
psql -U postgres -f database/migrations/000_create_database.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/001_init.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/002_views_functions.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/003_username_auth.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/004_pronunciation.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/005_mistakes.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/006_reading_speed.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/migrations/007_grammar_lessons.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/seeds/system/001_templates.sql
psql -U postgres -d learn_toeic -v ON_ERROR_STOP=1 -f database/seeds/system/002_grammar_lessons.sql
```

| File | Nội dung |
|---|---|
| `migrations/000_create_database.sql` | Tạo database `learn_toeic` (UTF-8) |
| `migrations/001_init.sql` | 29 bảng: tài khoản, session, từ vựng (câu, cụm từ, quan hệ, tag), paraphrase, lộ trình, lỗi sai, listening, bẫy, ngữ pháp, tốc độ, đề thi, thẻ ôn, lịch sử ôn, bảng mẫu |
| `migrations/002_views_functions.sql` | Trigger khởi tạo không gian riêng khi tạo tài khoản, hàm bắt đầu lộ trình từ mẫu, các VIEW thống kê |
| `migrations/003_username_auth.sql` | Đăng nhập bằng tên tài khoản (duy nhất) thay cho email |
| `migrations/004_pronunciation.sql` | Nguồn phát âm của từ (Wiktionary / Cambridge), mã bí mật cho bookmarklet |
| `migrations/005_mistakes.sql` | Sổ lỗi sai: cột Buổi, Ghi chú, bật/tắt làm lại câu sai |
| `migrations/006_reading_speed.sql` | Tốc độ Reading: cột Buổi, thời gian lưu 2 chữ số thập phân |
| `migrations/007_grammar_lessons.sql` | Bài học & câu luyện cho chủ điểm ngữ pháp / reading (nhóm, bài học, bảng câu hỏi mẫu) |
| `seeds/system/002_grammar_lessons.sql` | 29 chủ điểm có bài học chi tiết + 161 câu luyện (tạo từ `seeds/system/grammar/*.mjs` bằng `node scripts/build-grammar-seed.mjs`) |
| `seeds/system/001_templates.sql` | Dữ liệu mẫu: 42 bẫy L/R, 15 chủ điểm ngữ pháp, 20 paraphrase, lộ trình 45 ngày |
| `queries/review_queue.sql` | Hàng ôn hôm nay (`$1` = user_id) |
| `queries/dashboard.sql` | Số liệu trang chủ (`$1` = user_id) |

## Cấu trúc thư mục

```
learn-toeic-with-ts/
├── database/                 # Mọi thứ liên quan đến PostgreSQL (file .sql)
│   ├── migrations/           # Tạo/sửa bảng, đánh số thứ tự: 001_init.sql, 002_...sql
│   ├── seeds/
│   │   ├── system/           # Dữ liệu mẫu (bẫy, ngữ pháp, lộ trình 45 ngày) – chép vào mỗi tài khoản mới
│   │   └── dev/              # Dữ liệu thử khi phát triển (tài khoản test, từ mẫu)
│   ├── queries/              # VIEW / truy vấn thống kê (thẻ cần ôn hôm nay, lỗi theo Part…)
│   └── backups/              # File pg_dump (không đưa lên git)
├── src/                      # Mã nguồn TypeScript (backend)
│   ├── config/               # Đọc biến môi trường (.env)
│   ├── db/                   # Kết nối PostgreSQL (pool), chạy migration
│   ├── middlewares/          # Kiểm tra đăng nhập, xử lý lỗi, validate dữ liệu
│   ├── utils/                # Hàm dùng chung (ngày theo múi giờ…)
│   ├── types/                # Kiểu dữ liệu dùng chung
│   └── modules/              # Mỗi chức năng 1 thư mục (routes / controller / service / repository)
│       ├── auth/             # Đăng ký (kèm chép dữ liệu mẫu), đăng nhập, session
│       ├── users/            # Hồ sơ & cài đặt (múi giờ, ngày thi, thang khoảng lặp…)
│       ├── decks/            # Bộ từ vựng để tự phân nhóm (không chia sẻ)
│       ├── vocabulary/       # Từ vựng, paraphrase
│       ├── pronunciation/    # Phát âm UK/US + IPA: Wiktionary tự động, Cambridge qua bookmarklet; lưu mp3 local
│       ├── reviews/          # Ôn tập ngắt quãng: hàng ôn hôm nay, chấm điểm, lịch sử
│       ├── mistakes/         # Sổ lỗi sai
│       ├── grammar/          # Chủ điểm ngữ pháp + mức nắm vững
│       ├── reading-speed/    # Tốc độ làm Part 5–7
│       ├── study-plans/      # Lộ trình N ngày, nhật ký từng buổi
│       ├── exams/            # Điểm đề thi thử
│       └── dashboard/        # Trang chủ, thống kê tổng hợp
├── storage/
│   └── audio/                # File mp3 phát âm đã tải (uk/, us/) – không đưa lên git
├── public/                   # Giao diện tĩnh: css, js, images
├── scripts/                  # Script tiện ích: import từ Excel, backup DB…
├── tests/
│   ├── unit/
│   └── integration/
├── docs/                     # Tài liệu thiết kế
├── .env.example              # Mẫu biến môi trường (copy thành .env)
└── .gitignore
```

Các file `.gitkeep` chỉ để giữ thư mục rỗng khi dùng git; xóa đi khi thư mục đã có file thật.
