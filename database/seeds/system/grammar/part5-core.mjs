/**
 * Bài học & câu luyện – ngữ pháp Part 5 (phần 1: chủ điểm buổi 4–7).
 * Cú pháp bài học: "## Tiêu đề", "- gạch đầu dòng", "| bảng |", "> mẹo / bẫy", "✔ câu đúng", "✘ câu sai", **đậm**.
 * Câu luyện: { q, options: [A, B, C, D], answer: 'A'–'D', explain }.
 */
export default [
  {
    title: 'Từ loại & vị trí trong câu',
    category: 'grammar',
    lesson: `
## Vì sao quan trọng
Dạng "4 đáp án cùng gốc từ" chiếm khoảng 8–10 / 30 câu Part 5 – là dạng dễ ăn điểm nhất. Không cần dịch cả câu: **nhìn vị trí chỗ trống** là chọn được.

## Nhận diện loại từ qua đuôi
| Loại từ | Đuôi thường gặp | Ví dụ |
|---|---|---|
| Danh từ (N) | -tion, -sion, -ment, -ness, -ity, -ance/-ence, -ship, -er/-or, -ee, -ist, -ant | decision, payment, ability, attendance, employee, assistant |
| Động từ (V) | -ize, -ify, -ate, -en | finalize, clarify, evaluate, widen |
| Tính từ (Adj) | -ive, -able/-ible, -al, -ful, -less, -ous, -ic, -ent/-ant, -y | effective, reliable, financial, careful, various, specific |
| Trạng từ (Adv) | adj + -ly | effectively, carefully, specifically |

> Bẫy: -ly không phải lúc nào cũng là trạng từ: **friendly, costly, timely, likely, orderly, lively** là TÍNH TỪ. Ngược lại **-ant/-ent** có thể là danh từ: applicant, consultant, participant, resident.

## Vị trí của DANH TỪ
- Sau mạo từ / từ hạn định: a, an, the, this, that, these, each, every, some, many, no…  → the **approval**
- Sau tính từ sở hữu: my, your, his, her, its, our, their, sở hữu cách 's → our **commitment**, the company's **success**
- Sau tính từ: a significant **increase**
- Sau giới từ: for **approval**, without **permission**
- Làm chủ ngữ đầu câu / tân ngữ sau ngoại động từ: **Attendance** is required. / We received your **application**.
- Danh từ ghép (N + N): safety **regulations**, customer **satisfaction**, sales **figures**

> Mạo từ "a/an" + chỗ trống + hết cụm → danh từ đếm được SỐ ÍT. Không có mạo từ mà chỗ trống là danh từ đếm được → thường cần số nhiều hoặc danh từ không đếm được.

## Vị trí của TÍNH TỪ
- Trước danh từ: a **competitive** salary
- Sau động từ nối: be, become, seem, remain, appear, look, sound, stay, prove → The results remain **consistent**.
- Sau tân ngữ với make / keep / find / consider: keep the area **clean**, find the course **useful**
- Sau trạng từ chỉ mức độ: very / extremely / highly / increasingly + adj → highly **qualified**

## Vị trí của TRẠNG TỪ
- Bổ nghĩa động từ thường (đứng trước hoặc sau cụm V + O): She **carefully** reviewed the contract. / reviewed the contract **carefully**
- Giữa trợ động từ và động từ chính: has **recently** opened, will **soon** announce, is **currently** working, can **easily** access
- Bổ nghĩa tính từ / trạng từ / phân từ: **extremely** busy, **newly** renovated, **fully** booked
- Đầu câu + dấu phẩy, bổ nghĩa cả câu: **Unfortunately**, the event was canceled.
- Câu đã ĐỦ thành phần (S + V + O hoặc bị động hoàn chỉnh) mà còn chỗ trống → gần như chắc chắn là trạng từ.

## Vị trí của ĐỘNG TỪ
- Câu chưa có động từ chính → cần V chia thì: The manager ___ the proposal yesterday. → approved
- Sau trợ động từ / động từ khuyết thiếu: will **attend**, must **submit**, does not **require**
- Sau to: to **expand**

## Quy trình 3 bước
- B1. Lướt 4 đáp án: cùng gốc từ? → dạng từ loại.
- B2. Nhìn 1–2 từ TRƯỚC và SAU chỗ trống, xác định vị trí cần N / V / Adj / Adv.
- B3. Nếu còn 2 đáp án cùng loại (vd 2 danh từ: approval / approver) → xét nghĩa: người hay vật, số ít hay nhiều.

✔ The company made a **final** decision. (a + ___ + N → tính từ)
✔ Sales have increased **significantly**. (câu đủ S + V → trạng từ)
✘ The proposal requires **approve** from the director. (sau động từ "requires" cần tân ngữ → approval)
`,
    questions: [
      { q: 'The new software allows employees to access client files more ___.', options: ['easy', 'easily', 'ease', 'easier'], answer: 'B', explain: 'Bổ nghĩa cho động từ "access" (more + adv). "more easily" là so sánh hơn của trạng từ.' },
      { q: 'Ms. Patel was recognized for her ___ to the company\'s expansion into Asia.', options: ['contribute', 'contributed', 'contribution', 'contributive'], answer: 'C', explain: 'Sau tính từ sở hữu "her" cần danh từ → contribution (sự đóng góp). "contribution to" là cụm cố định.' },
      { q: 'All applicants must submit their forms by Friday to be considered ___ for the position.', options: ['eligibility', 'eligible', 'eligibly', 'eligibleness'], answer: 'B', explain: 'Sau động từ nối "be considered" cần tính từ → eligible (đủ điều kiện). Cụm "eligible for".' },
      { q: 'The hotel\'s conference rooms were ___ renovated last spring.', options: ['complete', 'completion', 'completely', 'completing'], answer: 'C', explain: 'Giữa trợ động từ "were" và phân từ "renovated" → trạng từ completely.' },
      { q: 'Customers have expressed strong ___ with the updated mobile app.', options: ['satisfy', 'satisfied', 'satisfying', 'satisfaction'], answer: 'D', explain: 'Sau tính từ "strong" và là tân ngữ của "expressed" → danh từ satisfaction. "satisfaction with" = hài lòng với.' },
      { q: 'The marketing team prepared a ___ analysis of competitor pricing.', options: ['thorough', 'thoroughly', 'thoroughness', 'more thoroughly'], answer: 'A', explain: 'a + ___ + danh từ "analysis" → tính từ thorough (kỹ lưỡng).' },
    ],
  },
  {
    title: 'Thì động từ',
    category: 'grammar',
    lesson: `
## Cách làm nhanh
Khi 4 đáp án là cùng một động từ ở các thì khác nhau: (1) tìm **dấu hiệu thời gian**, (2) xét **chủ ngữ số ít / nhiều**, (3) xét **chủ động / bị động**. Thường chỉ cần dấu hiệu thời gian là loại được 2–3 đáp án.

## 8 thì hay gặp trong TOEIC
| Thì | Cấu trúc | Dấu hiệu | Ví dụ |
|---|---|---|---|
| Hiện tại đơn | V(s/es) | every, usually, always, often, regularly, each + time; lịch trình, sự thật | The shuttle **leaves** every 20 minutes. |
| Hiện tại tiếp diễn | am/is/are V-ing | now, currently, at the moment, this week; kế hoạch gần đã sắp xếp | We **are currently reviewing** the applications. |
| Hiện tại hoàn thành | has/have V3 | since, for, already, yet, recently, lately, so far, just, over the past/last + time | Sales **have risen** over the past year. |
| HTHT tiếp diễn | has/have been V-ing | for/since + nhấn mạnh quá trình | She **has been working** here for ten years. |
| Quá khứ đơn | V-ed / V2 | yesterday, last, ago, in 2019, when + QKĐ | The firm **opened** a branch last month. |
| Quá khứ hoàn thành | had V3 | by the time + QKĐ, before/after, by + mốc quá khứ | By the time we arrived, the meeting **had started**. |
| Tương lai đơn | will V | tomorrow, next, soon, upcoming, in the future, by + mốc tương lai | The new policy **will take** effect next month. |
| Tương lai hoàn thành | will have V3 | by + mốc tương lai, by the time + HTĐ | By June, we **will have completed** the project. |

## Quy tắc mệnh đề thời gian (rất hay ra)
- Sau **when, before, after, as soon as, once, until, by the time, if, unless** → dùng **HIỆN TẠI** để nói về tương lai (không dùng will).
✔ Please call me **as soon as** the shipment **arrives**.
✘ Please call me as soon as the shipment will arrive.
- Mệnh đề chính vẫn dùng will / câu mệnh lệnh.

## Các dấu hiệu dễ nhầm
- **for + khoảng thời gian** (for three years) / **since + mốc** (since 2019, since he joined) → hoàn thành.
- **in + năm quá khứ** → quá khứ đơn; **in the past five years** → hiện tại hoàn thành.
- **recently / lately** → thường HTHT; **recently** cũng đi với QKĐ (He recently moved).
- **ago** luôn là quá khứ đơn: two weeks ago.
- **upcoming, next quarter, starting next week** → tương lai.
- **Over the last decade, since its founding** → HTHT.

## Kết hợp với bị động
Thì + bị động: is reviewed / was reviewed / has been reviewed / will be reviewed / is being reviewed / had been reviewed. Xác định thì trước, rồi xét có tân ngữ phía sau hay không (xem chủ điểm Câu bị động).

> Mẹo: nếu câu có 2 mệnh đề, thì của mệnh đề kia là manh mối mạnh nhất (QKĐ ↔ QKHT, HTĐ ↔ will).
`,
    questions: [
      { q: 'Mr. Tanaka ___ as the head of the accounting department since 2018.', options: ['serves', 'served', 'has served', 'will serve'], answer: 'C', explain: '"since 2018" (từ mốc quá khứ đến nay) → hiện tại hoàn thành has served.' },
      { q: 'Please inform the front desk as soon as your guests ___.', options: ['arrive', 'will arrive', 'arrived', 'are arriving'], answer: 'A', explain: 'Sau "as soon as" dùng hiện tại đơn để chỉ tương lai → arrive.' },
      { q: 'By the time the director arrived, the team ___ the presentation.', options: ['already finishes', 'has already finished', 'had already finished', 'will already finish'], answer: 'C', explain: '"By the time + QKĐ (arrived)" → hành động xảy ra trước dùng quá khứ hoàn thành.' },
      { q: 'The company ___ its annual shareholders\' meeting next Thursday in Boston.', options: ['held', 'has held', 'will hold', 'had held'], answer: 'C', explain: '"next Thursday" → tương lai will hold.' },
      { q: 'Over the past five years, online sales ___ steadily.', options: ['grow', 'grew', 'have grown', 'will grow'], answer: 'C', explain: '"Over the past five years" kéo dài đến hiện tại → hiện tại hoàn thành.' },
      { q: 'Our technicians ___ the server upgrade at the moment, so the website may be slow.', options: ['perform', 'are performing', 'performed', 'have performed'], answer: 'B', explain: '"at the moment" → hiện tại tiếp diễn.' },
    ],
  },
  {
    title: 'Hòa hợp chủ ngữ – động từ',
    category: 'grammar',
    lesson: `
## Nguyên tắc
Động từ chia theo **chủ ngữ chính** (danh từ trung tâm), không theo danh từ đứng gần nhất. Bước đầu tiên: **gạch bỏ** cụm giới từ, mệnh đề quan hệ, phân từ chen giữa S và V.

✔ The **list** of new applicants **has** been updated.
✔ The **employees** who work in the warehouse **are** required to wear helmets.
✘ The quality of the products **are** excellent. (chủ ngữ là quality → is)

## Luôn SỐ ÍT
- each, every, either, neither + N số ít → Each department **has** its own budget.
- each of / either of / neither of + N số nhiều → Each of the candidates **was** interviewed.
- everyone, someone, anyone, no one, everything, nothing…
- **The number of** + N số nhiều → số ít: The number of complaints **has** decreased.
- Danh từ không đếm được: information, equipment, furniture, advice, luggage, research, feedback → The equipment **is** new.
- V-ing / To V / mệnh đề làm chủ ngữ: Reviewing the reports **takes** time. What we need **is** more staff.
- Tên tổ chức, tựa sách, số tiền / thời gian / khoảng cách: Ten dollars **is** enough. Three weeks **is** a long time.
- Một số danh từ tận cùng -s nhưng số ít: news, economics, statistics (môn học).

## Luôn SỐ NHIỀU
- **A number of** + N số nhiều → số nhiều: A number of employees **have** volunteered.
- both, several, many, a few + N số nhiều.
- Hai chủ ngữ nối bằng **and**: The manager and her assistant **are** attending.

## Chia theo danh từ phía sau
- **All / Most / Some / Half / None / The rest / Percent of** + N → chia theo N sau "of": Most of the **staff is** / Most of the **employees are**.
- **either…or / neither…nor / not only…but also** → chia theo chủ ngữ GẦN động từ: Neither the manager nor the **employees were** informed.

## Bỏ qua cụm chen
- as well as, along with, together with, in addition to, accompanied by → không làm chủ ngữ thành số nhiều: The CEO, along with two directors, **is** visiting.

## Mệnh đề quan hệ
Động từ trong mệnh đề quan hệ chia theo **danh từ được thay thế**: customers who **have** registered / a customer who **has** registered.

> Bẫy hay gặp: chủ ngữ số ít + cụm giới từ có danh từ số nhiều đứng sát động từ (The cost of the repairs ___).
`,
    questions: [
      { q: 'The results of the customer survey ___ that most clients prefer online booking.', options: ['shows', 'show', 'showing', 'has shown'], answer: 'B', explain: 'Chủ ngữ chính là "results" (số nhiều); "of the customer survey" chỉ là cụm chen → show.' },
      { q: 'Each of the participants ___ a certificate at the end of the workshop.', options: ['receive', 'receiving', 'receives', 'have received'], answer: 'C', explain: '"Each of + N số nhiều" → động từ số ít receives.' },
      { q: 'A number of local businesses ___ agreed to sponsor the festival.', options: ['has', 'have', 'is', 'was'], answer: 'B', explain: '"A number of + N số nhiều" = nhiều → động từ số nhiều have.' },
      { q: 'The office equipment ___ inspected every six months.', options: ['are', 'were', 'is', 'have been'], answer: 'C', explain: '"equipment" là danh từ không đếm được → số ít is.' },
      { q: 'Ms. Lopez, together with her two assistants, ___ the trade show next week.', options: ['attend', 'are attending', 'is attending', 'have attended'], answer: 'C', explain: '"together with…" không cộng vào chủ ngữ; chủ ngữ chính là Ms. Lopez (số ít); "next week" → is attending.' },
    ],
  },
  {
    title: 'Câu bị động',
    category: 'grammar',
    lesson: `
## Khi nào dùng bị động
Chủ ngữ **không tự làm** hành động mà **bị / được** tác động. Công thức chung: **be (chia thì) + V3**.

## Bảng bị động theo thì
| Thì | Chủ động | Bị động |
|---|---|---|
| Hiện tại đơn | review(s) | am/is/are reviewed |
| Hiện tại tiếp diễn | is reviewing | is being reviewed |
| Hiện tại hoàn thành | has reviewed | has been reviewed |
| Quá khứ đơn | reviewed | was/were reviewed |
| Quá khứ hoàn thành | had reviewed | had been reviewed |
| Tương lai | will review | will be reviewed |
| Động từ khuyết thiếu | must/should/can review | must/should/can be reviewed |
| To V / V-ing | to review / reviewing | to be reviewed / being reviewed |

## Dấu hiệu chọn bị động
- **Sau chỗ trống KHÔNG có tân ngữ** dù động từ là ngoại động từ: The report ___ by Friday. → must be submitted
- Có **by + người/tổ chức**: was designed **by** a local architect.
- Chủ ngữ là vật không thể tự làm: The package / The meeting / The order ___.
- Câu có "be ___ to V" hay gặp: be **required** to, be **expected** to, be **asked** to, be **advised** to, be **encouraged** to, be **scheduled** to, be **allowed** to, be **supposed** to.

## Dấu hiệu chọn chủ động
- Có tân ngữ ngay sau chỗ trống: The committee ___ **the proposal**. → approved
- Nội động từ KHÔNG có bị động: happen, occur, arrive, rise, fall, remain, appear, exist, take place, consist of, belong to.
✘ The accident was occurred. ✔ The accident **occurred**.

## Bị động với 2 tân ngữ & cấu trúc đặc biệt
- give, send, offer, award, grant: Employees **were given** a bonus. / A bonus **was given** to employees.
- It is said/believed/expected that… ; S is expected to V.
- have/get something done (nhờ ai làm): We had the printer **repaired**.

## Tính từ dạng V3 + giới từ (học thuộc)
be interested in, be involved in, be satisfied with, be pleased with, be equipped with, be located in/at, be based in, be committed to, be dedicated to, be devoted to, be accustomed to, be composed of, be aware of, be qualified for, be known for, be entitled to.

> Bẫy: 4 đáp án thường gồm V nguyên, V-ing, V3, "being V3". Câu "is ___" mà sau trống không có tân ngữ → V3; có tân ngữ → V-ing (tiếp diễn).
`,
    questions: [
      { q: 'All expense reports must ___ to the finance department by the end of the month.', options: ['submit', 'submitting', 'be submitted', 'have submitted'], answer: 'C', explain: 'Chủ ngữ "reports" không tự nộp, sau chỗ trống không có tân ngữ → bị động must be submitted.' },
      { q: 'The annual awards ceremony ___ at the Grand Hotel last Saturday.', options: ['was held', 'held', 'has held', 'holding'], answer: 'A', explain: 'Buổi lễ "được tổ chức", không có tân ngữ, "last Saturday" → was held.' },
      { q: 'Employees are ___ to wear their identification badges at all times.', options: ['require', 'requiring', 'required', 'requirement'], answer: 'C', explain: 'Cấu trúc "be required to V" (được yêu cầu làm gì).' },
      { q: 'The shipment ___ yesterday afternoon, two days ahead of schedule.', options: ['was arrived', 'arrived', 'has been arrived', 'is arriving'], answer: 'B', explain: '"arrive" là nội động từ, không có bị động; "yesterday" → arrived.' },
      { q: 'The new branch office is fully ___ with state-of-the-art video conferencing systems.', options: ['equip', 'equipping', 'equipment', 'equipped'], answer: 'D', explain: '"be equipped with" (được trang bị) – bị động / tính từ V3.' },
      { q: 'The marketing director is currently ___ the results of the campaign.', options: ['analyzed', 'analyzing', 'being analyzed', 'analysis'], answer: 'B', explain: 'Có tân ngữ "the results" sau chỗ trống và "currently" → chủ động tiếp diễn is analyzing.' },
    ],
  },
  {
    title: 'V-ing và to V',
    category: 'grammar',
    lesson: `
## Động từ + TO V (dự định, mong muốn, hướng tới tương lai)
agree, aim, afford, appear, arrange, attempt, choose, decide, deserve, expect, fail, hesitate, hope, intend, learn, manage, need, offer, plan, prepare, pretend, promise, refuse, seem, strive, tend, threaten, wish, want, would like.
✔ We **plan to expand** into Europe. ✔ They **refused to sign** the contract.

## Động từ + TÂN NGỮ + TO V
advise, allow, ask, encourage, enable, expect, invite, permit, persuade, remind, require, tell, urge, want, instruct, authorize.
✔ The manager **encouraged** staff **to submit** ideas. → bị động: Staff **are encouraged to submit** ideas.

## Động từ + V-ING
avoid, admit, appreciate, consider, delay, deny, discuss, dislike, enjoy, finish, imagine, involve, keep, mention, mind, miss, postpone, practice, quit, recommend, resist, risk, suggest, include, anticipate.
✔ We **recommend booking** early. ✔ Please **avoid using** your phone during the session.

## GIỚI TỪ + V-ING (bẫy kinh điển: "to" là giới từ)
look forward **to**, be committed **to**, be dedicated **to**, be devoted **to**, be used/accustomed **to**, object **to**, contribute **to**, in addition **to**, with a view **to**, when it comes **to**.
✔ We look forward **to working** with you. ✘ look forward to work
Mọi giới từ khác: before/after/by/without/instead of/for/in/on/upon + V-ing → **by updating**, **without notifying**, **upon receiving**.

## Đổi nghĩa khi dùng V-ing / to V
| Động từ | + to V | + V-ing |
|---|---|---|
| remember / forget | nhớ / quên PHẢI làm | nhớ / quên ĐÃ làm |
| stop | dừng lại ĐỂ làm việc khác | ngừng hẳn việc đang làm |
| try | cố gắng làm | thử làm |
| regret | lấy làm tiếc phải (thông báo) | hối tiếc đã làm |

## V NGUYÊN MẪU (không to)
- Sau động từ khuyết thiếu: can, could, will, should, must, may, might.
- make / let / have + O + V: The manager **had** us **revise** the report.
- help (+ O) + V / to V: help (to) **reduce** costs.
- Câu giả định: suggest/recommend/require **that** + S + **V nguyên**.
- would rather, had better + V.

## TO V chỉ mục đích
in order to / so as to / to + V: We hired more staff **to meet** demand. Đầu câu: **To apply**, please complete the form.

> Mẹo: chỗ trống sau giới từ → V-ing (hoặc danh từ). Chỗ trống sau "to" → kiểm tra "to" là giới từ (look forward to) hay to-infinitive (plan to).
`,
    questions: [
      { q: 'We look forward to ___ you at our grand opening next month.', options: ['see', 'seeing', 'be seen', 'have seen'], answer: 'B', explain: '"look forward to" – "to" là giới từ → V-ing.' },
      { q: 'The board has decided ___ the merger until market conditions improve.', options: ['postpone', 'postponing', 'to postpone', 'postponed'], answer: 'C', explain: '"decide + to V".' },
      { q: 'The consultant recommended ___ the old filing system with a cloud-based solution.', options: ['replace', 'to replace', 'replacing', 'replaced'], answer: 'C', explain: '"recommend + V-ing" (khi không có tân ngữ người).' },
      { q: 'Visitors are not allowed ___ photographs inside the museum.', options: ['take', 'taking', 'to take', 'taken'], answer: 'C', explain: '"allow + O + to V" → bị động "be allowed to V".' },
      { q: 'You can reduce printing costs by ___ documents on both sides of the paper.', options: ['print', 'printing', 'to print', 'printed'], answer: 'B', explain: 'Sau giới từ "by" → V-ing.' },
      { q: 'The supervisor had the new interns ___ the safety manual before starting work.', options: ['read', 'to read', 'reading', 'reads'], answer: 'A', explain: '"have + O (người) + V nguyên mẫu" (nhờ / bảo ai làm).' },
    ],
  },
  {
    title: 'Đại từ',
    category: 'grammar',
    lesson: `
## Bảng đại từ
| Chủ ngữ | Tân ngữ | Tính từ sở hữu (+ N) | Đại từ sở hữu (đứng một mình) | Phản thân |
|---|---|---|---|---|
| I | me | my | mine | myself |
| you | you | your | yours | yourself / yourselves |
| he | him | his | his | himself |
| she | her | her | hers | herself |
| it | it | its | – | itself |
| we | us | our | ours | ourselves |
| they | them | their | theirs | themselves |

## Chọn dạng theo vị trí
- Trước động từ chia thì (làm chủ ngữ) → **he, she, they…**
- Sau động từ / giới từ (tân ngữ) → **him, her, them…**: Please send **them** the file. / for **us**
- Trước danh từ → **tính từ sở hữu**: **their** contract, **its** headquarters
- Đứng một mình thay cho "sở hữu + N" → **đại từ sở hữu**: Your proposal is longer than **ours** (= our proposal).
- **of + đại từ sở hữu**: a friend **of mine**, a colleague **of hers**.

## Đại từ phản thân – 3 cách dùng
- Chủ ngữ và tân ngữ là một người: She introduced **herself**.
- Nhấn mạnh, "chính mình": The CEO **herself** answered the call.
- **by + oneself** = một mình, tự mình: He completed the report **by himself**.
Đáp án có "himself" + chỗ trống sau "by" hoặc cuối câu đã đủ → thường đúng.

## Đại từ bất định & chỉ định
- **those who** + V số nhiều = những người mà: **Those who** wish to attend should register.
- **anyone who** + V số ít: **Anyone who** needs assistance should contact us.
- **one / ones** thay cho danh từ đếm được đã nhắc: This model is cheaper than the old **one**.
- **that of / those of** thay cho danh từ đã nhắc khi so sánh: The price of our product is lower than **that of** our competitor.
- **each other / one another**: hai / nhiều người làm cho nhau.
- **another** + N số ít; **other** + N số nhiều; **the other** = cái còn lại; **others** = những cái khác (đứng một mình).

> Bẫy: "its" (của nó) ≠ "it's" (it is). Tên công ty / tổ chức → dùng **its** / **it** (số ít).
`,
    questions: [
      { q: 'Ms. Ahmed prepared the entire budget proposal by ___.', options: ['she', 'her', 'hers', 'herself'], answer: 'D', explain: '"by + oneself" = tự mình làm → herself.' },
      { q: 'Clearwater Inc. announced that ___ quarterly profits exceeded expectations.', options: ['it', 'its', 'their', 'theirs'], answer: 'B', explain: 'Trước danh từ "quarterly profits" cần tính từ sở hữu; chủ thể là một công ty (số ít) → its.' },
      { q: '___ who are interested in the training session should sign up by Friday.', options: ['Anyone', 'Those', 'They', 'Whoever'], answer: 'B', explain: '"Those who + V số nhiều (are)" = những người mà.' },
      { q: 'If you cannot attend the meeting, please ask one of your colleagues to take notes for ___.', options: ['you', 'your', 'yours', 'yourself'], answer: 'A', explain: 'Sau giới từ "for" cần tân ngữ; người ghi chép là đồng nghiệp, không phải chính bạn → you.' },
      { q: 'The salaries offered by our company are higher than ___ of most competitors.', options: ['that', 'those', 'them', 'theirs'], answer: 'B', explain: 'Thay cho danh từ số nhiều đã nhắc "salaries" → those of.' },
    ],
  },
  {
    title: 'Giới từ',
    category: 'grammar',
    lesson: `
## Giới từ thời gian
| Giới từ | Dùng với | Ví dụ |
|---|---|---|
| at | giờ, thời điểm | at 9 A.M., at noon, at the end of the month |
| on | ngày, thứ, ngày tháng | on Monday, on May 5, on weekdays |
| in | tháng, năm, mùa, buổi, khoảng thời gian tới | in July, in 2027, in the morning, in two weeks (2 tuần nữa) |
| by | **trước / chậm nhất là** (hạn chót) | submit by Friday |
| until / till | **kéo dài đến** (hành động liên tục) | The store is open until 9 P.M. |
| within | trong vòng (không vượt quá) | within 30 days of purchase |
| during | trong suốt + **danh từ** | during the meeting |
| for | khoảng thời gian | for three hours |
| since | từ mốc (với hoàn thành) | since last year |
| throughout | suốt cả | throughout the year |
| prior to / before | trước | prior to the meeting |
| following / after | sau | following the presentation |
| as of / effective | kể từ (ngày áp dụng) | as of June 1 |

> by vs until: "The report must be submitted **by** Friday" (hạn chót) – "The office will be closed **until** Friday" (trạng thái kéo dài).

## Giới từ nơi chốn & phương hướng
- at + địa điểm cụ thể (at the front desk), in + không gian kín / thành phố / quốc gia (in the lobby, in Seoul), on + bề mặt / tầng (on the third floor).
- next to, beside, across from (đối diện), opposite, behind, in front of, near, between (2), among (3+), along (dọc theo), through (xuyên qua), throughout (khắp), across (băng qua), toward(s), into, out of.

## Giới từ khác hay ra
- **according to** (theo), **in accordance with** (phù hợp với), **regarding / concerning / with regard to** (về), **instead of**, **except (for)**, **besides** (ngoài ra), **without**, **despite / in spite of**, **due to / because of / owing to**, **in addition to**, **on behalf of** (thay mặt), **in charge of**, **ahead of** (trước, sớm hơn), **in light of** (xét theo), **as a result of**, **thanks to**, **along with**, **such as**, **beyond** (vượt quá), **among**.

## Cụm động từ / tính từ + giới từ cố định
comply **with**, depend/rely **on**, apply **for** (vị trí) / apply **to** (áp dụng cho), respond **to**, contribute **to**, participate **in**, specialize **in**, invest **in**, focus **on**, consist **of**, account **for**, deal **with**, be responsible **for**, be eligible **for**, be familiar **with**, be capable **of**, be aware **of**, be subject **to**, be similar **to**, be different **from**, be famous **for**.

## Danh từ + giới từ
increase/decrease **in** (tăng giảm về), demand **for**, access **to**, approach **to**, solution **to**, reason **for**, request **for**, interest **in**, experience **in**, effect **on**, impact **on**, advantage **of**, in response **to**.

> Mẹo: đọc danh từ / động từ đứng TRƯỚC chỗ trống – thường nó "chọn" giới từ (cụm cố định).
`,
    questions: [
      { q: 'Applications for the summer internship must be received ___ April 30.', options: ['until', 'by', 'within', 'since'], answer: 'B', explain: 'Hạn chót "chậm nhất là ngày…" → by.' },
      { q: 'The cafeteria will remain closed ___ the renovation is complete.', options: ['by', 'during', 'until', 'within'], answer: 'C', explain: 'Trạng thái kéo dài đến thời điểm hoàn thành; theo sau là mệnh đề → until (cũng là liên từ).' },
      { q: 'Customers may return any item ___ 30 days of purchase for a full refund.', options: ['within', 'during', 'among', 'throughout'], answer: 'A', explain: '"within 30 days of purchase" = trong vòng 30 ngày kể từ khi mua.' },
      { q: 'Ms. Chen accepted the award ___ the entire research team.', options: ['in charge of', 'on behalf of', 'instead', 'according to'], answer: 'B', explain: '"on behalf of" = thay mặt.' },
      { q: 'All employees are expected to comply ___ the new safety regulations.', options: ['to', 'for', 'with', 'by'], answer: 'C', explain: 'Cụm cố định "comply with".' },
      { q: 'There has been a sharp increase ___ demand for electric vehicles this year.', options: ['in', 'on', 'at', 'of'], answer: 'A', explain: '"an increase in + thứ tăng" = sự tăng về.' },
    ],
  },
  {
    title: 'Liên từ vs giới từ',
    category: 'grammar',
    lesson: `
## Bước quyết định: sau chỗ trống là gì?
- **Mệnh đề (S + V chia thì)** → LIÊN TỪ
- **Danh từ / cụm danh từ / V-ing** → GIỚI TỪ
- Đứng đầu câu + dấu phẩy, nối với câu trước (không nối 2 mệnh đề trong 1 câu) → TRẠNG TỪ LIÊN KẾT

## Bảng theo nghĩa
| Nghĩa | Liên từ (+ mệnh đề) | Giới từ (+ N / V-ing) | Trạng từ liên kết (; / . + ,) |
|---|---|---|---|
| Nguyên nhân | because, since, as, now that | because of, due to, owing to, on account of | – |
| Nhượng bộ | although, though, even though, while, whereas | despite, in spite of, notwithstanding | however, nevertheless, nonetheless |
| Điều kiện | if, unless, provided (that), as long as, in case, once | in case of, in the event of, without | otherwise |
| Thời gian | when, while, before, after, until, as soon as, once, since, by the time | during, before, after, until, since, prior to, following, upon | meanwhile, afterward, then |
| Kết quả | so, so that, so…that, such…that | – | therefore, thus, consequently, as a result, hence |
| Bổ sung | and, not only…but also | in addition to, besides, along with | in addition, moreover, furthermore, also |
| Mục đích | so that, in order that | in order to (+ V), for | – |
| Tương phản | but, yet, whereas, while | unlike, instead of, rather than | however, on the other hand, in contrast, instead |

## Ví dụ cặp hay ra
✔ **Although** the weather was bad, the event continued.
✔ **Despite** the bad weather, the event continued.
✔ The flight was delayed **because of** fog. / **because** there was fog.
✔ The project was over budget. **However**, it was completed on time.
✘ However the project was over budget, it was completed on time.

## Liên từ đôi (cặp liên từ)
both A **and** B · either A **or** B · neither A **nor** B · not only A **but (also)** B · whether A **or** B · between A **and** B. Thấy một nửa cặp trong câu → chọn nửa còn lại.

## Một số từ có 2 vai trò
- **since, before, after, until**: vừa là giới từ vừa là liên từ.
- **as**: liên từ (vì / khi / như) và giới từ (với tư cách là: as a manager).
- **once**: liên từ "ngay khi" (Once you register, …).
- **so that** + mệnh đề (để mà) ≠ **so** (vì vậy).

> Mẹo: loại theo ngữ pháp trước (mệnh đề hay danh từ), còn lại 2 đáp án mới xét nghĩa (tương phản hay nguyên nhân).
`,
    questions: [
      { q: '___ the heavy snowfall, all flights departed on schedule.', options: ['Although', 'Despite', 'However', 'Because'], answer: 'B', explain: 'Sau chỗ trống là cụm danh từ "the heavy snowfall", nghĩa tương phản → Despite.' },
      { q: 'The seminar was postponed ___ the guest speaker had a scheduling conflict.', options: ['due to', 'because', 'because of', 'in spite of'], answer: 'B', explain: 'Sau chỗ trống là mệnh đề (S + had) và chỉ nguyên nhân → because.' },
      { q: 'Sales declined in the first quarter. ___, the company remained profitable.', options: ['Although', 'Despite', 'Nevertheless', 'Because'], answer: 'C', explain: 'Đầu câu + dấu phẩy, nối với câu trước, nghĩa tương phản → trạng từ liên kết Nevertheless.' },
      { q: 'Please keep your receipt ___ you need to exchange the item.', options: ['in case', 'in case of', 'so that', 'unless'], answer: 'A', explain: 'Sau là mệnh đề "you need…", nghĩa "phòng khi" → in case.' },
      { q: 'The position requires not only strong technical skills ___ excellent communication abilities.', options: ['and', 'or', 'but also', 'as well'], answer: 'C', explain: 'Cặp "not only … but also".' },
      { q: '___ you complete the online form, a confirmation e-mail will be sent to you.', options: ['Once', 'During', 'Upon', 'Following'], answer: 'A', explain: 'Sau là mệnh đề "you complete…" → liên từ Once (ngay khi). During/Upon/Following là giới từ.' },
    ],
  },
];
