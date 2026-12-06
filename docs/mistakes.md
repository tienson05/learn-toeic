# Sổ lỗi sai

Thay file Excel `02_So_Loi_Sai.xlsx`. Trang `/mistakes` có 3 tab:

| Tab | Thay cho sheet | Nội dung |
|---|---|---|
| **Ghi & tra lỗi** | Sổ lỗi sai | Form ghi câu sai + danh sách lọc theo Part, kỹ năng, loại lỗi, tình trạng, tìm chữ |
| **Thống kê** | Thống kê | Loại lỗi × Part, xếp hạng (3 loại nhiều nhất tô đỏ), theo kỹ năng / tình trạng / giai đoạn, chủ điểm sai nhiều |
| **3 điểm yếu** | Điểm yếu | Ghi 3 điểm yếu nhất ở từng mốc, kế hoạch khắc phục, đã cải thiện chưa |

## 1. Ghi câu sai

Cột giống Excel: Ngày, Buổi, Nguồn, Part, Câu số, Đáp án đã chọn / đúng, Loại lỗi, Chủ điểm cụ thể,
Nội dung câu, Vì sao sai, Bài học, Ghi chú. "Kỹ năng" tự tính (Part 1–4 = Listening, 5–7 = Reading).

- Bắt buộc: **Part** và **Loại lỗi**. Loại lỗi chọn từ 10 loại gợi ý (giống sheet Danh_muc) hoặc "Khác…" để tự gõ.
- Ghi nhiều câu liền: sau khi lưu, **Ngày, Buổi, Nguồn, Part được giữ lại**, con trỏ nhảy về "Câu số".
  Mở trang lần đầu trong ngày → tự điền theo câu ghi gần nhất hôm nay; nếu chưa có thì ô **Buổi** lấy số buổi hôm nay của [lộ trình](plan.md) đang học.
- Phím tắt: `N` tới form, `/` tới ô tìm, `Ctrl + Enter` lưu.
- Có từ mới trong câu → link "Thêm vào Từ vựng" (mở tab mới).

## 2. Làm lại câu sai = thẻ ôn

Cột "Làm lại lần 1 / 2" và "Tình trạng" của Excel được thay bằng **thẻ ôn ngắt quãng**:

- Câu sai có **nội dung câu** và bật "Làm lại câu này" (mặc định bật) → tự tạo 1 thẻ.
- Thẻ đến hạn **từ hôm sau ngày sai** rồi lặp lại theo thang khoảng lặp trong Cài đặt.
  Ghi câu sai của ngày cũ → thẻ đến hạn ngay.
- Thẻ câu sai **không tính vào giới hạn từ mới/ngày**: đến hạn là vào hàng ôn.
- Trong trang Ôn tập: đọc lại câu, bấm **A–D** (hoặc phím `A`–`D`) → mặt sau hiện đáp án đúng,
  lần đầu đã chọn gì, loại lỗi, vì sao sai, bài học. Chọn đúng → gợi ý "Nhớ", sai → "Quên".
  Câu không ghi đáp án đúng thì lật thẻ như thẻ thường (`Space`).
- Tắt "Làm lại" hoặc xóa nội dung → thẻ tạm dừng (giữ tiến độ); bật lại thì ôn tiếp. Xóa câu sai → xóa luôn thẻ.

Tình trạng tính từ thẻ:

| Tình trạng | Khi nào |
|---|---|
| Chưa làm lại | chưa làm lại lần nào (hoặc chưa có nội dung nên chưa có thẻ) |
| Cần ôn tiếp | lần làm lại gần nhất vẫn sai (Quên) |
| Gần nắm | đã làm lại đúng, bậc 1–2 |
| Đã nắm | bậc ≥ 3 (với thang mặc định: đã nhớ qua khoảng 7 ngày), hoặc bậc cuối nếu thang ngắn hơn |
| Không ôn | tắt "Làm lại" và chưa làm lại lần nào |

## 3. Thống kê

- Ma trận **Loại lỗi × Part** kèm Tổng, %, Hạng. Hạng tính như hàm RANK của Excel: đồng số câu thì đồng hạng,
  nên "3 loại nhiều nhất" có thể nhiều hơn 3 dòng khi bằng nhau. Bấm vào một ô → danh sách lọc đúng các câu đó.
- Theo giai đoạn lộ trình 45 buổi (dựa vào cột Buổi): GĐ1 buổi 1–7, GĐ2 8–28, GĐ3 29–42, GĐ4 43–45.
- Chủ điểm sai nhiều nhất (gộp không phân biệt hoa thường).

## 4. 3 điểm yếu nhất

Mỗi mốc: tên mốc (gợi ý sẵn các mốc của Excel: Sau đề chẩn đoán, Hết tuần Part 3 + Part 5–6, Sau mini test,
Trước giai đoạn luyện đề full, Sau Đề 4, Trước thi), ngày, 3 điểm yếu (nút "Lấy từ thống kê" điền 3 loại lỗi
nhiều nhất), kế hoạch khắc phục, "Đã cải thiện?" (Có / Một phần / Chưa – đánh giá điểm yếu của mốc trước).

## 5. Code

- `database/migrations/005_mistakes.sql` – thêm cột `session_no`, `note`, `review`.
- `src/modules/mistakes/` – schemas (loại lỗi, tình trạng, giai đoạn), repository, routes.
- `src/modules/reviews/reviews.repository.ts` – đưa thẻ câu sai vào hàng ôn.
- `public/mistakes.html`, `public/js/mistakes/mistakes.js`; thẻ câu sai trong `public/js/review/review.js`.
