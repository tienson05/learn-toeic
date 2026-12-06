# Lộ trình (thay file 05_Tien_Do_On_Thi.xlsx)

Trang `/plan`. Thay 3 sheet của Excel:

| Excel | Trong app |
|---|---|
| **Tổng quan** (buổi đã xong, tổng giờ, % đúng, ngày thi) | Ô tổng kết đầu trang + thanh tiến độ |
| **Lịch 45 buổi** (Ngày, Giai đoạn, Listening, Reading, Hoàn thành, Số từ mới, L/R đúng/tổng, Giờ học, Ghi chú) | Bảng các buổi, chia theo giai đoạn; bấm 1 dòng để ghi nhật ký |
| **Điểm đề thi** | Trang [Điểm thi](exams.md) |

## Bắt đầu

- Chọn **lộ trình mẫu** (TOEIC L&R – 45 ngày, chép từ `template_plan_days`) hoặc **tự tạo** N buổi trống (1–365).
- Ngày bắt đầu có thể ở quá khứ. Buổi 1 = ngày bắt đầu, buổi k = ngày bắt đầu + k − 1.
- Mỗi tài khoản có thể có nhiều lộ trình. Lộ trình **đang học** (status `active`) có ngày bắt đầu gần nhất
  được dùng cho trang chủ và Sổ lỗi sai.

## Nhật ký mỗi buổi

- Hoàn thành (giống cột Excel): ✔ Xong · ◐ Một phần · ↷ Dời · ✘ Bỏ. Bấm lại nút đang chọn để bỏ đánh dấu.
- Số từ mới, thời gian học (phút), L/R câu đúng / tổng câu, ghi chú.
  Câu đúng không được lớn hơn tổng câu (kiểm ở cả form và DB).
- Gợi ý: app đếm số từ đã thêm, lượt ôn thẻ, câu sai đã ghi trong ngày đó. Bấm để điền số từ vào "Số từ mới".
- "Sửa nội dung buổi này": đổi giai đoạn / việc Listening / Reading / ghi chú của riêng buổi đó.
- Buổi đã qua mà chưa đánh dấu sẽ được cảnh báo (trang Lộ trình và trang chủ).

## Tổng kết

- Buổi đã xong, Một phần · Dời · Bỏ, tổng giờ học, tổng từ mới (theo nhật ký).
- % đúng Listening / Reading chỉ tính các buổi ghi **đủ cả 2 số** (đúng và tổng).
- Ngày thi và điểm mục tiêu lưu ở cài đặt (`user_settings.exam_date`, `target_score`), sửa trong
  "Ngày thi, mục tiêu, sửa lộ trình…" → đếm ngược số ngày đến kỳ thi.
- Đổi ngày bắt đầu sẽ dời toàn bộ lịch. Có thể tạm dừng / hoàn thành / lưu trữ / xóa lộ trình.

## Liên kết với phần khác

- **Trang chủ**: thẻ "Hôm nay: buổi k/N" với việc cần làm, đếm ngược ngày thi, buổi chưa đánh dấu.
- **Sổ lỗi sai**: ô "Buổi" tự điền số buổi hôm nay (nếu câu trước ghi cùng ngày thì giữ Buổi của câu trước).

## API

| API | Mô tả |
|---|---|
| `GET /api/plan-templates` | Lộ trình mẫu |
| `GET /api/plans` | Danh sách lộ trình (kèm tổng kết) |
| `POST /api/plans` | `{ templateId, startDate?, title? }` hoặc `{ title, totalDays, startDate?, description? }` |
| `GET /api/plans/today` | `state: none / upcoming / running / finished`, buổi hôm nay, buổi chưa đánh dấu, ngày thi |
| `GET / PATCH / DELETE /api/plans/:id` | Chi tiết (lộ trình + các buổi + ngày thi) / sửa `{ title, description, startDate, status }` / xóa |
| `PATCH /api/plan-days/:id` | `{ status, minutes, newWords, lCorrect, lTotal, rCorrect, rTotal, journal, stage, listeningTask, readingTask, notes }` |

## Mã nguồn

- `src/modules/study-plans/` – schemas, repository, routes.
- `public/plan.html`, `public/js/plan/plan.js`, `public/js/plan/shared.js` (dùng chung với trang chủ).
- Bảng `study_plans`, `plan_days`, hàm `start_plan_from_template` có sẵn từ `001_init.sql`, `002_views_functions.sql` – không cần migration mới.
