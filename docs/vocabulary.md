# Học từ mới

Mỗi từ là một "hồ sơ" do người dùng tự điền (có thể tra ChatGPT rồi dán vào).
Càng tự đặt câu và tự liên kết từ, càng nhớ lâu (hiệu ứng *tự tạo* – generation effect).

## 1. Hồ sơ một từ

| Phần | Nội dung | Ghi chú |
|---|---|---|
| Cơ bản | từ, loại từ, phiên âm, nghĩa tiếng Việt, chủ đề, Part TOEIC, nguồn | bắt buộc chỉ có **từ**; còn lại điền sau được |
| **Câu tự đặt** | nhiều câu, mỗi câu kèm nghĩa tiếng Việt | đánh dấu "Đã kiểm tra" sau khi nhờ ChatGPT sửa |
| Câu trong đề | câu gốc gặp trong đề / transcript | ngữ cảnh thật của TOEIC |
| **Cụm từ** | collocation, phrasal verb, thành ngữ đi với từ đó + nghĩa + ví dụ | vd: *place an order, on order, order form* |
| Đồng nghĩa | danh sách từ | dùng cho paraphrase Part 3, 4, 7 |
| **Trái nghĩa** | danh sách từ | |
| Word family | n / v / adj / adv | ăn điểm câu từ loại Part 5 |
| Dễ nhầm với | từ khác + điểm khác nhau | vd: *affect ↔ effect, rise ↔ raise* |
| Mẹo nhớ | liên tưởng, âm gần giống tiếng Việt, câu chuyện | |
| Hình ảnh | dán ảnh hoặc link ảnh | nhớ bằng hình (dual coding) |
| Thẻ (tag) | tự đặt: "ETS 2024", "từ cứng đầu"… | lọc & ôn theo nhóm |

Đồng nghĩa / trái nghĩa / dễ nhầm: nếu từ đó **đã có trong kho** của người dùng thì tự liên kết
(bấm vào để mở); nếu chưa có thì hiện nút "Thêm từ này vào kho".

## 2. Điền nhanh bằng ChatGPT (không cần API key)

1. Gõ từ → bấm **"Copy prompt"**: app tạo sẵn câu lệnh và chép vào clipboard.
2. Dán vào ChatGPT (hoặc AI bất kỳ), copy kết quả.
3. Bấm **"Dán kết quả"** → app tự điền vào form → người dùng xem, sửa, rồi lưu.

Prompt (app tự thay `{word}`; bản đầy đủ nằm trong `public/js/vocab/ai.js`):

```text
Bạn là giáo viên TOEIC. Với từ "{word}", hãy trả về DUY NHẤT một khối JSON đúng mẫu sau,
nghĩa tiếng Việt, ví dụ trong bối cảnh công sở / TOEIC, không giải thích thêm:
{
  "word": "{word}",
  "part_of_speech": "n | v | adj | adv | ...",
  "ipa_uk": "/.../",
  "ipa_us": "/.../",
  "meaning_vi": "...",
  "topic": "1 trong 20 chủ đề gợi ý",
  "word_family": { "n": "", "v": "", "adj": "", "adv": "" },
  "synonyms": ["..."],
  "antonyms": ["..."],
  "phrases": [ { "phrase": "...", "meaning_vi": "...", "example": "..." } ],
  "examples": [ { "en": "...", "vi": "..." } ],
  "confusables": [ { "word": "...", "difference_vi": "..." } ]
}
```

Prompt **kiểm tra câu tự đặt** (bấm "Nhờ AI sửa" cạnh mỗi câu):

```text
Tôi đang học từ "{word}". Đây là câu tôi tự đặt: "{sentence}".
Câu đúng ngữ pháp và tự nhiên chưa? Nếu chưa, đưa ra câu đã sửa và giải thích lỗi ngắn gọn bằng tiếng Việt.
Trả về JSON: { "is_correct": true/false, "corrected": "...", "explanation_vi": "..." }
```

