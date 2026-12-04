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

Dùng cá nhân, chạy local → phát âm **người thật đọc**, lưu file mp3 trên máy. Hai nguồn:

| Nguồn | Khi nào | Giọng | Ghi chú |
|---|---|---|---|
| **Wiktionary** (API MediaWiki) | Tự động khi thêm từ / đổi chữ của từ, hoặc bấm "🔄 Lấy lại từ Wiktionary" | Thường có US, đôi khi UK | Phiên âm RP → ô UK, GA → ô US (chỉ điền ô đang trống) |
| **Cambridge** (bookmarklet) | Người dùng mở trang từ trên Cambridge rồi bấm nút "📥 Gửi sang Learn TOEIC" | UK + US | Ghi đè âm thanh + phiên âm; Wiktionary không ghi đè lại |
| Giọng trình duyệt | Không có bản ghi (câu, cụm dài, từ hiếm) | en-GB / en-US | Web Speech API |

### Vì sao Cambridge phải dùng bookmarklet

Cambridge đặt lớp chống bot (Cloudflare "Just a moment…") → máy chủ **không tự tải trang được**, và app
**không giả trình duyệt / vượt lớp kiểm tra** đó. Thay vào đó người dùng tự mở trang trong trình duyệt của mình,
bookmarklet đọc phát âm ngay trên trang đang xem (link mp3 UK/US + IPA của từng mục loại từ), tải mp3 trong chính
trang đó rồi gửi về `POST /api/pronunciation/cambridge`.

- Xác thực bằng **mã bí mật** riêng (header `X-Import-Token`, DB chỉ lưu SHA-256) vì cookie đăng nhập không được gửi
  từ trang web khác. Tạo / tạo lại / thu hồi trong **Cài đặt**; tạo lại thì nút cũ ngừng hoạt động.
- CORS chỉ mở cho `https://dictionary.cambridge.org` (kèm `Access-Control-Allow-Private-Network`).
- Nút "Mở Cambridge ↗" ở trang từ gắn `#learn-toeic-word=<id>` → bookmarklet cập nhật đúng từ đó.
  Không có thì khớp theo chữ (vd `record` n và v đều được cập nhật, mỗi từ lấy mục đúng loại từ);
  chưa có trong kho thì tự thêm từ mới.
- Mã nguồn bookmarklet: `public/js/pronunciation/bookmarklet.src.js`.

### Wiktionary

1. `en.wiktionary.org/w/api.php?action=parse&prop=wikitext` → đọc mục ==English==: `{{IPA|en|...|a=RP/GA}}`,
   `{{audio|en|en-us-xxx.ogg|a=US}}`; chọn đúng cách đọc theo loại từ (vd `en-us-record-noun.ogg` / `-verb`).
   Đổi `ɹ` → `r` cho giống từ điển phổ thông. Bỏ giọng Úc, NZ, Ấn…
2. `commons.wikimedia.org` (`prop=videoinfo&viprop=derivatives`) → link bản mp3 của file .ogg.
3. Tải mp3 từ `upload.wikimedia.org` (chỉ host này).

Free Dictionary API (dictionaryapi.dev) cũng dùng các bản ghi này nhưng link mp3 của họ đã hỏng (404) nên không dùng.

### Quy tắc

- Mọi request ra ngoài đi **lần lượt, cách nhau ≥ 1 giây**, timeout 10 giây, thử lại 1 lần khi lỗi mạng / 5xx;
  User-Agent mô tả app. Lỗi → `audio_status = error`, không chặn việc lưu từ.
- File lưu ở `storage/audio/{uk,us}/<nguồn>-<hash>.mp3` (tên theo link gốc → cùng file không tải lại),
  kiểm tra đúng mp3, tối đa 1 MB. Thư mục nằm trong `.gitignore` – chỉ dùng cá nhân, không đưa lên git hay chia sẻ.
- Phát file qua `GET /api/audio/:accent/:file`, chỉ khi file thuộc một từ của chính người dùng.
- Câu / cụm dài hơn 4 chữ: không tra, dùng giọng trình duyệt.

### Dữ liệu

```
words   + ipa_uk, ipa_us, audio_uk_path, audio_us_path, audio_source (wiktionary|cambridge),
          audio_status (pending|ok|not_found|error), audio_fetched_at
users   + import_token_hash
```

Cài đặt người dùng (sau này): giọng mặc định khi phát (US / UK), tự phát âm khi lật thẻ (bật/tắt).
