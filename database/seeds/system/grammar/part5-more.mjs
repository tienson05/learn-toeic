/**
 * Bài học & câu luyện – ngữ pháp Part 5 (phần 2: buổi 8–10 và chủ điểm bổ sung).
 * Chủ điểm mới có thêm rules / signals / example (tóm tắt) + suggestedDay.
 */
export default [
  {
    title: 'Mệnh đề quan hệ',
    category: 'grammar',
    lesson: `
## Chức năng
Mệnh đề quan hệ (MĐQH) bổ nghĩa cho danh từ đứng ngay trước nó. Trong TOEIC, chỗ trống thường nằm **ngay sau một danh từ** và theo sau là một mệnh đề **thiếu chủ ngữ hoặc thiếu tân ngữ**.

## Đại từ / trạng từ quan hệ
| Từ | Thay cho | Vai trò | Ví dụ |
|---|---|---|---|
| who | người | chủ ngữ | Employees **who** wish to attend… |
| whom | người | tân ngữ (sau đó có S + V) | the candidate **whom** we interviewed |
| which | vật / cả mệnh đề | chủ ngữ hoặc tân ngữ | the report **which** was published |
| that | người / vật | chủ ngữ hoặc tân ngữ (không sau dấu phẩy, không sau giới từ) | the product **that** sold best |
| whose | sở hữu (người / vật) | **whose + N** | a company **whose** headquarters are in Paris |
| where | nơi chốn (= in/at which) | + mệnh đề đủ S + V + O | the office **where** I work |
| when | thời gian (= on/in which) | + mệnh đề đủ | the day **when** the store opens |

## Cách chọn nhanh
- Sau chỗ trống là **động từ** → who (người) / which, that (vật).
- Sau chỗ trống là **S + V** (thiếu tân ngữ) → whom / which / that (hoặc bỏ trống).
- Sau chỗ trống là **danh từ** rồi mới đến động từ → **whose**.
- Sau chỗ trống là **mệnh đề đầy đủ** → where / when (hoặc giới từ + which).
- Sau dấu phẩy → **không dùng that**: The CEO, **who** founded the firm, …
- Sau giới từ → **whom / which**: the person **to whom** you spoke; the hotel **at which** we stayed.

## Mệnh đề quan hệ rút gọn (rất hay ra)
- Chủ động → **V-ing**: Passengers **traveling** (= who travel) abroad must show passports.
- Bị động → **V3**: The documents **attached** (= which are attached) to this e-mail…
- Sau the first / the last / the only + N → **to V**: She was the first employee **to receive** the award.
✔ All items **purchased** online can be returned. ✘ All items purchasing online…

## Đại từ bất định + of whom / of which
Most **of whom**, some **of which**, all **of which**, none **of whom**: We received 50 applications, **most of which** were excellent.

## Phân biệt what và which / that
**what** = the thing(s) that, KHÔNG có danh từ đứng trước: This is **what** we need. ✘ the thing what.

> Mẹo: chỗ trống sau danh từ chỉ người + động từ chia thì → who. Thấy "danh từ + ___ + danh từ + động từ" → whose.
`,
    questions: [
      { q: 'Employees ___ wish to attend the training session should contact Ms. Kim.', options: ['who', 'whom', 'whose', 'which'], answer: 'A', explain: 'Thay cho người, sau chỗ trống là động từ "wish" (thiếu chủ ngữ) → who.' },
      { q: 'We partnered with a firm ___ designs have won several international awards.', options: ['who', 'which', 'whose', 'that'], answer: 'C', explain: 'Sau chỗ trống là danh từ "designs" + động từ → sở hữu whose.' },
      { q: 'The documents ___ to this e-mail contain the revised contract terms.', options: ['attach', 'attaching', 'attached', 'are attached'], answer: 'C', explain: 'MĐQH rút gọn bị động (which are attached) → attached. Động từ chính của câu là "contain".' },
      { q: 'The conference center, ___ was renovated last year, can host up to 2,000 guests.', options: ['that', 'which', 'where', 'what'], answer: 'B', explain: 'Sau dấu phẩy không dùng that; thay cho vật, làm chủ ngữ → which.' },
      { q: 'The firm received over 200 applications, most of ___ came from recent graduates.', options: ['them', 'which', 'whom', 'whose'], answer: 'B', explain: '"most of which" thay cho "applications" (vật) để nối 2 mệnh đề. "them" không nối được mệnh đề.' },
      { q: 'This is the hotel ___ the annual sales conference will be held.', options: ['which', 'where', 'whose', 'what'], answer: 'B', explain: 'Sau chỗ trống là mệnh đề đầy đủ (bị động, không thiếu thành phần), chỉ nơi chốn → where.' },
    ],
  },
  {
    title: 'Câu điều kiện',
    category: 'grammar',
    lesson: `
## Ba loại cơ bản
| Loại | Ý nghĩa | Mệnh đề If | Mệnh đề chính |
|---|---|---|---|
| 0 | Sự thật, quy trình | If + HTĐ | HTĐ |
| 1 | Có thể xảy ra (tương lai) | If + HTĐ | will / can / may / câu mệnh lệnh |
| 2 | Không có thật ở hiện tại | If + QKĐ (were cho mọi ngôi) | would / could + V |
| 3 | Không có thật ở quá khứ | If + had V3 | would / could have V3 |

✔ If you **have** any questions, please **contact** us. (loại 1, mệnh lệnh – rất hay gặp trong e-mail)
✔ If we **had** more staff, we **would open** on Sundays. (loại 2)
✔ If the shipment **had arrived** earlier, we **would have met** the deadline. (loại 3)

## Đảo ngữ (bỏ If – rất hay ra Part 5)
- Loại 1: **Should** + S + V → **Should** you have any questions, please call us.
- Loại 2: **Were** + S + to V / adj / N → **Were** the price lower, we would buy it.
- Loại 3: **Had** + S + V3 → **Had** we known about the delay, we would have rescheduled.
Thấy chỗ trống đầu câu, sau là S + V nguyên mẫu, câu không có If → **Should**.

## Từ thay thế If
- **unless** = if … not: Unless you register by Friday, you cannot attend.
- **provided (that) / providing (that) / as long as / on condition that** = miễn là
- **in case** = phòng khi; **in the event that** = trong trường hợp
- **otherwise** = nếu không thì (trạng từ, đứng đầu mệnh đề thứ hai)
- **without / but for** + N = nếu không có

## Lưu ý
- Không dùng **will** trong mệnh đề If (trừ khi mang nghĩa sẵn lòng).
- **If** + mệnh đề; **in case of / in the event of** + danh từ.
- **whether** (liệu… hay không) khác if: Please confirm **whether** you will attend.
`,
    questions: [
      { q: '___ you require further assistance, please contact our customer service team.', options: ['Should', 'Had', 'Were', 'Unless'], answer: 'A', explain: 'Đảo ngữ điều kiện loại 1: Should + S + V nguyên mẫu (require).' },
      { q: 'If the marketing budget ___ approved, the campaign will launch in May.', options: ['is', 'will be', 'would be', 'had been'], answer: 'A', explain: 'Mệnh đề chính "will launch" → loại 1, mệnh đề If dùng hiện tại đơn: is approved.' },
      { q: '___ we known about the road closure, we would have taken another route.', options: ['If', 'Should', 'Had', 'Were'], answer: 'C', explain: 'Đảo ngữ loại 3: Had + S + V3 (known), mệnh đề chính would have taken.' },
      { q: 'Tickets will not be refunded ___ the event is canceled by the organizer.', options: ['unless', 'if not', 'otherwise', 'without'], answer: 'A', explain: '"unless" = trừ khi, theo sau là mệnh đề.' },
      { q: 'If the company had more warehouse space, it ___ larger orders.', options: ['accepts', 'will accept', 'would accept', 'would have accepted'], answer: 'C', explain: 'If + QKĐ (had) → loại 2, mệnh đề chính would + V.' },
    ],
  },
  {
    title: 'So sánh',
    category: 'grammar',
    lesson: `
## Ba dạng so sánh
| Dạng | Tính từ ngắn | Tính từ dài | Dấu hiệu |
|---|---|---|---|
| Ngang bằng | as fast as | as efficient as | as … as, the same (N) as |
| Hơn | faster than | more efficient than | than |
| Nhất | the fastest | the most efficient | the, of/in/among…, ever, yet, to date, one of the |

Bất quy tắc: good/well → better → the best; bad/badly → worse → the worst; far → farther/further → the farthest/furthest; little → less → the least; many/much → more → the most.

## Dấu hiệu chọn đáp án
- Có **than** → so sánh hơn (more / -er / less).
- Có **the** + chỗ trống + N / **of all**, **in the region**, **ever**, **one of the** → so sánh nhất.
- **as ___ as** → giữ nguyên dạng gốc (tính từ hoặc trạng từ tùy vị trí): as **quickly** as possible (bổ nghĩa động từ).

## Từ nhấn mạnh so sánh (rất hay ra)
- So sánh hơn: **much, far, even, still, a lot, significantly, considerably, slightly, a little** + -er/more. ✘ very cheaper
- So sánh nhất: **by far** the best, **the very** best, **easily** the largest.
- Ngang bằng: **just** as, **nearly / almost** as, **twice / three times** as … as.

## Cấu trúc đặc biệt
- **The + so sánh hơn …, the + so sánh hơn**: The earlier you book, the cheaper the fare.
- **one of the + so sánh nhất + N số nhiều**: one of the **largest** companies.
- **more and more / increasingly** + adj.
- **prefer A to B**, **superior to**, **inferior to**, **senior / junior to** (không dùng than).
- Trạng từ so sánh: work **more efficiently**, arrive **earlier than** expected.
- **than expected / than ever / than usual / than before** – rút gọn hay gặp.

> Bẫy: chọn dạng TÍNH TỪ hay TRẠNG TỪ trước, rồi mới chọn mức so sánh. "The new printer works ___ than the old one" → trạng từ (works) + hơn → more quickly.
`,
    questions: [
      { q: 'The new model is ___ lighter than the previous version, weighing only 1.2 kilograms.', options: ['very', 'much', 'most', 'more'], answer: 'B', explain: 'Nhấn mạnh so sánh hơn (lighter than) dùng much/far/even, không dùng very.' },
      { q: 'Grandview Hotel is one of the ___ hotels in the downtown area.', options: ['popular', 'more popular', 'most popular', 'popularity'], answer: 'C', explain: '"one of the + so sánh nhất + N số nhiều" → most popular.' },
      { q: 'Please respond to customer inquiries as ___ as possible.', options: ['prompt', 'promptly', 'more prompt', 'promptness'], answer: 'B', explain: 'as … as bổ nghĩa cho động từ "respond" → trạng từ promptly.' },
      { q: 'This year\'s conference attracted ___ participants than last year\'s event.', options: ['many', 'most', 'more', 'much'], answer: 'C', explain: 'Có "than" → so sánh hơn more (participants đếm được).' },
      { q: 'The ___ you submit your application, the sooner you will receive a response.', options: ['early', 'earlier', 'earliest', 'more early'], answer: 'B', explain: 'Cấu trúc "The + so sánh hơn …, the + so sánh hơn" → earlier.' },
    ],
  },
  {
    title: 'Từ vựng & collocation',
    category: 'grammar',
    lesson: `
## Dạng câu từ vựng
4 đáp án **cùng loại từ, khác nghĩa** (vd 4 động từ). Không thể giải bằng vị trí → phải hiểu nghĩa và **từ đi kèm** (collocation). Chiếm khoảng 1/3 Part 5 và là dạng khó nhất.

## Chiến lược
- Tìm **từ khóa đi kèm** ngay trước / sau chỗ trống: giới từ (comply **with**), tân ngữ (**meet** a deadline), danh từ (**place** an order).
- Loại đáp án sai cấu trúc: động từ nội / ngoại, có đi được với giới từ trong câu không.
- Không chắc → chọn từ "kinh doanh" nhất, hợp ngữ cảnh văn phòng.

## Cụm động từ + danh từ hay gặp
| Động từ | Danh từ đi kèm |
|---|---|
| make | a decision, a reservation, a payment, a profit, an effort, changes, an appointment, a presentation |
| take | effect, place, part in, measures/steps, responsibility, advantage of, inventory |
| meet | a deadline, demand, expectations, requirements, needs, a goal |
| place | an order, an advertisement, emphasis on |
| conduct | a survey, research, an interview, an inspection, an audit |
| reach | an agreement, a decision, a goal, a conclusion |
| raise | funds, prices, awareness, concerns |
| submit | an application, a proposal, a report |
| launch | a product, a campaign |
| file | a complaint, a claim, a report |
| address | an issue, a problem, a concern |
| implement | a policy, a plan, changes |
| extend | a deadline, an invitation, a contract |
| renew | a contract, a subscription, a membership |

## Tính từ + danh từ / giới từ hay gặp
- **due to** / **due** (đến hạn): The payment is due on May 1.
- **subject to** change / approval; **eligible for**; **responsible for**; **liable for**; **compatible with**; **consistent with**; **aware of**; **capable of**; **familiar with**; **available to** someone / **for** something.
- **competitive** salary / price; **extensive** experience; **valid** ID / ticket; **complimentary** breakfast (miễn phí); **mandatory** training; **tentative** schedule (tạm thời); **prompt** response; **considerable** amount; **outstanding** balance (chưa thanh toán).

## Trạng từ hay gặp
**approximately / nearly / roughly** + số; **highly** recommended / qualified / competitive; **fully** booked / refundable; **temporarily** closed / unavailable; **promptly** at 9 A.M.; **shortly** after / before; **previously** scheduled; **tentatively** scheduled; **exclusively** for members; **separately**; **accordingly**.

## Cặp dễ nhầm
- **affect** (v) / **effect** (n); **lend** / **borrow**; **rise** (nội) / **raise** (ngoại); **remind** sb of / **remember**; **say** / **tell** sb; **expect** / **anticipate** (+ V-ing); **accept** / **except**; **personal** / **personnel** (nhân sự); **economic** / **economical** (tiết kiệm); **considerate** / **considerable**; **reliable** / **reliant on**.
`,
    questions: [
      { q: 'The revised travel policy will ___ effect on the first of next month.', options: ['make', 'take', 'do', 'have'], answer: 'B', explain: 'Cụm cố định "take effect" = có hiệu lực.' },
      { q: 'To ___ the growing demand, the factory added a second production shift.', options: ['reach', 'meet', 'fill', 'gain'], answer: 'B', explain: '"meet demand" = đáp ứng nhu cầu.' },
      { q: 'Prices listed in the catalog are ___ to change without notice.', options: ['subject', 'likely', 'possible', 'responsible'], answer: 'A', explain: '"be subject to change" = có thể thay đổi.' },
      { q: 'Guests staying at the resort receive a ___ breakfast each morning.', options: ['complimentary', 'complementary', 'compliant', 'competitive'], answer: 'A', explain: '"complimentary" = miễn phí (đi kèm). "complementary" = bổ sung cho nhau.' },
      { q: 'The research team will ___ a survey to measure customer satisfaction.', options: ['conduct', 'perform', 'proceed', 'operate'], answer: 'A', explain: 'Collocation "conduct a survey".' },
      { q: 'The museum will be ___ closed while the east wing is being renovated.', options: ['temporarily', 'shortly', 'previously', 'promptly'], answer: 'A', explain: '"temporarily closed" = tạm đóng cửa, hợp nghĩa với "while … being renovated".' },
    ],
  },
  {
    title: 'Phân từ làm tính từ (V-ing / V3)',
    category: 'grammar',
    lesson: `
## Quy tắc
Khi chỗ trống bổ nghĩa cho danh từ và đáp án có cả **V-ing** và **V3**, hỏi: danh từ đó **tự gây ra / thực hiện** hành động (→ V-ing) hay **bị / được** tác động (→ V3)?

| V-ing (chủ động, gây ra) | V3 (bị động, chịu tác động) |
|---|---|
| an **exciting** opportunity (cơ hội gây hứng thú) | **excited** employees (nhân viên cảm thấy hào hứng) |
| the **remaining** items (những món còn lại) | a **revised** schedule (lịch đã được sửa) |
| a **growing** number of… | the **attached** file (tệp được đính kèm) |
| **leading** companies (hàng đầu) | **qualified** candidates (đủ năng lực) |
| **existing** customers (hiện có) | **detailed** instructions (chi tiết) |
| **rising** costs | **limited** seating (số ghế có hạn) |
| **demanding** job (đòi hỏi cao) | **experienced** staff (có kinh nghiệm) |
| **promising** results (đầy hứa hẹn) | **damaged** goods (bị hỏng) |
| **missing** documents (bị thiếu) | **reserved** seats (đã được đặt) |
| **challenging** task | **completed** forms (đã điền xong) |
| **lasting** impression | **dedicated** team (tận tụy) |
| **upcoming** event | **preferred** supplier (được ưa chuộng) |

## Cảm xúc
- Vật / sự việc gây cảm xúc → **-ing**: The results were **disappointing**.
- Người cảm thấy → **-ed**: Investors were **disappointed** with the results.
Cặp hay ra: interesting/interested, satisfying/satisfied, confusing/confused, surprising/surprised, encouraging/encouraged, overwhelming/overwhelmed.

## Phân từ đứng sau danh từ (rút gọn mệnh đề quan hệ)
- The person **responsible** / the items **listed** below / the products **shown** in the catalog / employees **working** overtime.

## Cụm phân từ đầu câu
- Chủ ngữ của câu chính là người làm → **V-ing**: **Founded** in 1990, the company… (công ty được thành lập → V3); **Using** the new software, staff can… (staff dùng → V-ing).
`,
    questions: [
      { q: 'Please review the ___ schedule and confirm your availability by Thursday.', options: ['revise', 'revising', 'revised', 'revision'], answer: 'C', explain: 'Lịch "được sửa đổi" → V3 revised.' },
      { q: 'Only ___ candidates with at least five years of experience will be interviewed.', options: ['qualify', 'qualifying', 'qualified', 'qualification'], answer: 'C', explain: '"qualified candidates" = ứng viên đủ năng lực (tính từ V3).' },
      { q: 'The sales figures for the third quarter were quite ___.', options: ['encourage', 'encouraged', 'encouraging', 'encouragement'], answer: 'C', explain: 'Số liệu gây cảm giác khích lệ (vật gây cảm xúc) → encouraging.' },
      { q: 'Due to ___ costs, the restaurant has raised its menu prices.', options: ['rise', 'rising', 'risen', 'raised'], answer: 'B', explain: '"rise" là nội động từ, chi phí tự tăng → rising costs.' },
      { q: '___ in 1985, Halvorsen Shipping now operates in over 40 countries.', options: ['Founding', 'Founded', 'To found', 'Founder'], answer: 'B', explain: 'Chủ ngữ "Halvorsen Shipping" được thành lập → cụm phân từ bị động Founded.' },
    ],
  },

  // ===================== Chủ điểm bổ sung =====================
  {
    title: 'Danh từ đếm được & lượng từ',
    category: 'grammar',
    suggestedDay: 10,
    rules: 'Đếm được: a/an, many, few, a few, several, a number of, each/every (+ N số ít).\nKhông đếm được: much, little, a little, an amount of, a great deal of.\nCả hai: some, any, a lot of, all, most, no, plenty of.',
    signals: 'Đáp án là các lượng từ hoặc N số ít / số nhiều; xem danh từ sau chỗ trống đếm được hay không.',
    example: '___ employee must wear a badge. → Every',
    lesson: `
## Danh từ không đếm được hay gặp trong TOEIC
**information, equipment, furniture, luggage / baggage, advice, feedback, research, machinery, merchandise, clothing, software, access, permission, assistance, knowledge, traffic, mail, staff (tập thể), money, funding, stationery**.
- Không có a/an, không thêm -s: ✘ an information, ✘ equipments
- Đếm bằng: a **piece** of advice, an **item** of clothing, a **set** of equipment.

## Danh từ đếm được dễ nhầm (cần a/an hoặc số nhiều)
a **permit** (giấy phép), a **receipt**, an **estimate** (bản báo giá), a **purchase**, a **refund**, a **discount**, a **certificate**, a **complaint**, a **delay**, an **increase**, a **suggestion**, a **job** (≠ work – không đếm được).

## Lượng từ
| Lượng từ | Đi với |
|---|---|
| each, every, another, either, neither | N đếm được **số ít** |
| many, few, a few, several, both, a number of, various, numerous, a variety of | N đếm được **số nhiều** |
| much, little, a little, an amount of, a great deal of | N **không đếm được** |
| some, any, a lot of, lots of, plenty of, all, most, no, more | cả số nhiều và không đếm được |

## few / a few – little / a little
- **a few / a little** = một vài, một ít (đủ dùng – nghĩa tích cực)
- **few / little** = rất ít, hầu như không (nghĩa tiêu cực)
✔ We still have **a few** seats left. ✔ There is **little** time remaining.

## all / most / some + of
- **most employees** (nói chung) / **most of the employees** (cụ thể – phải có the / this / my… trước danh từ).
✘ most of employees
- **almost all** (gần như tất cả) – almost là trạng từ: ✘ almost employees → ✔ almost all employees / most employees.

## every / each / all
- **every** + N số ít (không đứng một mình): every **department**.
- **each** + N số ít, hoặc **each of the** + N số nhiều, hoặc đứng cuối: The tickets cost $10 **each**.
- **every + số + N số nhiều**: every **three months** (cứ 3 tháng một lần).

## Mạo từ a/an/the
- **a** + âm phụ âm (a **u**niversity, a **E**uropean), **an** + âm nguyên âm (an **h**our, an **M**BA).
- **the**: đã xác định, duy nhất, so sánh nhất, số thứ tự (the first), the + tên tổ chức / khách sạn / tàu.
`,
    questions: [
      { q: 'The new hires received ___ useful advice from their mentors during orientation.', options: ['many', 'a few', 'a lot of', 'several'], answer: 'C', explain: '"advice" không đếm được → không dùng many/a few/several; a lot of dùng được.' },
      { q: '___ department must submit its budget proposal by the end of the week.', options: ['All', 'Every', 'Most', 'Many'], answer: 'B', explain: 'Danh từ số ít "department" + động từ số ít "must…its" → Every.' },
      { q: 'Unfortunately, there is ___ time left to revise the presentation before the meeting.', options: ['few', 'little', 'a few', 'many'], answer: 'B', explain: '"time" không đếm được; nghĩa tiêu cực (hầu như không còn) → little.' },
      { q: 'Please make sure all of the ___ is turned off before you leave the laboratory.', options: ['equipment', 'equipments', 'equip', 'equipping'], answer: 'A', explain: '"equipment" không đếm được, không thêm -s; động từ "is" số ít.' },
      { q: '___ of the participants have said that the workshop was very informative.', options: ['Almost', 'Most', 'Every', 'Each'], answer: 'B', explain: '"Most of the + N số nhiều" + động từ số nhiều "have". Almost là trạng từ (cần "almost all"); Every không đi với "of"; Each of cần động từ số ít (has).' },
    ],
  },
  {
    title: 'Động từ khuyết thiếu',
    category: 'grammar',
    suggestedDay: 6,
    rules: 'Modal + V nguyên mẫu (không to, không chia).\nmust / have to: bắt buộc · should / ought to: nên · may / might / could: có thể · can / be able to: khả năng.\nModal + have V3: phỏng đoán / tiếc nuối về quá khứ.',
    signals: 'Sau will, can, must, should, may… chỗ trống là V nguyên mẫu (hoặc be + V3 nếu bị động).',
    example: 'Visitors must ___ at the front desk. → register',
    lesson: `
## Quy tắc ngữ pháp
- Modal + **V nguyên mẫu**: must **submit**, should **contact**, may **experience**.
- Bị động: modal + **be + V3**: must **be submitted**.
- Hoàn thành: modal + **have + V3**: should **have arrived**.
- Không chia theo ngôi, không thêm -s, không đi với to (trừ ought to, have to, be able to, need to).

## Nghĩa
| Modal | Nghĩa | Ví dụ |
|---|---|---|
| must / have to | bắt buộc | All staff **must** complete the training. |
| must not (mustn't) | cấm | You **must not** share your password. |
| don't have to / need not | không cần | You **don't have to** bring a laptop. |
| should / ought to | nên, lời khuyên | You **should** arrive early. |
| had better | tốt hơn hết là | We **had better** leave now. |
| can / be able to | có thể (khả năng), được phép | The room **can** hold 200 people. |
| may / might / could | có thể (khả năng xảy ra) | Passengers **may** experience delays. |
| will / would | sẽ / lời đề nghị lịch sự | **Would** you mind…? |

## Modal + have V3 (quá khứ)
- **should have V3**: lẽ ra nên (nhưng không làm).
- **must have V3**: chắc hẳn đã.
- **could / might have V3**: có lẽ đã.
- **need not have V3**: lẽ ra không cần.
✔ The package **should have arrived** yesterday.

## Cấu trúc đi kèm hay gặp
- **be required / supposed / expected / allowed to** + V (gần nghĩa modal).
- **be likely to** + V (có khả năng).
- **would like** + to V; **would rather** + V.

> Mẹo: thấy will/can/must/should… ngay trước chỗ trống → loại hết V-ing, V-ed, to V, chỉ chọn V nguyên mẫu (hoặc be V3).
`,
    questions: [
      { q: 'Passengers should ___ at the gate at least 30 minutes before departure.', options: ['arrive', 'arriving', 'to arrive', 'arrived'], answer: 'A', explain: 'Sau modal "should" → V nguyên mẫu.' },
      { q: 'The signed contract must ___ to the legal department by noon.', options: ['return', 'be returned', 'returning', 'returned'], answer: 'B', explain: 'Hợp đồng "được trả lại", không có tân ngữ → bị động must be returned.' },
      { q: 'The report should ___ last week, but the data was incomplete.', options: ['finish', 'be finished', 'have been finished', 'finishing'], answer: 'C', explain: '"last week" + nghĩa "lẽ ra phải" → should have been finished (bị động, quá khứ).' },
      { q: 'Employees ___ wear formal attire on Fridays; business casual is acceptable.', options: ['must', 'don\'t have to', 'must not', 'had better'], answer: 'B', explain: 'Vế sau nói trang phục thường được chấp nhận → không bắt buộc: don\'t have to.' },
      { q: 'Due to heavy traffic, the delivery truck ___ arrive later than scheduled.', options: ['may', 'must not', 'should have', 'ought'], answer: 'A', explain: 'Khả năng có thể xảy ra → may + V nguyên mẫu. "ought" thiếu "to".' },
    ],
  },
  {
    title: 'Câu giả định (suggest / require that…)',
    category: 'grammar',
    suggestedDay: 9,
    rules: 'suggest, recommend, request, require, ask, insist, propose, demand + that + S + V NGUYÊN MẪU (không chia, không -s).\nIt is essential / important / necessary / imperative / vital that + S + V nguyên mẫu.',
    signals: 'Có động từ / tính từ "đề nghị, yêu cầu, quan trọng" + that; chủ ngữ số ít nhưng đáp án có V không -s.',
    example: 'The manager requested that each employee ___ the form. → submit',
    lesson: `
## Cấu trúc
**Động từ / tính từ / danh từ chỉ đề nghị – yêu cầu – tầm quan trọng + that + S + V nguyên mẫu** (dùng cho mọi ngôi, mọi thì của mệnh đề chính).

## Động từ
suggest, recommend, request, require, ask, insist, propose, demand, urge, advise, order, mandate.
✔ The director **recommended that** the meeting **be postponed**. (bị động: be + V3)
✔ We **requested that** Mr. Ito **send** the invoice by Friday.
✘ requested that Mr. Ito sends / will send

## Tính từ
It is **essential / important / necessary / imperative / vital / crucial / critical / mandatory / advisable** that + S + V nguyên mẫu.
✔ It is **essential that** every participant **arrive** on time.

## Danh từ
the **suggestion / recommendation / requirement / request / proposal** that + S + V nguyên mẫu.

## Phủ định
S + **not** + V nguyên mẫu: The manager insisted that the door **not be** left open.

## Phân biệt với cấu trúc khác
- suggest / recommend + **V-ing**: We recommend **booking** early.
- ask / advise / require / urge + **O + to V**: They asked **us to submit** the form.
- insist **on** + V-ing.

> Bẫy: chủ ngữ số ít (he, the client, each employee) mà đáp án đúng lại là V không có -s → đây chính là dấu hiệu câu giả định.
`,
    questions: [
      { q: 'The safety inspector recommended that the factory ___ its ventilation system.', options: ['upgrades', 'upgrade', 'upgraded', 'will upgrade'], answer: 'B', explain: '"recommend that + S + V nguyên mẫu" → upgrade (dù chủ ngữ số ít).' },
      { q: 'It is essential that all visitors ___ in at the reception desk.', options: ['sign', 'signs', 'signed', 'are signing'], answer: 'A', explain: '"It is essential that + S + V nguyên mẫu".' },
      { q: 'The client has requested that the delivery date ___ by one week.', options: ['extends', 'is extending', 'be extended', 'extending'], answer: 'C', explain: 'Giả định bị động: be + V3 (ngày giao được dời).' },
      { q: 'Our accountant suggested ___ the receipts in a separate folder.', options: ['keep', 'to keep', 'keeping', 'kept'], answer: 'C', explain: 'Không có "that + S" → suggest + V-ing.' },
      { q: 'The committee insisted that the proposal ___ revised before the final vote.', options: ['is', 'be', 'was', 'being'], answer: 'B', explain: '"insist that + S + V nguyên mẫu"; bị động → be revised.' },
    ],
  },
  {
    title: 'Trạng từ dễ nhầm',
    category: 'grammar',
    suggestedDay: 23,
    rules: 'hard (chăm, khó) / hardly (hầu như không) · late (muộn) / lately (gần đây) · near (gần) / nearly (gần như) · high / highly (rất) · close / closely (sát sao).\nalready (rồi – khẳng định) · yet (chưa – phủ định, câu hỏi) · still (vẫn).',
    signals: '4 đáp án là trạng từ khác nghĩa; hoặc cặp adj / adv cùng gốc nhưng khác nghĩa.',
    example: 'The shipment has ___ arrived. → already / not arrived ___ → yet',
    lesson: `
## Cặp trạng từ đổi nghĩa
| Từ | Nghĩa | Từ -ly | Nghĩa |
|---|---|---|---|
| hard | chăm chỉ, mạnh | hardly | hầu như không (phủ định) |
| late | muộn | lately | gần đây (= recently) |
| near | gần (khoảng cách) | nearly | gần như, suýt (= almost) |
| high | cao (vị trí) | highly | rất, đánh giá cao (highly recommended) |
| close | gần | closely | chặt chẽ, sát sao (monitor closely) |
| free | miễn phí | freely | tự do |
| short | đột ngột | shortly | sớm, ngay (shortly after) |
| most | nhất | mostly | phần lớn |
| wide | rộng | widely | rộng rãi (widely used) |

✔ He works **hard**. ✔ He **hardly** works. (hầu như không làm)

## already / yet / still
- **already**: đã… rồi (câu khẳng định, giữa have và V3): has **already** shipped.
- **yet**: chưa (phủ định / câu hỏi, cuối câu hoặc ngay sau not): has **not yet** shipped / hasn't shipped **yet**.
- **still**: vẫn còn (khẳng định trước động từ; phủ định trước auxiliary): is **still** pending / **still** hasn't replied.

## Trạng từ đi với số
**approximately, nearly, almost, roughly, about, around, over, more than, up to, at least** + số.
✔ **approximately** 200 guests ✘ approximate 200 guests

## Trạng từ chỉ tần suất & thời gian
always, usually, frequently, regularly, occasionally, rarely, seldom (đứng trước V thường, sau be); **soon, recently, currently, previously, formerly, eventually, immediately, promptly, temporarily, permanently**.

## Trạng từ "chỉ / thậm chí / cũng"
- **only, just, even, also, too, either, as well**: also (giữa câu), too / as well (cuối câu khẳng định), either (cuối câu phủ định).
- **otherwise** (nếu không / mặt khác), **instead** (thay vào đó), **therefore**, **however** (xem Liên từ).

## So / such / too / enough
- **so + adj/adv + that**: so busy that…
- **such + (a) + adj + N + that**: such a busy day that…
- **too + adj + to V** (quá… không thể); **adj + enough + to V** (đủ… để); **enough + N**.
`,
    questions: [
      { q: 'The new accounting software is ___ recommended by financial experts.', options: ['high', 'highly', 'higher', 'height'], answer: 'B', explain: '"highly recommended" = được đánh giá rất cao.' },
      { q: 'Because of the storm, the train arrived ___ an hour behind schedule.', options: ['near', 'nearly', 'nearby', 'nearest'], answer: 'B', explain: '"nearly an hour" = gần một tiếng (trạng từ đi với số lượng).' },
      { q: 'The marketing team has not ___ finalized the launch date.', options: ['already', 'yet', 'still', 'soon'], answer: 'B', explain: 'Câu phủ định "has not ___ finalized" → yet.' },
      { q: 'The keynote speech was ___ informative that many attendees requested copies of the slides.', options: ['such', 'too', 'so', 'very'], answer: 'C', explain: '"so + adj + that" (quá… đến nỗi).' },
      { q: 'The director will make an announcement ___ after the board meeting ends.', options: ['shortly', 'short', 'shortage', 'shorten'], answer: 'A', explain: '"shortly after" = ngay sau khi.' },
    ],
  },
  {
    title: 'Cặp liên từ (both…and, either…or…)',
    category: 'grammar',
    suggestedDay: 7,
    rules: 'both A and B · either A or B · neither A nor B · not only A but (also) B · whether A or B · between A and B.\nA và B phải cùng dạng (song song): N – N, V – V, adj – adj.',
    signals: 'Trong câu đã có một nửa của cặp (both, either, neither, not only, whether) → chọn nửa còn lại.',
    example: 'Applicants must have ___ a degree and two years of experience. → both',
    lesson: `
## Các cặp liên từ
| Cặp | Nghĩa | Động từ chia theo |
|---|---|---|
| both A and B | cả A và B | số nhiều |
| either A or B | hoặc A hoặc B | B (chủ ngữ gần nhất) |
| neither A nor B | không A cũng không B | B |
| not only A but (also) B | không những A mà còn B | B |
| whether A or B | dù A hay B / liệu A hay B | – |
| between A and B | giữa A và B | – |
| A as well as B | A cũng như B | A |
| rather than / instead of | thay vì | – |

## Song song (parallel structure)
A và B phải **cùng loại / cùng dạng**:
✔ The job requires **both creativity and patience**. (N – N)
✔ You can **either call** us **or send** an e-mail. (V – V)
✘ The course is both informative and fun to attend it.
Cũng áp dụng cho danh sách: **reviewing**, **editing**, and **submitting** reports.

## Đảo ngữ với not only / neither
- **Not only** đầu câu → đảo trợ động từ: **Not only did** sales increase, **but** profits **also** rose.
- **Neither / Nor** đầu mệnh đề: I didn't attend, and **neither did** she.

## Lỗi hay gặp
- both … **or** ✘ → both … **and** ✔
- neither … **or** ✘ → neither … **nor** ✔
- **whether** … or not; **whether** + to V: decide **whether to accept** the offer. ✘ if to accept.
`,
    questions: [
      { q: 'Payment can be made ___ by credit card or by bank transfer.', options: ['both', 'either', 'neither', 'whether'], answer: 'B', explain: '"either … or" = hoặc … hoặc.' },
      { q: 'Neither the manager ___ her assistant was available to answer questions.', options: ['or', 'and', 'nor', 'but'], answer: 'C', explain: '"neither … nor".' },
      { q: 'The workshop is designed for both new employees ___ experienced supervisors.', options: ['and', 'or', 'nor', 'as well'], answer: 'A', explain: '"both … and".' },
      { q: 'The committee has not decided ___ to extend the deadline or to cancel the project.', options: ['if', 'whether', 'either', 'that'], answer: 'B', explain: '"whether to V … or to V" – không dùng if trước to V.' },
      { q: 'The new tablet is not only lighter ___ more durable than the previous model.', options: ['and', 'but also', 'or', 'also but'], answer: 'B', explain: '"not only … but also", hai vế song song (lighter – more durable).' },
    ],
  },
  {
    title: 'Mệnh đề danh từ (that / whether / what / wh-)',
    category: 'grammar',
    suggestedDay: 8,
    rules: 'Mệnh đề danh từ làm chủ ngữ / tân ngữ: that (rằng), whether / if (liệu), what (điều mà), who / when / where / why / how.\nWhat = the thing that (không có danh từ trước). Whether đứng đầu câu, trước to V, sau giới từ; if thì không.',
    signals: 'Chỗ trống sau động từ (know, ask, decide, confirm, determine…) hoặc đầu câu làm chủ ngữ; 4 đáp án là that / what / whether / which.',
    example: '___ the event will be held outdoors depends on the weather. → Whether',
    lesson: `
## Mệnh đề danh từ là gì
Một mệnh đề (S + V) đóng vai trò **danh từ**: làm chủ ngữ, tân ngữ, hoặc sau giới từ / be.
✔ **What the customers want** is faster delivery. (chủ ngữ)
✔ We need to know **whether the venue is available**. (tân ngữ)

## Chọn từ nối
| Từ | Dùng khi | Ví dụ |
|---|---|---|
| that | mệnh đề **đầy đủ**, nghĩa "rằng" | The report shows **that** sales increased. |
| what | mệnh đề **thiếu** chủ ngữ / tân ngữ, = "điều mà" | This is **what** we ordered. |
| whether / if | "liệu … có … không" (mệnh đề đầy đủ) | Please confirm **whether** you can attend. |
| who / whom | người | We don't know **who** will replace her. |
| when / where / why / how | thời gian, nơi chốn, lý do, cách thức (mệnh đề đầy đủ) | Ask **where** the meeting is. |
| whoever / whatever / whichever | bất cứ ai / cái gì | **Whoever** wins will receive $500. |

## That vs What
- Sau chỗ trống là mệnh đề **đủ** S + V + O → **that**.
- Sau chỗ trống **thiếu** S hoặc O → **what**.
✔ We believe **that** the plan will work. ✔ We will do **what** is necessary.

## Whether vs If
- **whether** dùng được ở mọi vị trí; **if** chỉ dùng sau động từ làm tân ngữ.
- Đầu câu làm chủ ngữ → whether. Sau giới từ → whether (depends **on whether**…). Trước to V → whether. Có "or not" ngay sau → whether.

## Động từ hay đi với mệnh đề danh từ
know, ask, decide, determine, confirm, check, wonder, indicate, show, ensure, make sure, announce, explain, notice, find out, depend on, be aware of.

> Bẫy: "which" không mở đầu mệnh đề danh từ khi không có lựa chọn cụ thể; "that" không đứng sau giới từ (✘ depends on that).
`,
    questions: [
      { q: '___ the outdoor concert will take place depends on tomorrow\'s weather forecast.', options: ['If', 'Whether', 'That', 'What'], answer: 'B', explain: 'Mệnh đề làm chủ ngữ đầu câu, nghĩa "liệu … hay không" → Whether (không dùng If).' },
      { q: 'The survey results indicate ___ most customers prefer shopping online.', options: ['what', 'that', 'whether', 'which'], answer: 'B', explain: 'Mệnh đề sau đầy đủ (S + V + O), nghĩa "rằng" → that.' },
      { q: 'The new manager listened carefully to ___ the employees had to say.', options: ['that', 'which', 'what', 'whether'], answer: 'C', explain: 'Sau giới từ "to", mệnh đề thiếu tân ngữ của "say" → what.' },
      { q: 'Please let us know ___ you will need a vegetarian meal at the banquet.', options: ['whether', 'what', 'that', 'which'], answer: 'A', explain: '"cho chúng tôi biết liệu bạn có cần…" → whether.' },
      { q: '___ submits the best design will receive a cash prize.', options: ['Who', 'Whoever', 'Whom', 'Anyone'], answer: 'B', explain: '"Whoever" = bất kỳ ai, làm chủ ngữ của cả mệnh đề danh từ. "Anyone" cần "who".' },
    ],
  },
  {
    title: 'Rút gọn mệnh đề & phân từ',
    category: 'grammar',
    suggestedDay: 11,
    rules: 'Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: When/While/After/Before + V-ing (chủ động), When/If/Once/Unless + V3 (bị động).\nCụm phân từ đầu câu: V-ing (chủ ngữ tự làm) / V3 (chủ ngữ bị tác động) / Having V3 (làm xong trước).',
    signals: 'Sau when / before / after / once / unless / if là chỗ trống, không có chủ ngữ; hoặc chỗ trống đầu câu trước dấu phẩy.',
    example: 'When ___ the form, please use black ink. → completing',
    lesson: `
## Rút gọn mệnh đề trạng ngữ
Khi hai vế **cùng chủ ngữ**, bỏ chủ ngữ + be ở vế phụ, giữ liên từ:
- Chủ động → **liên từ + V-ing**: **Before leaving** the office, please turn off the lights. (= Before you leave)
- Bị động → **liên từ + V3**: **Once approved**, the plan will be implemented. (= Once it is approved)
- **Unless otherwise noted / stated / specified** (trừ khi có ghi chú khác) – cụm cố định.
- **As requested / As discussed / As mentioned / As indicated** – cụm cố định (as + V3).
- **If necessary / If possible / When possible** (bỏ it is).

## Cụm phân từ đầu câu (không có liên từ)
| Dạng | Khi nào | Ví dụ |
|---|---|---|
| V-ing | chủ ngữ câu chính **tự làm**, cùng lúc | **Using** the new system, staff can process orders faster. |
| V3 | chủ ngữ **bị / được** tác động | **Located** near the station, the hotel is popular. |
| Having V3 | hành động xảy ra **trước** | **Having completed** the training, she began work. |
| To V | mục đích | **To register**, visit our website. |

> Chủ ngữ của cụm phân từ PHẢI là chủ ngữ câu chính. ✘ Reviewing the report, several errors were found. (lỗi không tự review)

## Upon / On + V-ing
**Upon receiving** your payment, we will ship the order. (= Ngay khi nhận)

## Cách chọn V-ing hay V3 sau liên từ
Hỏi: chủ ngữ câu chính có **tự làm** hành động đó không?
✔ When **submitting** your report, include all receipts. (bạn submit → V-ing)
✔ When **submitted** late, reports will not be accepted. (reports bị nộp → V3)
`,
    questions: [
      { q: 'Before ___ the building, all visitors must return their temporary badges.', options: ['leave', 'leaving', 'left', 'to leave'], answer: 'B', explain: 'Cùng chủ ngữ "visitors" tự rời đi → Before + V-ing.' },
      { q: 'Once ___, the new hiring policy will apply to all departments.', options: ['approve', 'approving', 'approved', 'approval'], answer: 'C', explain: 'Chính sách "được phê duyệt" → Once + V3 (rút gọn bị động).' },
      { q: 'Unless otherwise ___, all prices include tax and delivery.', options: ['note', 'noting', 'noted', 'notes'], answer: 'C', explain: 'Cụm cố định "Unless otherwise noted".' },
      { q: '___ the quarterly report, Ms. Park sent it to the board members.', options: ['Finish', 'Having finished', 'Finished', 'To be finished'], answer: 'B', explain: 'Ms. Park hoàn thành báo cáo TRƯỚC khi gửi → Having + V3.' },
      { q: '___ in the heart of the city, the hotel offers easy access to museums and theaters.', options: ['Locating', 'Located', 'Location', 'To locate'], answer: 'B', explain: 'Khách sạn "được đặt" ở trung tâm → V3 Located.' },
    ],
  },
  {
    title: 'Đảo ngữ',
    category: 'grammar',
    suggestedDay: 26,
    rules: 'Trạng từ phủ định / hạn chế đầu câu → đảo trợ động từ lên trước chủ ngữ: Never, Rarely, Seldom, Hardly, Not only, Only when / Only after / Only by, Under no circumstances, At no time, Little.\nĐảo ngữ điều kiện: Should / Were / Had + S.',
    signals: 'Câu bắt đầu bằng chỗ trống + trợ động từ (did, has, will, can) + chủ ngữ.',
    example: '___ had the meeting started when the fire alarm rang. → Hardly',
    lesson: `
## Cấu trúc
**Trạng từ phủ định / hạn chế + trợ động từ + S + V**
✔ **Rarely does** the CEO attend these meetings.
✔ **Not only did** the company meet its targets, but it also exceeded them.

## Các từ gây đảo ngữ
| Từ | Nghĩa | Ví dụ |
|---|---|---|
| Never / Rarely / Seldom | không bao giờ / hiếm khi | Seldom **have** we seen such growth. |
| Hardly / Scarcely … when | vừa mới … thì | Hardly **had** we arrived when it rained. |
| No sooner … than | vừa mới … thì | No sooner **had** the store opened than… |
| Not only … but also | không những … mà còn | Not only **is** it cheap, but it is also fast. |
| Only when / Only after / Only if / Only by | chỉ khi / chỉ sau khi | Only after the review **will** the results be released. |
| Under no circumstances / In no way / At no time | trong mọi trường hợp không | Under no circumstances **should** you share passwords. |
| Little | hầu như không | Little **did** they know… |
| So + adj | quá… đến nỗi | So popular **was** the product that it sold out. |

## Đảo ngữ điều kiện (bỏ If)
- **Should** + S + V (loại 1): Should you need help, call us.
- **Were** + S + to V / N / adj (loại 2): Were I in your position, I would accept.
- **Had** + S + V3 (loại 3): Had they known, they would have come.

## Đảo ngữ sau so / neither / nor
- I like it, and **so does** my manager.
- He didn't attend, and **neither / nor did** I.

## Đảo ngữ với trạng từ nơi chốn (không cần trợ động từ)
**Enclosed is** a copy of the invoice. / **Attached are** the documents you requested. (rất hay gặp trong thư)
`,
    questions: [
      { q: '___ has the company reported such strong quarterly earnings.', options: ['Ever', 'Rarely', 'Usually', 'Always'], answer: 'B', explain: 'Sau chỗ trống là "has + S" (đảo ngữ) → trạng từ phủ định Rarely.' },
      { q: 'Only after the contract is signed ___ the construction begin.', options: ['can', 'it can', 'can it', 'that can'], answer: 'A', explain: '"Only after + mệnh đề" → đảo ngữ ở mệnh đề chính: can + the construction + begin.' },
      { q: '___ are the documents you requested during our meeting.', options: ['Attach', 'Attached', 'Attaching', 'Attachment'], answer: 'B', explain: 'Đảo ngữ "Attached are …" = Đính kèm là các tài liệu…' },
      { q: 'Under no circumstances ___ employees share their login credentials.', options: ['should', 'they should', 'do not', 'must not'], answer: 'A', explain: '"Under no circumstances" (đã mang nghĩa phủ định) + đảo ngữ should + S + V.' },
      { q: 'Not only ___ the new printer faster, but it also uses less ink.', options: ['it is', 'is', 'does', 'has'], answer: 'B', explain: '"Not only" đầu câu → đảo "be": is the new printer faster.' },
    ],
  },
  {
    title: 'Động từ nội / ngoại & cặp dễ nhầm',
    category: 'grammar',
    suggestedDay: 23,
    rules: 'Ngoại động từ cần tân ngữ (raise, lay, discuss, attend, reach, contact); nội động từ không có tân ngữ, không có bị động (rise, lie, arrive, occur, happen, respond to).\nMột số ngoại động từ KHÔNG đi với giới từ: discuss, attend, contact, reach, approach, enter, answer, mention.',
    signals: '4 đáp án là động từ gần nghĩa; kiểm tra sau chỗ trống có tân ngữ / giới từ không.',
    example: 'The company plans to ___ prices next year. → raise (không phải rise)',
    lesson: `
## Nội động từ (không có tân ngữ)
arrive, occur, happen, rise, fall, lie, remain, exist, emerge, expire, proceed, respond, react, take place, last, function, work, appear, disappear, decline (giảm), increase (cũng là ngoại).
✔ Prices **rose** sharply. ✘ The company rose prices.

## Ngoại động từ không đi với giới từ (bẫy dịch tiếng Việt)
| Đúng | Sai |
|---|---|
| discuss **the plan** | discuss about the plan |
| attend **the meeting** | attend to the meeting (= lo liệu, khác nghĩa) |
| contact **Mr. Lee** | contact with Mr. Lee |
| reach **the destination** | reach to |
| enter **the room** | enter into the room |
| mention **the issue** | mention about |
| approach **the manager** | approach to |
| answer **the phone** | answer to |
| accompany **the guests** | accompany with |

## Cặp động từ dễ nhầm
| Nội động từ | Ngoại động từ |
|---|---|
| rise (rose, risen) – tăng | raise (raised) **something** – nâng, tăng cái gì |
| lie (lay, lain) – nằm | lay (laid) **something** – đặt |
| sit – ngồi | set / seat **someone / something** – đặt, xếp chỗ |
| arrive at / in | reach **a place** |
| respond **to** / reply **to** | answer **something** |
| agree **with** sb / **to** sth / **on** sth | approve **something** / approve **of** |

## Cặp nghĩa gần, cấu trúc khác
- **say** (something) / **tell** someone (something) / **speak to** someone / **talk to / about**.
- **lend** (cho mượn) / **borrow** (đi mượn) / **rent** (thuê) / **hire** (thuê người).
- **remind** sb **of / to V** / **remember**.
- **prevent / prohibit / ban** sb **from** V-ing.
- **provide** sb **with** sth / provide sth **to / for** sb; **supply / equip / present** sb **with** sth.
- **inform** sb **of / about** sth / **notify** sb **of** sth.
- **replace** A **with** B / **substitute** B **for** A.
- **explain** sth **to** sb (✘ explain sb sth).
`,
    questions: [
      { q: 'The landlord plans to ___ the rent by five percent next year.', options: ['rise', 'raise', 'arise', 'risen'], answer: 'B', explain: 'Có tân ngữ "the rent" → ngoại động từ raise.' },
      { q: 'The participants will ___ the proposed changes at Friday\'s meeting.', options: ['discuss', 'discuss about', 'talk', 'speak'], answer: 'A', explain: '"discuss" là ngoại động từ, không đi với about; talk/speak cần giới từ (about).' },
      { q: 'Please ___ our customer service team if you have any questions.', options: ['contact to', 'contact', 'contact with', 'reply'], answer: 'B', explain: '"contact someone" – không có giới từ.' },
      { q: 'The new regulation prohibits drivers ___ mobile phones while driving.', options: ['to use', 'use', 'from using', 'using'], answer: 'C', explain: '"prohibit sb from V-ing".' },
      { q: 'The marketing director ___ the team that the deadline had been moved.', options: ['said', 'told', 'spoke', 'talked'], answer: 'B', explain: '"tell + người + that…"; "say" không có tân ngữ người trực tiếp.' },
    ],
  },
];
