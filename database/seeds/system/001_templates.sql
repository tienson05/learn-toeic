-- =====================================================================
-- Dữ liệu mẫu hệ thống – chép vào mỗi tài khoản mới (init_user_space)
-- Chạy được nhiều lần (ON CONFLICT DO NOTHING).
--   psql -U postgres -d learn_toeic -f database/seeds/system/001_templates.sql
-- =====================================================================

BEGIN;

-- Bẫy Listening & Reading
INSERT INTO template_traps (skill, toeic_parts, name, description, example, how_to_avoid, is_tip, sort_order) VALUES
  ('L', '{1}', 'Bị động tiếp diễn khi tranh không có người', '"is/are being + V3" diễn tả hành động ĐANG được ai đó làm → cần có người trong tranh.', 'Tranh ghế xếp sẵn, không người: "Chairs are being arranged." (sai) – "Chairs have been arranged." (đúng)', 'Tranh không người → cảnh giác với "being"; chọn câu trạng thái (is/are + V3, have been + V3, there is…).', false, 1),
  ('L', '{1}', 'putting on ≠ wearing', 'putting on = đang mặc/đội VÀO (hành động); wearing = đang mặc sẵn (trạng thái).', 'Người đã đội mũ bảo hiểm: "He''s putting on a helmet." (sai) – "He''s wearing a helmet." (đúng)', 'Nhìn kỹ: có đang thực hiện động tác không?', false, 2),
  ('L', '{1}', 'Đúng danh từ – sai động từ', 'Nhắc đúng đồ vật trong tranh nhưng hành động sai.', 'Người đứng cạnh tủ: "She''s opening a drawer." (không mở)', 'Kiểm tra CẢ chủ ngữ, động từ và tân ngữ, không chỉ bắt từ khóa.', false, 3),
  ('L', '{1}', 'Vật không có trong tranh', 'Câu nhắc vật/người không xuất hiện.', '"A man is fixing a bicycle." – tranh không có xe đạp', 'Nghe tên vật không thấy trong tranh → loại ngay.', false, 4),
  ('L', '{1}', 'Âm gần giống', 'Từ phát âm gần giống từ đúng.', 'walk/work, copy/coffee, file/pile, lamp/ramp, track/truck', 'Ghi các cặp hay nhầm vào sheet "Nghe không ra".', false, 5),
  ('L', '{1}', 'Sai vị trí / giới từ', 'Đúng vật nhưng sai vị trí.', '"The vase is under the table." (thực tế: on)', 'Tập trung giới từ: on / under / next to / across from / behind.', false, 6),
  ('L', '{1}', 'Suy đoán quá mức', 'Mô tả điều không thể thấy rõ trong tranh.', '"He''s waiting for a bus." – chỉ thấy người đứng', 'Chỉ chọn điều NHÌN THẤY được.', false, 7),
  ('L', '{2}', 'Phát âm giống / đồng âm', 'Đáp án chứa từ phát âm giống từ trong câu hỏi.', 'Q: Where''s the copier? – (bẫy) "I''d like some coffee."', 'Đáp án "nghe quen tai" thường là bẫy.', false, 8),
  ('L', '{2}', 'Lặp lại từ trong câu hỏi', 'Đáp án lặp nguyên từ của câu hỏi nhưng không trả lời.', 'Q: Did you book the room? – (bẫy) "The book is on my desk."', 'Lặp từ ≠ đúng; kiểm tra có trả lời đúng ý không.', false, 9),
  ('L', '{2}', 'Từ liên tưởng cùng chủ đề', 'Đáp án dùng từ liên quan chủ đề nhưng không trả lời câu hỏi.', 'Q: When does the flight leave? – (bẫy) "At the airport."', 'Bám vào từ để hỏi (When → thời gian).', false, 10),
  ('L', '{2}', 'Nhầm từ để hỏi Wh-', 'Nghe sót/nhầm When – Where, Who – How, Why – What.', 'Q: Where…? – chọn đáp án chỉ thời gian', 'Tập trung tuyệt đối 2–3 từ ĐẦU câu hỏi.', false, 11),
  ('L', '{2}', 'Yes/No cho câu hỏi Wh-', 'Câu Wh- không trả lời bằng Yes/No.', 'Q: Why was the meeting canceled? – (bẫy) "Yes, it was."', 'Câu Wh- → loại ngay Yes/No.', false, 12),
  ('L', '{2}', 'Câu hỏi lựa chọn (A or B)', 'Đáp án thường chọn 1, chọn cả 2, hoặc phương án khác; Yes/No hiếm khi đúng.', 'Q: Tea or coffee? – "Either is fine." / "Just water, please."', 'Chờ nghe "or"; loại Yes/No.', false, 13),
  ('L', '{2}', 'Câu đề nghị dạng "Why don''t you/we…"', 'Đây là lời GỢI Ý, không phải hỏi lý do.', 'Q: Why don''t we take a break? – (đúng) "Good idea." (bẫy) "Because I''m tired."', '"Why don''t…" → đáp đồng ý/từ chối, không phải "Because".', false, 14),
  ('L', '{2}', 'Sai chủ ngữ / sai thì', 'Hỏi "you" trả lời "he"; hỏi quá khứ trả lời tương lai.', 'Q: Did you finish the report? – (bẫy) "He will finish it tomorrow."', 'Kiểm tra chủ ngữ & thì có khớp.', false, 15),
  ('L', '{2}', 'Câu trả lời gián tiếp (MẸO – thường ĐÚNG)', '"Tôi không biết / Hỏi người khác / Chưa quyết định" thường là đáp án đúng.', 'Q: When is the deadline? – "Let me check with Ms. Park."', 'Đừng loại đáp án chỉ vì nó không trả lời trực tiếp.', true, 16),
  ('L', '{3,4}', 'Lặp nguyên văn từ trong bài', 'Đáp án chứa nguyên từ nghe được nhưng sai ý; đáp án đúng thường paraphrase.', 'Nghe "complimentary breakfast" → đáp án đúng "A free meal".', 'Ghi các cặp paraphrase vào 01_Tu_Vung.xlsx.', false, 17),
  ('L', '{3,4}', 'Thông tin bị đính chính', 'Thông tin đầu bị thay đổi sau "Actually / But / Unfortunately / Instead".', '"The meeting is at 2… actually, it''s been moved to 4."', 'Nghe được từ đính chính → thông tin SAU mới là đáp án.', false, 18),
  ('L', '{3,4}', 'Nhầm người nói', 'Câu hỏi về người nữ nhưng chọn theo lời người nam (hoặc ngược lại).', 'What does the WOMAN offer to do?', 'Gạch chân man/woman khi đọc trước câu hỏi.', false, 19),
  ('L', '{3,4}', 'Nhiều con số / thời gian / địa điểm', 'Bài nhắc nhiều số; chỉ 1 số trả lời đúng câu hỏi.', 'Nghe 3 mốc giờ: giờ cũ, giờ mới, giờ đề nghị', 'Đọc trước câu hỏi để biết cần số nào.', false, 20),
  ('L', '{3,4}', 'Câu hỏi "việc làm tiếp theo"', 'What will X do next? – đáp án thường ở CUỐI bài.', '"I''ll call the supplier right away."', 'Tập trung câu cuối: I''ll… / Let me… / I''m going to…', false, 21),
  ('L', '{3,4}', 'Câu hàm ý người nói', 'Why does the speaker say "…"? – hiểu theo ngữ cảnh, không theo nghĩa đen.', '"That''s a long drive." = gợi ý không nên đi xe', 'Nghe kỹ 1–2 câu TRƯỚC và SAU câu được trích.', false, 22),
  ('L', '{3,4}', 'Câu có bảng / biểu đồ', 'Đáp án là thông tin trên bảng; bài nghe nói thông tin còn lại để đối chiếu.', 'Đáp án là tên phòng, bài nói "the room on the 2nd floor"', 'Xem bảng trước, đoán thông tin bài sẽ nói.', false, 23),
  ('L', '{3,4}', 'Lỡ nhịp đọc trước câu hỏi', 'Mải câu khó → không kịp đọc câu hỏi bài sau, mất cả bộ.', NULL, 'Không chắc → chọn bừa ngay, chuyển sang đọc câu hỏi bài sau.', false, 24),
  ('R', '{5}', 'Đúng nghĩa – sai từ loại', 'Chọn theo nghĩa mà quên kiểm tra vị trí cần N/V/adj/adv.', 'a ___ increase: (A) significant (B) significantly → A', 'Luôn xác định vị trí trống trước khi dịch.', false, 1),
  ('R', '{5}', 'Liên từ vs giới từ', 'although/despite, because/because of, while/during dễ nhầm.', '___ the delay, … → Despite (không phải Although)', 'Sau trống là mệnh đề → liên từ; cụm N → giới từ.', false, 2),
  ('R', '{5}', 'Chủ ngữ ở xa động từ', 'Cụm giới từ/MĐQH dài chen giữa làm nhầm số ít/nhiều.', 'The results of the survey ___ (is/are) → are', 'Gạch bỏ cụm chen giữa, tìm chủ ngữ chính.', false, 3),
  ('R', '{5}', 'Chủ động vs bị động', 'Chọn chủ động khi phía sau không có tân ngữ.', 'The package ___ yesterday. → was delivered', 'Hỏi: chủ ngữ tự làm hay bị làm? Có tân ngữ sau không?', false, 4),
  ('R', '{5}', 'Collocation / giới từ đi kèm', 'Từ đúng nghĩa nhưng không đi với giới từ/danh từ trong câu.', 'be eligible ___ (for), comply ___ (with), in charge ___ (of)', 'Học từ theo cụm (01_Tu_Vung.xlsx).', false, 5),
  ('R', '{5}', 'Cặp từ dễ nhầm', 'Nghĩa gần nhưng cách dùng khác.', 'rise (nội động) / raise (ngoại động); affect (v) / effect (n); hard / hardly; late / lately', 'Ghi các cặp bạn nhầm vào cột Ví dụ.', false, 6),
  ('R', '{5}', 'Dịch vội, bỏ qua dấu hiệu thời gian', 'Không thấy "since / by the time / next" nên chọn sai thì.', 'By the time she arrived, the meeting ___ → had ended', 'Quét câu tìm trạng từ thời gian trước.', false, 7),
  ('R', '{6}', 'Thì phụ thuộc ngữ cảnh đoạn', 'Câu đứng riêng thì nhiều thì đều đúng; phải xem sự kiện đã/sắp xảy ra trong đoạn.', 'Email mời dự sự kiện tuần sau → tương lai', 'Xem ngày gửi email và các câu xung quanh.', false, 8),
  ('R', '{6}', 'Từ nối sai quan hệ ý', 'However (đối lập) / Therefore (kết quả) / In addition (bổ sung) / For example.', '"Sales fell. ___, we hired more staff." → However', 'Xác định quan hệ giữa câu trước và câu sau.', false, 9),
  ('R', '{6}', 'Câu điền nghe hợp lý nhưng không nối mạch', 'Câu đúng ngữ pháp, đúng chủ đề nhưng không khớp câu ngay sau.', NULL, 'Đọc câu trước + sau; kiểm tra đại từ this/these/it trỏ về đâu.', false, 10),
  ('R', '{7}', 'Lặp nguyên văn từ trong bài', 'Đáp án chứa đúng chữ trong bài nhưng sai ý; đáp án đúng thường paraphrase.', 'Bài: "The store will relocate." → Đáp án đúng: "It is moving to a new location."', 'Tìm ý tương đương, đừng dò chữ y hệt.', false, 11),
  ('R', '{7}', 'Câu NOT true / NOT mentioned', 'Dễ chọn nhầm 1 đáp án đúng sự thật.', 'What is NOT mentioned about the hotel?', 'Đối chiếu từng đáp án với bài, đánh dấu cái đã thấy.', false, 12),
  ('R', '{7}', 'Suy luận quá mức', 'Câu "most likely / suggested / implied" – chọn điều hợp lý nhưng bài không có căn cứ.', NULL, 'Chỉ chọn đáp án có bằng chứng trong bài.', false, 13),
  ('R', '{7}', 'Câu từ đồng nghĩa', '"The word X in paragraph 2 is closest in meaning to" – chọn nghĩa phổ biến thay vì nghĩa theo ngữ cảnh.', '"address the issue" → deal with (không phải "location")', 'Thay từng đáp án vào câu gốc để thử.', false, 14),
  ('R', '{7}', 'Đoạn kép / đoạn ba – nối thông tin', 'Đáp án cần kết hợp 2 văn bản (vd: ngày trong email + bảng giá).', 'Email nói "the cheapest package" → tra bảng để biết là gói nào', 'Câu hỏi có tên riêng/số → tìm ở cả 2–3 văn bản.', false, 15),
  ('R', '{7}', 'Câu chèn câu vào vị trí [1]–[4]', 'Chọn theo cảm giác mà không kiểm tra từ liên kết.', 'Câu cần chèn bắt đầu bằng "This/Also/However/Such"', 'Tìm từ khóa liên kết, đặt thử vào từng vị trí.', false, 16),
  ('R', '{7}', 'Câu hàm ý trong tin nhắn/chat', 'What does X mean when he writes "…"? – hiểu nghĩa đen.', '"Sure thing." = đồng ý làm việc được nhờ', 'Đọc tin nhắn ngay TRƯỚC câu được trích.', false, 17),
  ('R', '{7}', 'Bẫy thời gian', 'Sa đà câu khó → không kịp làm đoạn cuối.', NULL, 'Quá ~1,5 phút/câu → chọn tạm, đánh dấu, quay lại sau.', false, 18)