App chấp nhận cả kết quả hơi "lệch mẫu": có rào ```json, chữ thừa trước/sau, dấu phẩy thừa,
ngoặc kép cong, loại từ viết dài ("noun", "phrasal verb"), mảng viết thành chuỗi "a, b".
Trước khi điền, app hiện bảng xem trước có ô tick; ô đang có dữ liệu **không bị ghi đè** trừ khi tick.

Dán kết quả → app lưu câu đã sửa, giữ câu cũ để xem lại lỗi mình hay mắc, đánh dấu "Đã kiểm tra".

Sau này (tùy chọn): người dùng tự nhập API key của mình trong Cài đặt để app gọi AI trực tiếp,
bỏ bước copy/dán. Mặc định vẫn là copy/dán để không tốn phí.

## 3. Thêm từ thật nhanh

- **Ô thêm nhanh** ở đầu trang Từ vựng (phím tắt `N`, phím `/` để tìm): chỉ cần gõ từ + nghĩa, Enter là xong.
- Từ chưa điền đủ (chưa có câu tự đặt, chưa có cụm từ…) nằm trong **"Hộp từ chưa hoàn thiện"**
  để bổ sung sau (vd cuối buổi học).
- Từ **sổ lỗi sai / nghe không ra / đoạn Part 7**: bôi đen một từ → "Thêm vào từ vựng",
  câu gốc tự lưu thành "Câu trong đề".

## 4. Dữ liệu (bổ sung vào phác thảo trong `features.md`)

```
words            + mnemonic, image_url, is_complete (bool)
word_sentences   id, user_id, word_id, kind (own|from_test|ai_example), en, vi,
                 verified (bool), original_en (câu trước khi sửa), ai_explanation, created_at
word_phrases     id, user_id, word_id, kind (collocation|phrasal_verb|idiom|other), phrase, meaning_vi, example
word_relations   id, user_id, word_id, relation (synonym|antonym|confusable),
                 related_text, related_word_id (NULL nếu chưa có trong kho), note
tags, word_tags  id, user_id, name  /  word_id, tag_id
```

## 5. Phát âm (âm thanh)

Dùng cá nhân, chạy local → lấy phát âm **người thật đọc** từ Cambridge Dictionary (giọng UK và US).

### Cách hoạt động

1. Khi lưu từ mới (hoặc bấm **"Lấy phát âm"**), **server** tải trang
   `https://dictionary.cambridge.org/dictionary/english/{từ}` (cụm từ: thay dấu cách bằng `-`,
   vd `look-forward-to`). Phải làm ở server vì trình duyệt bị chặn CORS.
2. Đọc HTML lấy:
   - file mp3 giọng **UK** và **US** (thẻ `<source type="audio/mpeg">` trong khối phát âm uk / us),
   - phiên âm IPA UK / US → **tự điền ô phiên âm**.
   - Từ có nhiều mục (vd *record* n / v): lấy mục khớp loại từ người dùng chọn, không có thì lấy mục đầu.
3. Tải mp3 về máy, lưu ở `storage/audio/` (vd `storage/audio/us/record_v.mp3`), ghi đường dẫn vào DB.
   Lần sau phát từ file local, **không tải lại**.
4. Không tìm thấy (câu, cụm từ không có mục riêng, từ hiếm) → dùng giọng đọc của trình duyệt (Web Speech API).

| Nội dung | Nguồn âm thanh |
|---|---|
| Từ đơn, phrasal verb có mục riêng | Cambridge (UK + US, người thật) |
| Cụm từ khác, câu tự đặt, câu ví dụ | Giọng đọc trình duyệt |

### Quy tắc lấy dữ liệu (lịch sự, tránh bị chặn)

- Chỉ tải **khi người dùng thêm/bấm**, mỗi từ 1 lần, lưu cache vĩnh viễn.
- Khi nhập hàng loạt (vd nhập từ Excel): xếp hàng, **mỗi request cách nhau ≥ 1,5 giây**.
- Có thời gian chờ (timeout) và thử lại tối đa 1 lần; lỗi thì đánh dấu để thử lại sau, không chặn việc lưu từ.
- File âm thanh chỉ dùng cá nhân trên máy: `storage/audio/` nằm trong `.gitignore`, không đưa lên git hay chia sẻ.
  Nếu sau này đưa app lên mạng cho người khác dùng thì phải đổi sang nguồn khác.
- Cambridge có thể đổi cấu trúc HTML → phần đọc HTML để riêng trong `src/modules/pronunciation/`,
  có unit test với file HTML mẫu đã lưu; hỏng thì chỉ sửa một chỗ, app vẫn chạy nhờ giọng trình duyệt.

### Dữ liệu

```
words   + ipa_uk, ipa_us, audio_uk_path, audio_us_path,
          audio_status (pending|ok|not_found|error), audio_fetched_at
```

Cài đặt người dùng: giọng mặc định khi phát (US / UK), tự phát âm khi lật thẻ (bật/tắt).
