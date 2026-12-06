# Điểm thi (thay sheet "Điểm đề thi" của 05_Tien_Do_On_Thi.xlsx)

Trang `/exams`.

| Excel | Trong app |
|---|---|
| Đề, Ngày, L/R câu đúng (/100), Listening/Reading (/495), Part yếu nhất, Ghi chú | Form "Ghi điểm đề" + bảng điểm (mới nhất lên đầu, bấm 1 dòng để sửa) |
| Tổng (/990), Tăng/giảm so với đề trước, Còn thiếu so với mục tiêu (tự tính) | Tự tính ở server |
| Ô "Điểm đề chẩn đoán / gần nhất / cao nhất / còn thiếu" ở sheet Tổng quan | Ô tổng kết đầu trang + biểu đồ tổng điểm |

## Ghi điểm

- Bắt buộc: **tên đề**. Ngày mặc định là hôm nay (theo múi giờ trong Cài đặt).
- Điểm quy đổi mỗi phần 5–495, bội số của 5 (tra bảng quy đổi trong sách ETS). Câu đúng 0–100.
- Loại: **đề full** hoặc **mini test** (nửa đề). Mini test không tính vào biểu đồ / chẩn đoán / cao nhất,
  tăng/giảm của mini test chỉ so với mini test trước.
- Tổng chỉ có khi đủ cả điểm L và R. Đề chưa có tổng vẫn được lưu (vd mới chấm số câu đúng).

## Tự tính

- **Tăng/giảm**: so với đề trước **cùng loại** (theo ngày) có tổng điểm.
- **Còn thiếu**: mục tiêu − tổng (không âm). Mục tiêu và ngày thi dùng chung với Lộ trình (`user_settings`).
- **Tổng kết**: đề chẩn đoán = đề full có điểm đầu tiên; đề gần nhất (kèm ±); cao nhất; tiến bộ so với đề đầu;
  còn thiếu để đạt mục tiêu (tính theo điểm cao nhất); số ngày đến kỳ thi.

## Liên kết với Lộ trình

- "Đề theo lộ trình": các buổi làm đề (cột Reading là "(cùng đề)") của lộ trình đang học.
  Tên gợi ý lấy từ nội dung buổi: Chẩn đoán, Mini test, Đề 1…7.
- Buổi được coi là **đã ghi** khi có đề cùng ngày hoặc cùng tên. Chưa ghi → nút "Ghi điểm" điền sẵn tên, ngày, loại.
- Trang chủ: dòng "Đề gần nhất" và, vào buổi làm đề, nút "📈 Ghi điểm đề" (`/exams?new=1`).

## API

| API | Mô tả |
|---|---|
| `GET /api/exams` | `{ exams, summary, planned, exam }` – bảng điểm (kèm `total`, `delta`, `gap`), tổng kết, buổi làm đề, ngày thi / mục tiêu |
| `POST /api/exams` | `{ name, examDate?, isFullTest?, lCorrect?, rCorrect?, lScore?, rScore?, weakestPart?, note? }` |
| `GET / PATCH / DELETE /api/exams/:id` | Xem / sửa (gửi `null` để xóa 1 ô) / xóa |

## Mã nguồn

- `src/modules/exams/` – schemas, repository, routes. Bảng `exams` có sẵn từ `001_init.sql`, không cần migration.
- `public/exams.html`, `public/js/exams/exams.js`.