ON CONFLICT (skill, name) DO NOTHING;

-- Chủ điểm ngữ pháp
INSERT INTO template_grammar_topics (title, rules, signals, example, suggested_day, sort_order) VALUES
  ('Từ loại & vị trí trong câu', 'N: sau a/an/the, tính từ sở hữu, giới từ; làm chủ ngữ/tân ngữ.
Adj: trước N; sau be/become/seem/remain.
Adv: bổ nghĩa V, adj, cả câu; giữa trợ động từ và V (has recently + V3).', '4 đáp án cùng gốc từ (-tion, -ive, -ly, -ize) → xác định vị trí trống cần loại từ gì.', 'The company made a ___ decision. (A) final (B) finally (C) finalize (D) finality → A', 4, 1),
  ('Thì động từ', 'HTĐ: thói quen, lịch trình. HTHT: since/for/already/yet/recently.
QKĐ: yesterday/last/ago. TLĐ: tomorrow/next/soon.
QKHT: by the time/before + QKĐ.', 'Trạng từ/cụm chỉ thời gian trong câu; 4 đáp án cùng 1 động từ khác thì.', 'Ms. Lee ___ at the firm since 2019. → has worked', 5, 2),
  ('Hòa hợp chủ ngữ – động từ', 'S số ít → V(s/es)/is/has; S số nhiều → V nguyên/are/have.
Bỏ qua cụm giới từ/MĐQH chen giữa S và V.
Each/Every/The number of → số ít; A number of + N số nhiều → số nhiều.', 'Đáp án khác nhau ở is/are, has/have, có/không -s.', 'The list of applicants ___ been updated. → has', 5, 3),
  ('Câu bị động', 'be + V3 (+ by …). Thì: is done / was done / has been done / will be done / is being done / must be done.', 'Sau chỗ trống KHÔNG có tân ngữ (với ngoại động từ) → thường bị động; có "by".', 'All reports must ___ by Friday. → be submitted', 6, 4),
  ('V-ing và to V', 'To V sau: plan, decide, hope, agree, want, need, expect, offer, refuse; in order to; be able to.
V-ing sau: enjoy, avoid, consider, suggest, finish, mind, recommend; sau GIỚI TỪ (look forward to / be committed to + V-ing).', 'Chỗ trống ngay sau động từ hoặc giới từ.', 'We look forward to ___ you. → meeting', 6, 5),
  ('Đại từ', 'Chủ ngữ (he/they) – tân ngữ (him/them) – tính từ sở hữu + N (his/their) – đại từ sở hữu đứng một mình (his/theirs) – phản thân (himself): S = O, hoặc "by oneself".', '4 đáp án là các dạng của cùng 1 đại từ.', 'Mr. Kim completed the report by ___. → himself', 7, 6),
  ('Giới từ', 'Thời gian: at + giờ, on + ngày/thứ, in + tháng/năm.
by (trước hạn) – until (kéo dài đến) – within (trong vòng) – during + N (trong suốt).
Vị trí: next to, across from, along, throughout.', '4 đáp án là giới từ; xem danh từ sau chỗ trống.', 'Please submit the form ___ May 5. → by', 7, 7),
  ('Liên từ vs giới từ', 'Liên từ + MỆNH ĐỀ (S + V): because, although, while, unless, once, as soon as.
Giới từ + N/V-ing: because of, due to, despite, in spite of, during.
Cặp: both…and, either…or, neither…nor, not only…but also.', 'Sau chỗ trống là mệnh đề hay cụm danh từ?', '___ the heavy rain, the event continued. → Despite', 7, 8),
  ('Mệnh đề quan hệ', 'who (người, chủ ngữ) – whom (người, tân ngữ) – which (vật) – that (người/vật; không sau dấu phẩy/giới từ) – whose + N – where/when.
Rút gọn: V-ing (chủ động), V3 (bị động).', 'Chỗ trống sau danh từ, theo sau là mệnh đề thiếu S hoặc O.', 'Employees ___ wish to attend should register. → who', 8, 9),
  ('Câu điều kiện', 'Loại 1: If + HTĐ, will + V. Loại 2: If + QKĐ, would + V. Loại 3: If + had V3, would have V3.
Đảo ngữ: Should you…, Were it not…, Had we known…
unless = if not; provided / as long as.', 'Có If/Unless/Should đầu câu; 2 vế phải khớp loại.', '___ you have any questions, please contact us. → Should', 9, 10),
  ('So sánh', 'Hơn: adj-er / more adj + than. Nhất: the -est / the most. Bằng: as adj as.
Nhấn mạnh so sánh hơn: much, far, even, still, a lot (KHÔNG dùng very).', 'Có than / the / as…as trong câu.', 'This model is ___ cheaper than the old one. → much', 9, 11),
  ('Từ vựng & collocation', 'Học theo cụm: make a decision, meet a deadline, place an order, conduct a survey, take effect, be eligible for, be responsible for, in accordance with, reach an agreement.', '4 đáp án cùng loại từ, khác nghĩa → đọc cả câu, tìm từ đi kèm.', 'The new policy will ___ effect next month. → take', 10, 12),
  ('Phân từ làm tính từ (V-ing / V3)', 'V-ing: gây ra / mang nghĩa chủ động (an exciting offer, the remaining items).
V3: chịu tác động / bị động (excited staff, a revised schedule, attached file).', 'Chỗ trống trước danh từ, đáp án có cả V-ing và V3.', 'Please see the ___ schedule. → revised', NULL, 13),
  ('Part 6 – các dạng câu', 'Gồm: ngữ pháp (như Part 5), từ vựng theo ngữ cảnh, từ nối (however, therefore, in addition, as a result), điền câu.
Thì & đại từ thường phụ thuộc câu trước/sau.', 'Không làm từng câu riêng lẻ – đọc câu trước và sau chỗ trống.', 'Our office will be closed on Monday. ___, orders will ship on Tuesday. → Therefore', 12, 14),
  ('Part 6 – điền câu vào đoạn', 'Câu đúng phải nối logic với câu TRƯỚC và SAU: đại từ (this, these, it, such) phải có từ được thay thế; từ nối phải hợp quan hệ ý.', 'Đáp án là 4 câu hoàn chỉnh.', 'Loại đáp án nhắc thông tin chưa xuất hiện hoặc lệch chủ đề đoạn.', 13, 15)
ON CONFLICT (title) DO NOTHING;

-- Paraphrase mẫu
INSERT INTO template_paraphrases (original, paraphrased, toeic_parts, example) VALUES
  ('free / at no cost / no charge', '3, 4, 7', '{}', NULL),
  ('delay / reschedule / push back', '3, 4, 7', '{}', NULL),
  ('buy', 'Nhiều Part', '{}', NULL),
  ('unavailable / not in stock', '3, 7', '{}', NULL),
  ('be responsible for / oversee / supervise', '3, 4, 7', '{}', NULL),
  ('broken / out of order / have a problem', '3, 4', '{}', NULL),
  ('money back / reimbursement', '3, 7', '{}', NULL),
  ('employ / take on staff / fill a position', '3, 4, 7', '{}', NULL),
  ('lower / decrease / bring down', '3, 4, 7', '{}', NULL),
  ('speak / present / give a talk', '3, 4', '{}', NULL),
  ('price / cost', '3, 7', '{}', NULL),
  ('reasonably priced / low cost', '4, 7', '{}', NULL),
  ('travel schedule / trip plan', '3, 4, 7', '{}', NULL),
  ('remodel / upgrade / refurbish', '3, 4, 7', '{}', NULL),
  ('participate in / go to / take part in', 'Nhiều Part', '{}', NULL),
  ('travel to work', '3, 4', '{}', NULL),
  ('hand in / send', '3, 7', '{}', NULL),
  ('goods / products / items', '4, 7', '{}', NULL),
  ('grow / open a new branch / enlarge', '4, 7', '{}', NULL),
  ('not enough employees / understaffed', '3, 4', '{}', NULL)
ON CONFLICT (original, paraphrased) DO NOTHING;

-- Lộ trình mẫu: TOEIC L&R 45 ngày
INSERT INTO template_plans (title, description, total_days) VALUES
  ('TOEIC L&R – 45 ngày', '45 buổi tối × 2 tiếng, 4 giai đoạn: khởi động lại → củng cố theo Part → luyện đề full → nước rút. Mỗi buổi: 15'' từ vựng, 45'' Listening, 5'' nghỉ, 45'' Reading, 10'' sổ lỗi sai.', 45)
ON CONFLICT (title) DO NOTHING;

INSERT INTO template_plan_days (plan_id, day_index, stage, listening_task, reading_task)
SELECT p.id, v.day_index, v.stage, v.listening_task, v.reading_task
FROM template_plans p,
(VALUES
  (1, 'GĐ1 Khởi động lại', 'Làm 1 đề full chẩn đoán, bấm giờ đủ 120 phút (cả L và R)', '(cùng đề)'),
  (2, 'GĐ1 Khởi động lại', 'Chữa Part 1–2: nghe lại câu sai, tìm bẫy', 'Chữa Part 5–6: phân loại lỗi ngữ pháp/từ vựng'),
  (3, 'GĐ1 Khởi động lại', 'Chữa Part 3–4 có transcript', 'Chữa Part 7; ghi ra 3 điểm yếu nhất'),
  (4, 'GĐ1 Khởi động lại', 'Part 1: từ vựng tả người/vật, các bẫy hay gặp', 'Từ loại (danh/động/tính/trạng từ) và vị trí trong câu'),
  (5, 'GĐ1 Khởi động lại', 'Part 2: câu hỏi Wh-', 'Thì động từ, hòa hợp chủ ngữ – động từ'),
  (6, 'GĐ1 Khởi động lại', 'Part 2: Yes/No, câu hỏi đuôi, lời đề nghị, câu trần thuật', 'Bị động; V-ing và to V'),
  (7, 'GĐ1 Khởi động lại', 'Part 1 + 2 tổng hợp: 31 câu bấm giờ', 'Đại từ, giới từ, liên từ'),
  (8, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 3: đọc trước câu hỏi; câu hỏi chủ đề, người nói', 'Part 5: mệnh đề quan hệ'),
  (9, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 3: câu hỏi chi tiết', 'Part 5: câu điều kiện, so sánh'),
  (10, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 3: câu hỏi hàm ý người nói', 'Part 5: từ vựng và collocation hay gặp'),
  (11, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 3: câu có bảng/biểu đồ', 'Part 5: 30 câu bấm 12 phút + chữa'),
  (12, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 3: 2 bộ (26 câu) bấm giờ', 'Part 6: các dạng câu và cách làm'),
  (13, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Part 4: các dạng bài (thông báo, quảng cáo, tin nhắn thoại)', 'Part 6: câu điền cả câu vào đoạn'),
  (14, 'GĐ2 – Tuần 1: Part 3 + 5–6', 'Làm lại các câu sai Part 3 trong tuần', 'Part 5 + 6 (46 câu) bấm 20 phút'),
  (15, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 4: câu hỏi chủ đề, người nói, địa điểm', 'Part 7: kỹ năng đọc lướt/tìm ý; đoạn đơn (email, thư)'),
  (16, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 4: câu hỏi chi tiết, việc làm tiếp theo', 'Part 7: đoạn đơn (quảng cáo, thông báo, bài báo)'),
  (17, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 4: câu hàm ý và có bảng/biểu đồ', 'Part 7: tin nhắn/chat; câu chèn câu vào đoạn'),
  (18, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 4: 2 bộ (20 câu) bấm giờ', 'Part 7: đoạn kép'),
  (19, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 3 + 4 xen kẽ', 'Part 7: đoạn ba'),
  (20, 'GĐ2 – Tuần 2: Part 4 + 7', 'Part 2: ôn 25 câu, tập trung dạng hay sai', 'Part 7: câu suy luận, câu NOT true, từ đồng nghĩa'),
  (21, 'GĐ2 – Tuần 2: Part 4 + 7', 'Mini test: nửa đề (50 câu L + 50 câu R) bấm giờ', '(cùng đề)'),
  (22, 'GĐ2 – Tuần 3: Tổng hợp', 'Chữa mini test phần L', 'Chữa mini test phần R; cập nhật sổ lỗi sai'),
  (23, 'GĐ2 – Tuần 3: Tổng hợp', 'Part 1 + 2 (31 câu) + shadowing', 'Part 5: 30 câu bấm 12 phút'),
  (24, 'GĐ2 – Tuần 3: Tổng hợp', 'Part 3: 39 câu bấm giờ', 'Part 6 (16 câu) + Part 7 đoạn đơn'),
  (25, 'GĐ2 – Tuần 3: Tổng hợp', 'Part 4: 30 câu bấm giờ', 'Part 7 đoạn kép + đoạn ba bấm giờ'),
  (26, 'GĐ2 – Tuần 3: Tổng hợp', 'Từ vựng theo chủ đề hay gặp (văn phòng, du lịch, mua sắm, nhà hàng)', 'Part 5: 30 câu + ôn điểm ngữ pháp sai nhiều nhất'),
  (27, 'GĐ2 – Tuần 3: Tổng hợp', 'Part 3 + 4 xen kẽ', 'Part 7 trọn 54 câu, bấm 55 phút (buổi này R dài hơn)'),
  (28, 'GĐ2 – Tuần 3: Tổng hợp', 'Ôn sổ lỗi sai Listening', 'Ôn sổ lỗi sai Reading; chốt cách phân bổ thời gian khi làm đề'),
  (29, 'GĐ3 Luyện đề full', 'Làm Đề 1 (120 phút liền)', '(cùng đề)'),
  (30, 'GĐ3 Luyện đề full', 'Chữa Đề 1 – phần L (Tết dương lịch: nếu bận, dời sang hôm sau)', 'Chữa Đề 1 – phần R; ghi lỗi vào sổ'),
  (31, 'GĐ3 Luyện đề full', 'Làm Đề 2 (120 phút liền)', '(cùng đề)'),
  (32, 'GĐ3 Luyện đề full', 'Chữa Đề 2 – phần L', 'Chữa Đề 2 – phần R; ghi lỗi vào sổ'),
  (33, 'GĐ3 Luyện đề full', 'Làm Đề 3 (120 phút liền)', '(cùng đề)'),
  (34, 'GĐ3 Luyện đề full', 'Chữa Đề 3 – phần L', 'Chữa Đề 3 – phần R; ghi lỗi vào sổ'),
  (35, 'GĐ3 Luyện đề full', 'Làm Đề 4 (120 phút liền)', '(cùng đề)'),
  (36, 'GĐ3 Luyện đề full', 'Chữa Đề 4 – phần L', 'Chữa Đề 4 – phần R; ghi lỗi vào sổ'),
  (37, 'GĐ3 Luyện đề full', 'Làm Đề 5 (120 phút liền)', '(cùng đề)'),
  (38, 'GĐ3 Luyện đề full', 'Chữa Đề 5 – phần L', 'Chữa Đề 5 – phần R; ghi lỗi vào sổ'),
  (39, 'GĐ3 Luyện đề full', 'Làm Đề 6 (120 phút liền)', '(cùng đề)'),
  (40, 'GĐ3 Luyện đề full', 'Chữa Đề 6 – phần L', 'Chữa Đề 6 – phần R; ghi lỗi vào sổ'),
  (41, 'GĐ3 Luyện đề full', 'Làm Đề 7 (120 phút liền)', '(cùng đề)'),
  (42, 'GĐ3 Luyện đề full', 'Chữa Đề 7 – phần L', 'Chữa Đề 7 – phần R; ghi lỗi vào sổ'),
  (43, 'GĐ4 Nước rút', 'Ôn toàn bộ sổ lỗi sai; nghe lại các câu Part 3–4 đã sai', 'Ôn sổ lỗi sai Reading'),
  (44, 'GĐ4 Nước rút', 'Làm nhẹ: 1 bộ Part 2', '1 bộ Part 5; ôn từ vựng'),
  (45, 'GĐ4 Nước rút', 'Chỉ ôn từ vựng 1 tiếng', 'Chuẩn bị CCCD, giấy báo dự thi; ngủ sớm')
) AS v (day_index, stage, listening_task, reading_task)
WHERE p.title = 'TOEIC L&R – 45 ngày'
ON CONFLICT (plan_id, day_index) DO NOTHING;

COMMIT;
