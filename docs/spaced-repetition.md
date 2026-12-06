# Ôn tập ngắt quãng (Spaced Repetition)

Mục tiêu: mỗi ngày vào trang **Ôn tập**, hệ thống tự đưa ra đúng những mục đã đến hạn ôn
(từ vựng, paraphrase, câu sai…), dựa vào lần ôn trước và mức độ nhớ.

## 1. Thang khoảng lặp (bậc)

Mỗi mục ôn ("thẻ") có một **bậc**. Mỗi bậc ứng với một khoảng cách đến lần ôn sau:

| Bậc | 0 (mới) | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Ôn lại sau | trong phiên | 1 ngày | 3 ngày | 7 ngày (1 tuần) | 14 ngày | 30 ngày (1 tháng) | 90 ngày | 180 ngày |

- Thang mặc định: `[1, 3, 7, 14, 30, 90, 180]` ngày.
- **Mỗi người dùng tự sửa được** trong Cài đặt, ví dụ chỉ dùng `[1, 7, 30]` (1 ngày – 1 tuần – 1 tháng).
- Hết thang (bậc cuối) → thẻ "đã thuộc lâu dài", vẫn ôn lại theo khoảng cuối cùng.

## 2. Chấm điểm khi ôn (4 nút)

| Nút | Ý nghĩa | Bậc mới | Lần ôn sau |
|---|---|---|---|
| **Quên** | Không nhớ | về bậc 0 | xuất hiện lại cuối phiên hôm nay (hạn = hôm nay) |
| **Khó** | Nhớ nhưng rất chật vật | giữ nguyên bậc (tối thiểu bậc 1) | lặp lại khoảng hiện tại |
| **Nhớ** | Nhớ bình thường | +1 bậc | theo bảng |
| **Dễ** | Nhớ ngay | +2 bậc | theo bảng |

Công thức: `ngày_đến_hạn = ngày_ôn (theo múi giờ người dùng) + khoảng[bậc_mới]`; bậc không vượt quá số khoảng lặp.
Mỗi nút hiện sẵn khoảng sẽ nhận ("Hôm nay", "1 ngày", "1 tuần", "1 tháng"…).

"Quên" chỉ tính là **1 lần quên** (`lapses`) khi thẻ đã thuộc (bậc > 0); quên lúc đang học thẻ mới thì không tính.

Code: `src/modules/reviews/srs.ts` (hàm thuần, có unit test `tests/unit/srs.test.ts`).

## 3. Hàng ôn "hôm nay"

1. **Thẻ đến hạn**: `ngày_đến_hạn <= hôm nay`, xếp thẻ quá hạn lâu nhất lên trước.
2. **Thẻ mới**: thêm từ chưa học, tối đa *N từ mới/ngày* (mặc định 20; lộ trình TOEIC gợi ý 15–20).
3. Giới hạn *tối đa thẻ ôn/ngày* (mặc định 200) để không bị "ngập" sau nhiều ngày nghỉ.

Bỏ ôn vài ngày thì thẻ chỉ dồn lại (quá hạn), không bị mất. Ôn trễ vẫn tính bình thường.

Chi tiết đã làm:

- Thẻ được **tự tạo** khi mở trang Ôn tập (hoặc gọi `GET /api/reviews/today`) cho mọi từ đã có nghĩa,
  theo các kiểu thẻ đang bật. Thẻ "Điền vào câu" cần từ có ít nhất 1 **câu tự đặt**.
- "Thẻ mới hôm nay" = số thẻ mới/ngày − số thẻ mới đã học lần đầu hôm nay (lần đầu = log có `due_before` rỗng).
- **Mở khóa dần**: thẻ "Điền vào câu" / "Việt → Anh" của một từ chỉ xuất hiện sau khi thẻ "Anh → Việt"
  của từ đó đã được ôn từ **hôm trước** — tránh hỏi ngược một từ vừa mới gặp lần đầu.
- Thẻ **tạm dừng** (`suspended`) không vào hàng ôn; "Học lại từ đầu" đưa thẻ về thẻ mới (bậc 0).

