# Ngữ pháp & Reading (thay 04_Ngu_Phap_Reading.xlsx)

Trang `/grammar`, 2 tab (`#speed` giữ tab Tốc độ khi tải lại trang).

| Sheet Excel | Trong app |
|---|---|
| Chủ điểm ngữ pháp | Tab **Chủ điểm ngữ pháp** |
| Tốc độ làm bài | Tab **Tốc độ Reading** |
| Bẫy Reading, Bẫy tôi đã dính | Không làm riêng – ghi vào **Sổ lỗi sai** (loại lỗi, chủ điểm, vì sao sai) |

## Chủ điểm ngữ pháp

- Mỗi tài khoản mới có sẵn 15 chủ điểm theo lịch (buổi 4–13) kèm quy tắc, dấu hiệu nhận biết, ví dụ
  (chép từ `template_grammar_topics`). Thêm / sửa / xóa tùy ý.
- Xếp theo **Buổi** của lộ trình. Nếu có lộ trình đang học: hiện ngày của buổi đó và đánh dấu chủ điểm của **buổi hôm nay**.
- Bấm 1 chủ điểm để mở:
  - **Ghi lần luyện**: số câu + số đúng → cộng dồn vào tổng (tỉ lệ đúng tự tính). Chủ điểm "Chưa học" tự chuyển "Mơ hồ".
  - **Mức nắm vững**: Chưa học · Mơ hồ · Tạm ổn · Vững. Đổi mức → tự đặt **ngày ôn lại**
    (Mơ hồ +2 ngày, Tạm ổn +7, Vững +21); sửa ngày được.
  - **Lỗi mình hay mắc**, sửa nội dung, link "Câu sai liên quan" (tìm trong Sổ lỗi sai theo tên chủ điểm).
- Tổng kết: số chủ điểm theo mức, % đúng khi luyện, số chủ điểm **cần ôn lại** (ngày ôn ≤ hôm nay). Lọc theo mức / cần ôn / từ khóa.

## Tốc độ Reading

- **Đồng hồ bấm giờ** ngay trên trang: Bắt đầu → Dừng → tự điền "Thực tế". Đang chạy thì vẫn giữ khi tải lại trang
  (lưu ở trình duyệt). Quá thời gian mục tiêu → đồng hồ chuyển màu đỏ.
- Chọn Part 5 / 6 / 7 (có thể nhiều Part) → số câu mặc định = số câu các Part đó trong 1 đề (30 / 16 / 54).
- **Mục tiêu** tự tính theo lịch ôn: Part 5 12 phút / 30 câu (24 giây/câu), Part 6 8 phút / 16 câu, Part 7 55 phút / 54 câu.
  Nhiều Part → tính theo tỉ lệ số câu (vd Part 5+6, 46 câu → 20 phút). Sửa tay được.
- Thời gian thực tế nhập số phút (`14`, `14.5`) hoặc `mm:ss` (`13:40`).
- Tự tính: **giây/câu**, **% đúng**, **đạt thời gian?** (thực tế ≤ mục tiêu).
- Ô **Buổi** tự điền buổi hôm nay của lộ trình; nguồn, buổi, Part được giữ cho lần sau.
- Thống kê theo Part (chỉ các lần bấm riêng 1 Part): giây/câu trung bình 5 lần gần nhất so với mục tiêu, nhanh nhất,
  % đúng, số lần đạt giờ.

## API

| API | Mô tả |
|---|---|
| `GET /api/grammar-topics` | `{ topics, summary, today, plan }` |
| `POST /api/grammar-topics` | `{ title, rules?, signals?, example?, commonMistake?, suggestedDay? }` (trùng tên → 409) |
| `PATCH /api/grammar-topics/:id` | Nội dung, `mastery` (`not_started` / `vague` / `ok` / `solid`), `reviewDate`, `practiced`, `correct` |
| `POST /api/grammar-topics/:id/practice` | `{ questions, correct }` – cộng thêm 1 lần luyện |
| `DELETE /api/grammar-topics/:id` | Xóa chủ điểm |
| `GET /api/speed-logs` | `{ logs, byPart, today, planDay, sources }` |
| `POST /api/speed-logs` | `{ parts, questions, actualMinutes?, correct?, targetMinutes?, logDate?, sessionNo?, source?, note? }` |
| `PATCH / DELETE /api/speed-logs/:id` | Sửa / xóa |

## Mã nguồn

- `src/modules/grammar/`, `src/modules/reading-speed/` – schemas, repository, routes.
- `public/grammar.html`, `public/js/grammar/grammar.js`.
- `database/migrations/006_reading_speed.sql` – cột `session_no` (Buổi), thời gian lưu 2 chữ số thập phân.
