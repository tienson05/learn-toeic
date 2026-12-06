/**
 * Bài học & câu luyện – đọc hiểu Part 6–7.
 * Câu luyện có đoạn văn ngắn trong "passage" (hiện phía trên câu hỏi), part = 6 hoặc 7.
 */

const EMAIL_SHIPPING = `To: All Customers
From: Brightline Office Supply
Subject: Holiday shipping schedule

Our warehouse will be closed from December 24 to December 26. Orders placed during this period will be processed on December 27. ___(1)___, orders placed before noon on December 23 will still arrive before the holiday. We apologize for any inconvenience. ___(2)___`;

const NOTICE_GYM = `NOTICE – Westfield Fitness Center

Beginning on March 1, the swimming pool will close at 8 P.M. instead of 10 P.M. on weekdays. This change is necessary because the pool's filtration system will undergo maintenance every evening for the next two months. Members who wish to swim later in the evening may use the pool at our Eastside location, which will keep its regular hours. Weekend hours will not be affected.`;

const AD_JOB = `Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.`;

const CHAT = `Dana Wu [10:02 A.M.]: Has anyone seen the projector remote? The client presentation starts in 20 minutes.
Marco Ruiz [10:03 A.M.]: Check the top drawer in Conference Room B.
Dana Wu [10:05 A.M.]: Not there.
Marco Ruiz [10:06 A.M.]: Hmm. Lena borrowed it yesterday for the training session.
Lena Park [10:08 A.M.]: Sorry! It's on my desk. I'll bring it over right now.
Dana Wu [10:08 A.M.]: You're a lifesaver.`;

const DOUBLE = `[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company's retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.`;

const MEMO = `To: All Staff
From: Facilities Department
Date: October 3

Please be aware that the elevators in the east wing will be out of service from October 10 to October 14 while new safety equipment is installed. During this period, employees on the fifth and sixth floors are encouraged to use the elevators in the west wing. Staff who require assistance moving heavy materials between floors should contact the facilities office at extension 214 at least one day in advance. We apologize for any inconvenience.`;

const REVIEW = `★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.`;