## 4. Lưu ý kỹ thuật

- "Hôm nay" tính theo **múi giờ của người dùng** (lưu ở cài đặt, mặc định `Asia/Ho_Chi_Minh`).
  Ngày đến hạn lưu kiểu `DATE`, không phải `TIMESTAMP`, để tránh lệch ngày.
- Mỗi lần bấm nút → ghi 1 dòng **lịch sử ôn** (thẻ, ngày giờ, nút đã bấm, bậc trước/sau, thời gian trả lời).
  Dùng cho thống kê, và sau này có thể đổi sang thuật toán thông minh hơn (SM-2, FSRS) mà không mất dữ liệu.
- Phần tính toán (bậc mới, ngày đến hạn) để trong `src/modules/reviews/` dưới dạng hàm thuần, dễ viết unit test.

## 5. Không chỉ từ vựng

Thẻ là khái niệm chung, áp dụng cho nhiều loại nội dung:

| Loại thẻ | Mặt trước | Mặt sau |
|---|---|---|
| Từ vựng (Anh → Việt) | từ + phiên âm + phát âm | nghĩa, câu tự đặt, cụm từ |
| Từ vựng – điền vào câu | **câu tự đặt** của bạn, che mất từ | gõ lại từ |
| Từ vựng (Việt → Anh) | nghĩa | gõ lại từ (kiểm tra chính tả) |
| Từ vựng – nghe → viết | máy đọc từ/câu | gõ lại |
| Từ vựng – chọn từ loại | câu có chỗ trống + 4 dạng của word family | đáp án đúng |
| Paraphrase | cụm trong bài | cách nói trong đáp án |
| Câu sai | đề bài câu đã sai | đáp án đúng + bài học |
| Bẫy | ví dụ bẫy | tên bẫy + cách tránh |

Mỗi từ có thể có nhiều thẻ (mỗi kiểu một thẻ, lịch ôn riêng); người dùng bật/tắt kiểu thẻ trong Cài đặt.
Thẻ gõ chữ tự chấm: gõ đúng → gợi ý "Nhớ", đúng nhưng đã xem gợi ý → "Khó", sai → "Quên" (người dùng vẫn đổi được).

**Đã làm:** 3 kiểu đầu — `recognize` (Anh → Việt, mặc định bật), `cloze` (điền vào câu, mặc định bật),
`type_meaning` (Việt → Anh, mặc định tắt), và thẻ **Câu sai** ("làm lại" câu trong Sổ lỗi sai: chọn A–D,
không tính vào giới hạn từ mới – xem [mistakes.md](mistakes.md)). Các kiểu còn lại để sau.

Thẻ "Điền vào câu" (`src/modules/reviews/cloze.ts`):
- Lấy 1 câu tự đặt có chứa từ (đổi câu theo ngày nếu có nhiều câu), che từ bằng `_____`.
- Nhận cả dạng chia: `postpone → postponed / postpones / postponing`, `study → studied`, `plan → planned`;
  với cụm từ chỉ chia từ đầu (`puts off` nhận được; câu tách cụm như `put it off` thì không dùng làm thẻ).
  Không khớp nhầm "plan" trong "plant".
- Đáp án so sánh không phân biệt hoa thường, bỏ khoảng trắng thừa; đáp án đúng là **đúng dạng trong câu**.
- Nút "Gợi ý" hiện dần chữ cái đầu (`p_ _ _ _ _ _ _ _`).

## 6. Từ "cứng đầu" (leech)

Thẻ bị chấm **Quên ≥ ngưỡng** (mặc định 4, sửa trong Cài đặt) → gắn nhãn "từ cứng đầu" (`is_leech`),
trang Ôn tập báo ngay lúc thẻ trở thành cứng đầu và gợi ý thêm mẹo nhớ / câu mới; trang chủ đếm số từ cứng đầu.
(Phiên ôn riêng cho nhóm này: để sau.)

Như vậy cột "Làm lại lần 1 / lần 2" trong sổ lỗi sai (Excel) được thay bằng lịch ôn ngắt quãng.
