# Ý tưởng tính năng nâng cao

Ba nguyên lý giúp nhớ lâu mà các tính năng dưới đây dựa vào:
- **Chủ động nhớ lại** (active recall): tự nhớ ra thay vì đọc lại.
- **Lặp lại ngắt quãng** (spaced repetition): ôn đúng lúc sắp quên.
- **Đa dạng cách gặp từ**: đọc, nghe, viết, dùng trong câu, gặp trong đề.

Mức ưu tiên: ⭐⭐⭐ nên có sớm · ⭐⭐ giai đoạn 2 · ⭐ sau này.

## 1. Ôn từ vựng nhiều kiểu (cùng 1 từ, nhiều loại thẻ)

| Kiểu thẻ | Cách hoạt động | Ưu tiên |
|---|---|---|
| Anh → Việt | thấy từ + nghe phát âm → nhớ nghĩa | ⭐⭐⭐ |
| **Điền vào câu (cloze)** | lấy **câu tự đặt** của bạn, che từ đó đi → gõ lại | ⭐⭐⭐ |
| Việt → Anh (gõ) | thấy nghĩa → gõ đúng chính tả | ⭐⭐ |
| **Nghe → viết** | phát âm Cambridge (UK / US) hoặc giọng trình duyệt cho câu → gõ lại | ⭐⭐ |
| **Chọn từ loại** kiểu Part 5 | câu có chỗ trống + 4 đáp án lấy từ word family (final / finally / finalize / finality) | ⭐⭐ |
| Ghép cụm từ | ghép từ với collocation đúng (*place / make / take* + *an order*) | ⭐ |
| Đồng nghĩa / trái nghĩa | chọn từ đồng nghĩa (luyện paraphrase) hoặc trái nghĩa | ⭐ |

Mỗi kiểu là một thẻ riêng với lịch ôn riêng, người dùng bật/tắt kiểu nào muốn học.
Mọi kiểu đều **tự sinh từ dữ liệu bạn đã nhập**, không cần AI.

## 2. Viết câu khi ôn ⭐⭐⭐

- Khi ôn một từ đã nhớ (bậc ≥ 2), app thỉnh thoảng yêu cầu **viết 1 câu mới khác câu cũ**.
- Câu mới lưu vào hồ sơ từ; nút "Nhờ AI sửa" (copy prompt) như ở `vocabulary.md`.
- Xem lại lịch sử câu của một từ → thấy mình tiến bộ, và thấy lỗi ngữ pháp hay lặp lại.

## 3. Phát âm & nghe ⭐⭐

- Đọc từ / câu bằng **Web Speech API** của trình duyệt (miễn phí, giọng en-US, en-GB) cho câu và cụm từ; từ đơn dùng file Cambridge.
- Chế độ shadowing: nghe câu → bấm ghi âm → nghe lại giọng mình cạnh giọng mẫu.
- Nhận diện giọng nói (trình duyệt Chrome): đọc to từ → app kiểm tra có nhận ra đúng không.
- Chép chính tả ngay trong app: nghe câu → gõ → app tô đỏ chỗ sai (so sánh từng từ).

## 4. Xử lý từ "cứng đầu" ⭐⭐⭐

- Thẻ bị **Quên ≥ 4 lần** → tự gắn nhãn "từ cứng đầu".
- App gợi ý: thêm mẹo nhớ, thêm ảnh, đặt thêm câu, so sánh với từ dễ nhầm.
- Có phiên ôn riêng chỉ cho từ cứng đầu.

## 5. Từ dễ nhầm & paraphrase ⭐⭐

- Liên kết 2 từ dễ nhầm (*affect / effect*) → luôn ôn **theo cặp**, hiện cạnh nhau khi xem.
- Kho paraphrase riêng (cụm trong bài ↔ cách nói trong đáp án) có thẻ ôn riêng.

## 6. Đọc có tô sáng từ đã học ⭐⭐

- Dán một đoạn văn (email Part 7, transcript Part 3/4) → app **tô sáng** từ đã có trong kho
  (màu theo mức thuộc), bấm vào từ để xem hồ sơ; bôi đen từ lạ → thêm vào kho kèm câu gốc.
- Gặp lại từ trong ngữ cảnh thật giúp nhớ sâu hơn nhiều so với chỉ lật thẻ.

## 7. Phiên ôn thuận tiện ⭐⭐⭐

- Phím tắt: `Space` lật thẻ, `1 2 3 4` = Quên / Khó / Nhớ / Dễ, `N` thêm từ nhanh.
- Phiên có hẹn giờ (vd 15 phút như lộ trình) – hết giờ thì dừng, phần còn lại để mai.
- Thanh tiến độ "còn X thẻ", hoàn tác lần chấm vừa rồi (`Z`).
- Ôn theo bộ / theo tag / chỉ thẻ quá hạn.

## 8. Thống kê & động lực ⭐⭐

- **Lịch nhiệt** (heatmap) số thẻ ôn mỗi ngày + **chuỗi ngày học liên tục** (streak).
- **Dự báo** số thẻ đến hạn 7 / 30 ngày tới → tránh bị dồn.
- Tỉ lệ nhớ đúng theo bậc, top từ hay quên, thời gian trả lời trung bình.
- Đếm ngược ngày thi + ước tính "đến ngày thi sẽ thuộc khoảng bao nhiêu từ".
- Mục tiêu hằng ngày (số từ mới, số phút học) và nhắc nhở.

## 9. Lỗi sai cũng ôn ngắt quãng ⭐⭐⭐

- Mỗi câu sai thành một thẻ: mặt trước là đề, mặt sau là đáp án + bài học của chính bạn.
- **"Đề lỗi sai"**: tự tạo bài làm lại 20 câu sai đến hạn, bấm giờ như thi thật.
- Thống kê loại lỗi theo tuần → thấy điểm yếu có giảm không.

## 10. Lộ trình thông minh ⭐

- Bị trễ lịch vài buổi → app gợi ý dời lịch hoặc gộp nội dung.
- Điểm yếu nhiều nhất (từ sổ lỗi sai) → gợi ý buổi ôn bổ sung cho Part đó.

## 11. Nhắc nhở ⭐

- Email hoặc thông báo trình duyệt (web push) mỗi tối: "Hôm nay có 35 thẻ cần ôn".

## 12. Tiện ích dữ liệu

| Tính năng | Ưu tiên |
|---|---|
| Nhập từ file Excel hiện tại (`01_Tu_Vung.xlsx`, `02_So_Loi_Sai.xlsx`…) | ⭐⭐⭐ |
| Tìm kiếm toàn văn trong từ, câu, lỗi sai (PostgreSQL full-text / `pg_trgm`) | ⭐⭐ |
| Xuất CSV / Excel / Anki để sao lưu | ⭐⭐ |
| Dùng tốt trên điện thoại, cài như app (PWA); ôn offline rồi đồng bộ | ⭐ |
| Chế độ tối (dark mode) | ⭐ |
| Tự nhập API key AI để bỏ bước copy/dán | ⭐ |
