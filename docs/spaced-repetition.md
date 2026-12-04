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
| **Quên** | Không nhớ | về bậc 0 | xuất hiện lại cuối phiên hôm nay, rồi ngày mai |
| **Khó** | Nhớ nhưng rất chật vật | giữ nguyên bậc | lặp lại khoảng hiện tại |
| **Nhớ** | Nhớ bình thường | +1 bậc | theo bảng |
| **Dễ** | Nhớ ngay | +2 bậc | theo bảng |

Công thức: `ngày_đến_hạn = ngày_ôn (theo múi giờ người dùng) + khoảng[bậc_mới]`.

## 3. Hàng ôn "hôm nay"

1. **Thẻ đến hạn**: `ngày_đến_hạn <= hôm nay`, xếp thẻ quá hạn lâu nhất lên trước.
2. **Thẻ mới**: thêm từ chưa học, tối đa *N từ mới/ngày* (mặc định 20; lộ trình TOEIC gợi ý 15–20).
3. Giới hạn *tối đa thẻ ôn/ngày* (mặc định 200) để không bị "ngập" sau nhiều ngày nghỉ.

Bỏ ôn vài ngày thì thẻ chỉ dồn lại (quá hạn), không bị mất. Ôn trễ vẫn tính bình thường.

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
Thẻ gõ chữ tự chấm: gõ đúng → gợi ý "Nhớ", sai → "Quên" (người dùng vẫn đổi được).

## 6. Từ "cứng đầu" (leech)

Thẻ bị chấm **Quên ≥ 4 lần** → gắn nhãn "từ cứng đầu" (`is_leech`), hiện gợi ý thêm mẹo nhớ / câu mới,
và có phiên ôn riêng cho nhóm này.

Như vậy cột "Làm lại lần 1 / lần 2" trong sổ lỗi sai (Excel) được thay bằng lịch ôn ngắt quãng.