export default [
  {
    title: 'Part 6 – các dạng câu',
    category: 'reading',
    lesson: `
## Cấu trúc Part 6
4 đoạn văn (e-mail, thông báo, quảng cáo, bài báo ngắn), mỗi đoạn **4 chỗ trống** → 16 câu. Thời gian khuyến nghị: **khoảng 8 phút** (≈ 30 giây/câu).

## 4 dạng câu hỏi
| Dạng | Tỉ lệ | Cách làm |
|---|---|---|
| Ngữ pháp (giống Part 5) | ~5–6 câu | Xét vị trí từ loại, thì, bị động… nhưng **thì & đại từ thường phụ thuộc câu khác** |
| Từ vựng theo ngữ cảnh | ~4 câu | Cả 4 từ đều đúng ngữ pháp → đọc câu trước / sau để biết nghĩa nào hợp |
| Từ nối / trạng từ liên kết | ~2 câu | Xác định quan hệ giữa 2 câu: tương phản, bổ sung, kết quả, thời gian |
| Điền câu vào đoạn | 4 câu (1 / đoạn) | Xem chủ điểm "Part 6 – điền câu vào đoạn" |

## Khác biệt so với Part 5
- **Thì động từ**: câu đứng riêng có thể đúng nhiều thì, nhưng đoạn văn cho biết sự việc đã / sẽ xảy ra. Tìm ngày tháng trong tiêu đề e-mail, "next week", "last month".
- **Đại từ**: it / they / this / these phải khớp với danh từ ở câu trước.
- **Từ vựng**: "the event" ở câu sau giúp chọn "conference" thay vì "contract".

## Từ nối hay gặp
| Quan hệ | Từ |
|---|---|
| Bổ sung | In addition, Moreover, Furthermore, Also, Additionally |
| Tương phản | However, Nevertheless, On the other hand, In contrast, Even so |
| Kết quả | Therefore, As a result, Consequently, Thus, Accordingly |
| Thời gian / trình tự | Then, Afterward, Meanwhile, Subsequently, Finally, In the meantime |
| Ví dụ | For example, For instance |
| Thay thế / điều kiện | Instead, Otherwise, Alternatively |
| Nhấn mạnh / thực tế | In fact, Indeed, In particular, Specifically |

## Quy trình
- Đọc **cả đoạn từ đầu** (lướt nhanh), không nhảy thẳng vào chỗ trống.
- Mỗi chỗ trống: đọc câu chứa nó + câu trước + câu sau.
- Câu ngữ pháp thuần (vị trí từ loại) làm ngay như Part 5 để tiết kiệm thời gian.

> Mẹo: ngày trong dòng "Date:" của e-mail rất quan trọng cho câu hỏi thì (sự kiện trước hay sau ngày gửi).
`,
    questions: [
      { part: 6, passage: EMAIL_SHIPPING, q: 'Chỗ trống (1) – chọn từ nối phù hợp.', options: ['Therefore', 'However', 'For example', 'Otherwise'], answer: 'B', explain: 'Câu trước: đơn trong kỳ nghỉ sẽ xử lý trễ. Câu sau: đơn đặt trước trưa 23/12 vẫn đến kịp → tương phản: However.' },
      { part: 6, passage: 'Ms. Alvarez joined our firm in 2015 as a junior analyst. Over the years, she ___ many of our most successful projects. Next month, she will become our new vice president of operations.', q: 'Chọn dạng động từ đúng.', options: ['leads', 'will lead', 'has led', 'is leading'], answer: 'C', explain: '"Over the years" (từ 2015 đến nay) → hiện tại hoàn thành has led.' },
      { part: 6, passage: 'Thank you for registering for the Digital Marketing Summit. Your ___ includes access to all workshops, lunch on both days, and the evening networking reception.', q: 'Chọn từ phù hợp ngữ cảnh.', options: ['subscription', 'registration', 'reservation', 'donation'], answer: 'B', explain: 'Câu trước nói "registering for the Summit" → "Your registration includes…".' },
      { part: 6, passage: 'The city council has approved a plan to expand the public library. ___ will include a new children\'s wing and a larger computer lab.', q: 'Chọn đại từ phù hợp.', options: ['They', 'It', 'Those', 'Its'], answer: 'B', explain: '"The expansion / the plan" (số ít) → It.' },
      { part: 6, passage: "Due to the rising cost of materials, the price of all our furniture will increase by 5 percent on July 1. ___, orders placed before that date will be charged at the current price.", q: "Chọn từ nối phù hợp.", options: ["Similarly", "Nevertheless", "As a result", "In addition"], answer: "B", explain: "Câu trước: giá sẽ tăng. Câu sau: đặt trước 1/7 vẫn giữ giá cũ → ý trái ngược, nhượng bộ → Nevertheless (tuy nhiên). As a result sai vì câu sau không phải hệ quả của việc tăng giá." },
      { part: 6, passage: "Thank you for your interest in the Brookfield Community Garden. All plots for this season have already been ___. However, we will add your name to our waiting list.", q: "Chọn dạng từ đúng.", options: ["assign", "assigning", "assigned", "assignment"], answer: "C", explain: "\"have been + V3\" → bị động hiện tại hoàn thành: plots have been assigned (đã được phân hết). Câu sau \"waiting list\" xác nhận nghĩa đã hết chỗ." },
      { part: 6, passage: "Our technicians will visit your office on Thursday to upgrade the network. The work is expected to take about three hours. During this ___, internet access will be unavailable.", q: "Chọn từ phù hợp ngữ cảnh.", options: ["time", "location", "decision", "price"], answer: "A", explain: "Câu trước nói công việc kéo dài 3 giờ → \"During this time\" (trong khoảng thời gian này) internet bị gián đoạn." },
    ],
  },
  {
    title: 'Part 6 – điền câu vào đoạn',
    category: 'reading',
    lesson: `
## Đặc điểm
Mỗi đoạn Part 6 có **1 câu** chọn trong 4 câu hoàn chỉnh. Đây là dạng khó nhất Part 6 vì cả 4 câu đều đúng ngữ pháp.

## Kiểm tra 3 mối nối
- **Nối với câu TRƯỚC**: câu được chọn có tiếp tục ý câu trước không?
- **Nối với câu SAU**: câu sau có "tham chiếu" ngược về câu được chọn không (this, these, such, it, they, the + danh từ)?
- **Phù hợp chủ đề cả đoạn**: không nói về người / sự việc chưa từng xuất hiện.

## Dấu hiệu mạnh
- **Đại từ & từ chỉ định** trong câu đáp án (this, these, it, they, such, the same) → phải có danh từ được thay thế ở câu ngay trước.
- **Từ nối** đầu câu đáp án (However, In addition, As a result) → phải hợp quan hệ với câu trước.
- **Mạo từ "the"** + danh từ → danh từ đó đã được nhắc ("the event" → trước đó phải có một sự kiện).
- Vị trí **cuối đoạn / cuối e-mail** → thường là câu kết: lời cảm ơn, kêu gọi hành động (Please contact…, We look forward to…), thông tin liên hệ.
- Vị trí **đầu đoạn** → thường là câu giới thiệu mục đích.

## Loại đáp án sai
- Lặp lại từ khóa của đoạn nhưng **sai thông tin** (đoạn nói đóng cửa, câu đáp án nói mở rộng giờ).
- Nhắc **chi tiết mới** không liên quan (giá vé, nhân viên mới) mà câu sau không tiếp tục.
- Câu đúng nghĩa nhưng **sai thì** so với bối cảnh (sự kiện đã diễn ra mà câu nói "will").

## Quy trình 4 bước
- B1. Đọc câu trước & câu sau chỗ trống.
- B2. Gạch chân đại từ / từ nối / "the + N" trong 4 đáp án.
- B3. Thử ghép từng câu, đọc liền 3 câu.
- B4. Nếu còn phân vân: chọn câu **liên kết cả hai phía**, không chỉ một phía.
`,
    questions: [
      { part: 6, passage: EMAIL_SHIPPING, q: 'Chỗ trống (2) – chọn câu phù hợp nhất để kết thúc e-mail.', options: ['Our new catalog features over 300 products.', 'Thank you for your understanding and continued business.', 'The warehouse was built in 1998.', 'Please return the damaged items within 30 days.'], answer: 'B', explain: 'Ngay sau lời xin lỗi về sự bất tiện → câu cảm ơn khách hàng thông cảm là kết thư tự nhiên. Các câu khác đưa thông tin mới không liên quan.' },
      { part: 6, passage: 'We are pleased to announce that Dr. Helen Moss will deliver the keynote address at this year\'s conference. ___ Her talk will focus on sustainable urban design.', q: 'Chọn câu phù hợp.', options: ['The conference will be held in a different city next year.', 'Dr. Moss is a professor of architecture at Lindell University.', 'Registration fees have increased slightly.', 'Lunch will be served in the main hall.'], answer: 'B', explain: 'Câu sau dùng "Her talk" → câu được chọn tiếp tục nói về Dr. Moss (giới thiệu lý lịch) – liên kết cả câu trước và câu sau.' },
      { part: 6, passage: 'Starting next Monday, employees must use their ID cards to enter the parking garage. ___ These will be distributed at the security desk on Friday.', q: 'Chọn câu phù hợp.', options: ['Staff who do not yet have a card will receive a new one.', 'The garage has space for 200 cars.', 'Parking fees will remain the same.', 'Visitors may park on the street.'], answer: 'A', explain: 'Câu sau "These will be distributed" cần danh từ số nhiều có thể phát → thẻ mới cho nhân viên chưa có thẻ.' },
      { part: 6, passage: "Kessler Electronics is pleased to announce the opening of its newest store in downtown Milford. ___ To celebrate, all customers will receive 20 percent off any purchase during the opening week.", q: "Chọn câu phù hợp.", options: ["The store will open its doors on Saturday, April 6.", "Our headquarters are located in Chicago.", "Many customers prefer to shop online.", "The previous store closed due to low sales."], answer: "A", explain: "Câu sau \"To celebrate… during the opening week\" cần câu trước nêu thời điểm khai trương → ngày mở cửa. Các câu khác không nối được với \"opening week\"." },
      { part: 6, passage: "Dear Mr. Lim, I am writing to follow up on the proposal I sent you last week. ___ If you have any questions, please do not hesitate to call me.", q: "Chọn câu phù hợp.", options: ["I have attached a revised version that includes the updated budget.", "Our company was founded thirty years ago.", "The weather has been unusually warm this month.", "I will be on vacation until next year."], answer: "A", explain: "Thư \"follow up on the proposal\" → câu tiếp nói về bản đề xuất (bản sửa kèm ngân sách mới), rồi mới \"If you have any questions\". Câu D mâu thuẫn với \"call me\"." },
    ],
  },
  {
    title: 'Part 7 – chiến lược & các loại văn bản',
    category: 'reading',
    suggestedDay: 15,
    rules: '54 câu, ~55 phút: 29 câu đoạn đơn (10 đoạn), 25 câu đoạn kép / ba (5 bộ).\nĐọc câu hỏi trước → xác định từ khóa → scan văn bản → tìm câu chứa thông tin → so với đáp án đã PARAPHRASE.',
    signals: 'Đáp án đúng hiếm khi lặp nguyên văn văn bản – thường dùng từ đồng nghĩa / diễn đạt khác.',
    example: 'Văn bản: "will be closed for renovations" → Đáp án: "It is being remodeled."',
    lesson: `
## Cấu trúc Part 7
| Phần | Số câu | Thời gian gợi ý |
|---|---|---|
| Đoạn đơn (single passages) – 10 đoạn | 29 câu (147–175) | ~25 phút |
| Đoạn kép (double) – 2 bộ | 10 câu | ~12 phút |
| Đoạn ba (triple) – 3 bộ | 15 câu | ~18 phút |

> Với tổng 75 phút Reading: Part 5 ≈ 10–12 phút, Part 6 ≈ 8 phút, Part 7 ≈ 55 phút. Hết giờ mà chưa xong → tô bừa, không bỏ trống.

## Thứ tự đọc
- **Đọc tiêu đề / loại văn bản** (e-mail, quảng cáo, thông báo…) và người gửi – người nhận.
- **Đọc câu hỏi** (chưa cần đọc đáp án), gạch từ khóa: tên riêng, số, ngày, danh từ đặc biệt.
- **Scan** văn bản tìm từ khóa đó → đọc kỹ 1–2 câu quanh nó.
- Đối chiếu 4 đáp án – đáp án đúng thường **paraphrase**.
- Câu hỏi thường theo **thứ tự xuất hiện** thông tin trong văn bản (trừ câu ý chính & NOT true).

## Các loại văn bản & chỗ chứa thông tin
| Loại | Thông tin hay hỏi | Đọc ở đâu |
|---|---|---|
| E-mail / thư | mục đích viết, yêu cầu người nhận làm gì, đính kèm gì | câu đầu (mục đích), đoạn cuối (yêu cầu: Please…, Could you…) |
| Quảng cáo (sản phẩm / tuyển dụng) | ưu đãi, điều kiện, cách đăng ký / nộp hồ sơ, yêu cầu ứng viên | phần giữa (yêu cầu), cuối (cách liên hệ, hạn chót) |
| Thông báo / memo | thay đổi gì, khi nào, ai bị ảnh hưởng, lý do | câu đầu + ngày tháng |
| Bài báo | ý chính, nhân vật, kế hoạch tương lai | đoạn 1 (ý chính), cuối bài (kế hoạch) |
| Biểu mẫu / hóa đơn / lịch | số liệu, ngày, mục bị thiếu, ghi chú | bảng + phần "Note" / dấu * |
| Tin nhắn / chat | ý định câu nói, ai sẽ làm gì | ngữ cảnh 2–3 tin trước câu được hỏi |
| Trang web | dịch vụ, chính sách, đánh giá | tiêu đề mục, tab |

## Paraphrase – chìa khóa Part 7
Đáp án đúng hầu như luôn nói lại bằng từ khác:
- "will not be open on Monday" → "closed for one day"
- "complimentary" → "free of charge"
- "relocate" → "move to a new location"
- "at least five years of experience" → "extensive experience"
- "purchase" → "buy"; "inexpensive" → "affordable"; "postpone" → "delay"
> Bẫy: đáp án lặp nguyên văn một cụm trong bài nhưng sai chi tiết (ngày, người, số) thường là đáp án SAI.

## Quản lý thời gian
- Không mắc kẹt ở 1 câu quá 1,5 phút: đánh dấu, đoán, làm tiếp.
- Câu hỏi đoạn ba thường có 1–2 câu cần **kết hợp 2 văn bản** – làm các câu "1 văn bản" trước.
`,
    questions: [
      { part: 7, passage: NOTICE_GYM, q: 'What is the purpose of the notice?', options: ['To announce a new swimming class', 'To inform members of a change in hours', 'To advertise a new fitness location', 'To request feedback from members'], answer: 'B', explain: 'Câu đầu: hồ bơi đóng cửa lúc 8 giờ thay vì 10 giờ → thông báo thay đổi giờ.' },
      { part: 7, passage: NOTICE_GYM, q: 'Why is the change being made?', options: ['Because of low attendance', 'Because of staff shortages', 'Because equipment requires maintenance', 'Because the Eastside location is closing'], answer: 'C', explain: '"the pool\'s filtration system will undergo maintenance" → paraphrase: equipment requires maintenance.' },
      { part: 7, passage: AD_JOB, q: 'What is a requirement for the position?', options: ['Fluency in Japanese', 'Availability on weekends', 'A degree in hotel management', 'Experience in housekeeping'], answer: 'B', explain: '"be available to work weekends" là yêu cầu bắt buộc (must). Tiếng Nhật chỉ là "a plus" (điểm cộng).' },
      { part: 7, passage: MEMO, q: "What is the main purpose of the memo?", options: ["To announce new safety training", "To inform staff about a temporary service interruption", "To request volunteers to move materials", "To introduce new facilities staff"], answer: "B", explain: "Câu đầu: thang máy cánh đông ngừng hoạt động 10–14/10 → thông báo gián đoạn tạm thời. \"Mục đích\" gần như luôn nằm ở 1–2 câu đầu." },
      { part: 7, passage: MEMO, q: "What are some employees advised to do?", options: ["Work from home", "Use different elevators", "Arrive early on October 10", "Contact their managers"], answer: "B", explain: "\"encouraged to use the elevators in the west wing\" → paraphrase: use different elevators." },
      { part: 7, passage: MEMO, q: "According to the memo, why should staff call extension 214?", options: ["To report a broken elevator", "To get help moving heavy items", "To reserve a meeting room", "To schedule safety inspections"], answer: "B", explain: "\"Staff who require assistance moving heavy materials… should contact… extension 214\" → nhờ giúp chuyển đồ nặng." },
    ],
  },
  {
    title: 'Part 7 – câu hỏi ý chính & chi tiết',
    category: 'reading',
    suggestedDay: 16,
    rules: 'Ý chính / mục đích: What is the purpose of…, Why was … written → đọc đoạn đầu.\nChi tiết: What / When / Where / How much… → scan từ khóa, đọc câu chứa nó.\nĐáp án đúng = paraphrase, không lặp nguyên văn.',
    signals: 'Câu hỏi có "purpose / mainly / primarily / main topic" → ý chính; có tên riêng, số, ngày → chi tiết.',
    example: 'What is the purpose of the e-mail? → câu "I am writing to…" thường nằm ở đoạn đầu.',
    lesson: `
## Câu hỏi ý chính / mục đích (~10–15%)
Dạng: What is the purpose of the e-mail? / What is the article mainly about? / Why did Ms. Lee write to Mr. Kim?
- Đọc **tiêu đề, dòng Subject, câu đầu**: "I am writing to…", "This is to inform you…", "We are pleased to announce…".
- Bài báo: ý chính ở **đoạn 1**, không phải chi tiết thú vị ở giữa.
- Loại đáp án quá **hẹp** (chỉ một chi tiết) hoặc quá **rộng**.

## Câu hỏi chi tiết (~40%)
Dạng: When will the event begin? / How much does … cost? / Who is Mr. Diaz? / What is included…?
- Gạch **từ khóa không thể paraphrase**: tên riêng, số, ngày, tên sản phẩm.
- Scan tìm từ khóa → đọc **cả câu** chứa nó và câu kế.
- Câu hỏi "Who is …?" → tìm chức danh sau tên, chữ ký cuối thư (Name, Title, Company).

## Câu hỏi yêu cầu / đề nghị / việc tiếp theo
- What is … asked to do? → tìm **Please…, Could you…, You should…, We ask that…** (thường cuối thư).
- What will … probably do next? → câu cuối văn bản (I will send…, Our representative will call…).
- What is enclosed / attached? → "Enclosed is…", "Attached please find…".

## Câu hỏi về người / tổ chức
- Where does … most likely work? → suy từ chức danh, nội dung công việc, tên công ty, địa chỉ e-mail.
- Who most likely is the intended audience? → "Dear valued customers", "All staff", "Members".

## Paraphrase thường gặp
| Văn bản | Đáp án |
|---|---|
| reimburse | pay back |
| be out of stock | unavailable |
| a 20 percent discount | a reduced price |
| relocate the headquarters | move the main office |
| extend the hours | stay open later |
| renovate | remodel / upgrade |
| at no extra charge | free / included |
| hire / recruit | employ / bring on new staff |
| quarterly | every three months |
`,
    questions: [
      { part: 7, passage: AD_JOB, q: 'What is mentioned as a responsibility of the position?', options: ['Training housekeeping staff', 'Responding to guest complaints', 'Making hotel reservations', 'Translating documents'], answer: 'B', explain: '"handle guest complaints" → paraphrase: responding to guest complaints.' },
      { part: 7, passage: AD_JOB, q: 'What are applicants asked to send?', options: ['A completed application form', 'A résumé and references', 'A cover letter and photo', 'Proof of language ability'], answer: 'B', explain: '"send a résumé and two letters of reference" → A résumé and references.' },
      { part: 7, passage: AD_JOB, q: 'What will most likely happen in late May?', options: ['The hotel will open', 'Interviews will take place', 'A new supervisor will start work', 'The hotel will hire eight staff members'], answer: 'B', explain: 'Hạn nộp 15/5, "Interviews will be held the following week" → khoảng cuối tháng 5.' },
      { part: 7, passage: NOTICE_GYM, q: 'What is indicated about the Eastside location?', options: ['It will close at 8 P.M.', 'It is undergoing maintenance', 'Its hours will not change', 'It does not have a pool'], answer: 'C', explain: '"our Eastside location, which will keep its regular hours" → giờ không đổi.' },
      { part: 7, passage: REVIEW, q: "Why did Mr. Ortega stay at the Lakeview Inn?", options: ["He was on vacation", "He was traveling for work", "He was attending a wedding", "He was visiting relatives"], answer: "B", explain: "\"during a business trip\" → paraphrase: traveling for work." },
      { part: 7, passage: REVIEW, q: "What was Mr. Ortega dissatisfied with?", options: ["The size of the room", "The cleanliness of the room", "The restaurant's hours", "The location of the inn"], answer: "C", explain: "\"My only complaint is that the restaurant closes at 9 P.M.\" → giờ mở cửa nhà hàng. Phòng rộng (spacious), sạch (spotless), vị trí thuận tiện đều được khen." },
      { part: 7, passage: REVIEW, q: "What did the front desk staff help Mr. Ortega with?", options: ["Booking a taxi", "Printing documents", "Finding a restaurant", "Changing his room"], answer: "B", explain: "\"extremely helpful when I needed to print documents late at night\" → in tài liệu." },
    ],
  },
  {
    title: 'Part 7 – NOT true, suy luận & từ đồng nghĩa',
    category: 'reading',
    suggestedDay: 20,
    rules: 'NOT true / NOT mentioned: tìm 3 đáp án CÓ trong bài, loại trừ → còn lại là đáp án.\nSuy luận (suggested / implied / most likely): đáp án được bài ủng hộ, không cần nói thẳng nhưng không được "tưởng tượng".\nĐồng nghĩa: thay từ vào câu gốc, chọn nghĩa hợp NGỮ CẢNH.',
    signals: 'Câu hỏi có NOT, indicated, suggested, implied, most likely, "closest in meaning to".',
    example: 'The word "cover" in paragraph 2, line 3, is closest in meaning to → "pay for" (cover the cost)',
    lesson: `
## Câu NOT true / NOT mentioned
Dạng: What is NOT mentioned as…? / What is NOT true about…?
- Tốn thời gian nhất → nên làm **sau** các câu khác cùng đoạn.
- Đối chiếu **từng đáp án** với bài: đánh dấu ✔ khi tìm thấy. Đáp án không tìm thấy hoặc trái với bài là đáp án đúng.
- Thông tin thường **rải rác** khắp văn bản, hay nằm trong danh sách (bullet) hoặc một câu liệt kê.

## Câu suy luận (inference)
Dạng: What is suggested / implied about…? / What can be inferred…? / Who most likely is…? / What is indicated about…?
- Đáp án đúng **được bài ủng hộ trực tiếp** qua 1–2 chi tiết, chỉ là không nói nguyên văn.
- Loại đáp án: có từ khóa của bài nhưng **thêm thông tin** bài không có; quá tuyệt đối (always, only, all, never).
- "indicated" gần như = câu chi tiết (có trong bài, đã paraphrase).

## Câu từ đồng nghĩa
Dạng: The word "X" in paragraph 1, line 2, is closest in meaning to…
- Từ được hỏi thường là **từ nhiều nghĩa**: cover, address, run, carry, issue, term, figure, party, settle, observe, reflect, meet, honor, appreciate.
- **Đọc cả câu**, thay từng đáp án vào → chọn nghĩa hợp ngữ cảnh, KHÔNG chọn nghĩa phổ biến nhất.
| Từ | Ngữ cảnh | Nghĩa đúng |
|---|---|---|
| cover | cover the cost | pay for |
| address | address the issue | deal with |
| run | run a business | manage |
| carry | carry a product | sell / stock |
| issue | the latest issue | edition |
| figures | sales figures | numbers |
| term | contract terms | conditions |
| honor | honor a coupon | accept |
| reflect | prices reflect quality | show |
| party | the party responsible | person / group |

## Câu "ý định của người viết" trong chat
Xem chủ điểm "Part 7 – điền câu & ý định trong tin nhắn".
`,
    questions: [
      { part: 7, passage: AD_JOB, q: 'What is NOT mentioned as a duty or requirement of the job?', options: ['Supervising staff', 'Working on weekends', 'Coordinating with another department', 'Managing the hotel budget'], answer: 'D', explain: 'Bài có: oversee staff (giám sát nhân viên), work weekends, coordinate with housekeeping. Không nhắc đến ngân sách.' },
      { part: 7, passage: NOTICE_GYM, q: 'What is suggested about the maintenance work?', options: ['It will be done on weekends', 'It is expected to last about two months', 'It will be performed at the Eastside location', 'It has already been completed'], answer: 'B', explain: '"every evening for the next two months" → kéo dài khoảng 2 tháng.' },
      { part: 7, passage: 'Our insurance plan will cover the full cost of the repairs, so you will not need to pay anything.', q: 'The word "cover" is closest in meaning to', options: ['hide', 'pay for', 'protect', 'report on'], answer: 'B', explain: '"cover the cost" = chi trả chi phí → pay for.' },
      { part: 7, passage: 'Mr. Daniels was asked to address the concerns raised by employees at the last staff meeting.', q: 'The word "address" is closest in meaning to', options: ['deal with', 'write to', 'locate', 'speak loudly'], answer: 'A', explain: '"address the concerns" = giải quyết các mối lo ngại → deal with.' },
      { part: 7, passage: REVIEW, q: "What is NOT mentioned about the Lakeview Inn?", options: ["Its rooms are large", "It is close to a convention center", "It offers a free airport shuttle", "Its staff are helpful"], answer: "C", explain: "Bài có: spacious (rộng), near the convention center, staff helpful. Không hề nhắc xe đưa đón sân bay → C. Mẹo NOT: dò từng đáp án, gạch 3 cái có trong bài." },
      { part: 7, passage: REVIEW, q: "What can be inferred about Mr. Ortega?", options: ["He often has dinner late in the evening", "He will not stay at the inn again", "He works at the convention center", "He stayed at the inn for a week"], answer: "A", explain: "Nhà hàng đóng 9 giờ \"too early for me since my meetings often ran late\" → suy ra anh ấy thường ăn tối muộn. B sai (vẫn recommend), D sai (3 đêm)." },
      { part: 7, passage: MEMO, q: "The word \"require\" in the memo is closest in meaning to", options: ["need", "order", "demand", "expect"], answer: "A", explain: "\"Staff who require assistance\" = nhân viên cần giúp đỡ → need. \"demand\" (đòi hỏi gắt) và \"order\" (ra lệnh) không hợp ngữ cảnh lịch sự." },
    ],
  },
  {
    title: 'Part 7 – điền câu & ý định trong tin nhắn',
    category: 'reading',
    suggestedDay: 17,
    rules: 'Điền câu: "In which of the positions marked [1]–[4] does the following sentence best belong?" → tìm đại từ / từ nối / "the + N" trong câu cho sẵn, đặt vào vị trí liên kết được cả trước & sau.\nÝ định trong chat: đọc 2–3 tin nhắn TRƯỚC câu được hỏi; nghĩa đen thường không phải đáp án.',
    signals: 'Câu hỏi có [1] [2] [3] [4] hoặc "At 10:08 A.M., what does Ms. Wu most likely mean when she writes, …?"',
    example: '"You\'re a lifesaver." → Cô ấy biết ơn vì được giúp kịp lúc.',
    lesson: `
## Câu chèn câu (sentence insertion)
Dạng: In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?
- Đọc **câu cho sẵn trước**, gạch chân: đại từ (this, these, it, they, such), từ nối (however, also, as a result), "the + N", từ chỉ thời gian (then, after that).
- Từ đó đoán **câu trước** phải nói gì → tìm trong bài.
- Thử đặt vào từng vị trí, đọc liền câu trước – câu chèn – câu sau.
- Thường **1 câu hỏi / đoạn có vị trí đánh dấu**, nên làm cuối cùng sau khi đã nắm nội dung bài.

✔ Câu cho sẵn: "**These** include a fitness center and a rooftop pool." → câu trước phải nhắc đến các tiện ích (amenities / facilities).

## Câu hỏi ý định trong tin nhắn (text message / online chat)
Dạng: At 10:08 A.M., what does Ms. Wu most likely mean when she writes, "You're a lifesaver"?
- Đọc **ngữ cảnh trước** câu được trích (2–3 tin), và câu trả lời **sau** nó.
- Câu trích thường là thành ngữ / câu ngắn: "I'm on it." (tôi làm ngay), "That works for me." (đồng ý), "Not there." (không tìm thấy), "Tell me about it." (tôi đồng ý), "I'll take care of it.", "Go ahead.", "No problem.", "Sounds good.", "I wish I could." (tiếc là không thể).
- Đáp án đúng nói **ý định / chức năng** (đồng ý, từ chối, đề nghị giúp, xác nhận), không dịch nghĩa đen.

## Một số câu trích hay gặp
| Câu | Ý định |
|---|---|
| I'm on it. / I'll handle it. | nhận làm ngay |
| That works for me. / Sounds good. | đồng ý với đề xuất |
| I wish I could. | từ chối lịch sự |
| You read my mind. | đồng ý, đang định đề xuất điều đó |
| It's not up to me. | không có quyền quyết định |
| Let me check. | sẽ kiểm tra thông tin |
| Don't mention it. | đáp lại lời cảm ơn |
| I'm afraid not. | trả lời không (lịch sự) |
`,
    questions: [
      { part: 7, passage: CHAT, q: 'At 10:05 A.M., what does Ms. Wu most likely mean when she writes, "Not there"?', options: ['She cannot find Conference Room B', 'The remote is not in the drawer', 'The client has not arrived', 'She will not attend the presentation'], answer: 'B', explain: 'Tin trước: Marco bảo kiểm tra ngăn kéo phòng họp B → "Not there" = điều khiển không có trong ngăn kéo.' },
      { part: 7, passage: CHAT, q: 'At 10:08 A.M., what does Ms. Wu most likely mean when she writes, "You\'re a lifesaver"?', options: ['She is grateful for Ms. Park\'s quick help', 'She thinks Ms. Park should lead the presentation', 'She is worried about the client', 'She wants Ms. Park to attend a training session'], answer: 'A', explain: 'Lena vừa nói sẽ mang điều khiển tới ngay trước buổi thuyết trình → Dana cảm ơn vì được giúp kịp lúc.' },
      { part: 7, passage: 'The Riverside Mall will undergo major renovations this year. [1] The project will add 40 new stores. [2] The food court will also be expanded. [3] During construction, the north parking lot will be closed. [4]', q: 'In which position does the following sentence best belong? "Shoppers are advised to use the south entrance instead."', options: ['[1]', '[2]', '[3]', '[4]'], answer: 'D', explain: 'Câu chèn khuyên dùng lối vào phía nam "thay vào đó" → phải đứng ngay sau câu nói bãi đỗ xe phía bắc bị đóng → vị trí [4].' },
      { part: 7, passage: "Kim Soo-ah [2:14 P.M.]: The printer on our floor is jammed again.\nRob Fischer [2:15 P.M.]: I need to print 50 copies of the sales report by 3.\nKim Soo-ah [2:16 P.M.]: The one on the fourth floor works fine.\nRob Fischer [2:17 P.M.]: Good idea. I'll head up there now.\nKim Soo-ah [2:18 P.M.]: I'll call the technician about ours.", q: "At 2:16 P.M., what does Ms. Kim most likely mean when she writes, \"The one on the fourth floor works fine\"?", options: ["She recently repaired a printer", "Mr. Fischer can use another printer", "The sales report has been printed", "The technician is on the fourth floor"], answer: "B", explain: "Rob cần in gấp mà máy tầng mình kẹt → Kim gợi ý dùng máy tầng 4; Rob đáp \"Good idea. I'll head up there\" xác nhận. Mẹo: đọc tin TRƯỚC và SAU câu được hỏi." },
      { part: 7, passage: "Greenleaf Bakery has been serving the town of Ashford for more than 40 years. [1] Founded by Maria Costa in 1982, it began as a small shop selling only bread. [2] Today, the bakery offers over 100 products, including cakes, pastries, and sandwiches. [3] Ms. Costa's granddaughter now manages the business. [4]", q: "In which position does the following sentence best belong? \"Its menu has grown considerably since then.\"", options: ["[1]", "[2]", "[3]", "[4]"], answer: "B", explain: "\"since then\" chỉ về thời điểm thành lập 1982, và \"has grown\" dẫn tới câu \"Today… over 100 products\" → đứng ở [2], giữa câu nói về khởi đầu và câu nói về hiện tại." },
      { part: 7, passage: "Ana Lopez [9:30 A.M.]: Did the shipment from Norland Supplies arrive?\nTom Reyes [9:31 A.M.]: Only half of it. The rest is on back order.\nAna Lopez [9:32 A.M.]: That's a problem. We promised the client the full order by Friday.\nTom Reyes [9:34 A.M.]: I'll see what I can do.", q: "At 9:34 A.M., what does Mr. Reyes most likely mean when he writes, \"I'll see what I can do\"?", options: ["He will try to find a solution", "He will cancel the client's order", "He thinks the shipment is complete", "He will check the delivery address"], answer: "A", explain: "Ana nói có vấn đề vì đã hứa giao đủ hàng thứ Sáu → \"I'll see what I can do\" = tôi sẽ cố tìm cách giải quyết." },
    ],
  },
  {
    title: 'Part 7 – đoạn kép & đoạn ba',
    category: 'reading',
    suggestedDay: 18,
    rules: '5 câu / bộ. Thường 1–2 câu cần KẾT HỢP thông tin từ 2 văn bản (vd: giá ở văn bản 1 + số lượng ở văn bản 2).\nLàm theo thứ tự: câu chỉ hỏi về 1 văn bản trước, câu kết hợp sau.',
    signals: 'Câu hỏi nhắc thông tin ở văn bản này nhưng đáp án phụ thuộc điều kiện / bảng ở văn bản khác.',
    example: 'E-mail 1: giảm 10% cho nhóm từ 50 người · E-mail 2: 55 khách → khách được giảm giá.',
    lesson: `
## Cấu trúc
- **Đoạn kép**: 2 bộ × 5 câu (176–185). **Đoạn ba**: 3 bộ × 5 câu (186–200).
- Kết hợp thường gặp: e-mail + e-mail trả lời; quảng cáo + đơn hàng; lịch trình + e-mail thay đổi; bài báo + đánh giá; thông báo + biểu mẫu + e-mail.

## Phân loại 5 câu hỏi
- 2–3 câu chỉ cần **1 văn bản** (thường câu 1 hỏi văn bản 1, câu cuối hỏi văn bản cuối).
- 1–2 câu **kết hợp (cross-reference)**: đáp án nằm ở văn bản A nhưng điều kiện / chi tiết để chọn nằm ở văn bản B.

## Dấu hiệu câu kết hợp
- Câu hỏi về **giá, giảm giá, phí** khi một văn bản có bảng giá / điều kiện, văn bản kia có số lượng / ngày.
- Câu hỏi về **lịch / phòng / người phụ trách** khi một văn bản có lịch, văn bản kia nói thay đổi.
- Câu hỏi "What is probably true about…" nhắc tên người xuất hiện ở cả 2 văn bản.

## Quy trình
- Đọc **loại văn bản + người gửi / nhận + ngày** của cả 2–3 văn bản trước (mất ~20 giây).
- Làm câu 1 văn bản trước.
- Câu kết hợp: tìm thông tin ở văn bản được nhắc trong câu hỏi, rồi **tra điều kiện** ở văn bản kia (bảng, chú thích *, chính sách).

## Bẫy thường gặp
- Đáp án đúng với văn bản 1 nhưng **đã bị thay đổi** ở văn bản 2 (số khách tăng, lịch dời).
- Chú thích nhỏ trong bảng / biểu mẫu (* chỉ áp dụng cho thành viên, ** không gồm thuế).
- Ngày trong e-mail sau so với hạn chót trong e-mail trước (gửi trễ hạn?).
`,
    questions: [
      { part: 7, passage: DOUBLE, q: 'What is the purpose of the first e-mail?', options: ['To confirm details of a catering order', 'To advertise a new lunch menu', 'To request payment for a past event', 'To invite Ms. Mendel to a retirement party'], answer: 'A', explain: 'E-mail 1 cảm ơn khách chọn dịch vụ, nhắc lại số khách, giá và hạn xác nhận → xác nhận chi tiết đơn đặt tiệc.' },
      { part: 7, passage: DOUBLE, q: 'What will Ms. Mendel\'s company most likely receive?', options: ['A free dessert', 'A 10 percent discount', 'Lunch for 40 guests', 'An earlier delivery time'], answer: 'B', explain: 'Câu kết hợp: E-mail 1 – nhóm từ 50 người được giảm 10%; E-mail 2 – nay có 55 khách → được giảm 10%.' },
      { part: 7, passage: DOUBLE, q: 'What is indicated about Ms. Mendel\'s confirmation?', options: ['It was sent after the deadline', 'It was sent before the deadline', 'It changed the date of the party', 'It canceled the order'], answer: 'B', explain: 'Hạn xác nhận 13/6 (e-mail 1), e-mail 2 gửi ngày 12/6 → trước hạn.' },
      { part: 7, passage: DOUBLE, q: 'What does Ms. Mendel ask Mr. Okafor to do?', options: ['Reduce the price per person', 'Send staff early to prepare', 'Bring extra chairs', 'Change the menu'], answer: 'B', explain: '"could your staff arrive by 11:00 A.M. to set up?" → đến sớm để chuẩn bị.' },
      { part: 7, passage: DOUBLE, q: "How many guests will most likely attend the event?", options: ["40", "50", "55", "60"], answer: "C", explain: "E-mail 2 cập nhật con số mới 55 khách (thay số ban đầu ở e-mail 1). Đoạn kép: luôn lấy thông tin MỚI NHẤT khi 2 văn bản khác nhau." },
    ],
  },
];
