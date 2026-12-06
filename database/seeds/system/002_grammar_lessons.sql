-- SINH TỰ ĐỘNG bởi scripts/build-grammar-seed.mjs – đừng sửa tay, sửa database/seeds/system/grammar/*.mjs rồi chạy lại.
-- 29 chủ điểm, 161 câu luyện. Cần migration 007 trước.
BEGIN;

-- 1. Chủ điểm mẫu
INSERT INTO template_grammar_topics (title, category, lesson, rules, signals, example, suggested_day, sort_order) VALUES
  ('Từ loại & vị trí trong câu', 'grammar', '## Vì sao quan trọng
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
- Sau tính từ sở hữu: my, your, his, her, its, our, their, sở hữu cách ''s → our **commitment**, the company''s **success**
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
✘ The proposal requires **approve** from the director. (sau động từ "requires" cần tân ngữ → approval)', NULL, NULL, NULL, NULL, 1),
  ('Thì động từ', 'grammar', '## Cách làm nhanh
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

> Mẹo: nếu câu có 2 mệnh đề, thì của mệnh đề kia là manh mối mạnh nhất (QKĐ ↔ QKHT, HTĐ ↔ will).', NULL, NULL, NULL, NULL, 2),
  ('Hòa hợp chủ ngữ – động từ', 'grammar', '## Nguyên tắc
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

> Bẫy hay gặp: chủ ngữ số ít + cụm giới từ có danh từ số nhiều đứng sát động từ (The cost of the repairs ___).', NULL, NULL, NULL, NULL, 3),
  ('Câu bị động', 'grammar', '## Khi nào dùng bị động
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

> Bẫy: 4 đáp án thường gồm V nguyên, V-ing, V3, "being V3". Câu "is ___" mà sau trống không có tân ngữ → V3; có tân ngữ → V-ing (tiếp diễn).', NULL, NULL, NULL, NULL, 4),
  ('V-ing và to V', 'grammar', '## Động từ + TO V (dự định, mong muốn, hướng tới tương lai)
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

> Mẹo: chỗ trống sau giới từ → V-ing (hoặc danh từ). Chỗ trống sau "to" → kiểm tra "to" là giới từ (look forward to) hay to-infinitive (plan to).', NULL, NULL, NULL, NULL, 5),
  ('Đại từ', 'grammar', '## Bảng đại từ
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

> Bẫy: "its" (của nó) ≠ "it''s" (it is). Tên công ty / tổ chức → dùng **its** / **it** (số ít).', NULL, NULL, NULL, NULL, 6),
  ('Giới từ', 'grammar', '## Giới từ thời gian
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

> Mẹo: đọc danh từ / động từ đứng TRƯỚC chỗ trống – thường nó "chọn" giới từ (cụm cố định).', NULL, NULL, NULL, NULL, 7),
  ('Liên từ vs giới từ', 'grammar', '## Bước quyết định: sau chỗ trống là gì?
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

> Mẹo: loại theo ngữ pháp trước (mệnh đề hay danh từ), còn lại 2 đáp án mới xét nghĩa (tương phản hay nguyên nhân).', NULL, NULL, NULL, NULL, 8),
  ('Mệnh đề quan hệ', 'grammar', '## Chức năng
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

> Mẹo: chỗ trống sau danh từ chỉ người + động từ chia thì → who. Thấy "danh từ + ___ + danh từ + động từ" → whose.', NULL, NULL, NULL, NULL, 9),
  ('Câu điều kiện', 'grammar', '## Ba loại cơ bản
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
- **whether** (liệu… hay không) khác if: Please confirm **whether** you will attend.', NULL, NULL, NULL, NULL, 10),
  ('So sánh', 'grammar', '## Ba dạng so sánh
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

> Bẫy: chọn dạng TÍNH TỪ hay TRẠNG TỪ trước, rồi mới chọn mức so sánh. "The new printer works ___ than the old one" → trạng từ (works) + hơn → more quickly.', NULL, NULL, NULL, NULL, 11),
  ('Từ vựng & collocation', 'grammar', '## Dạng câu từ vựng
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
- **affect** (v) / **effect** (n); **lend** / **borrow**; **rise** (nội) / **raise** (ngoại); **remind** sb of / **remember**; **say** / **tell** sb; **expect** / **anticipate** (+ V-ing); **accept** / **except**; **personal** / **personnel** (nhân sự); **economic** / **economical** (tiết kiệm); **considerate** / **considerable**; **reliable** / **reliant on**.', NULL, NULL, NULL, NULL, 12),
  ('Phân từ làm tính từ (V-ing / V3)', 'grammar', '## Quy tắc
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
- Chủ ngữ của câu chính là người làm → **V-ing**: **Founded** in 1990, the company… (công ty được thành lập → V3); **Using** the new software, staff can… (staff dùng → V-ing).', NULL, NULL, NULL, NULL, 13),
  ('Danh từ đếm được & lượng từ', 'grammar', '## Danh từ không đếm được hay gặp trong TOEIC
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
- **the**: đã xác định, duy nhất, so sánh nhất, số thứ tự (the first), the + tên tổ chức / khách sạn / tàu.', 'Đếm được: a/an, many, few, a few, several, a number of, each/every (+ N số ít).
Không đếm được: much, little, a little, an amount of, a great deal of.
Cả hai: some, any, a lot of, all, most, no, plenty of.', 'Đáp án là các lượng từ hoặc N số ít / số nhiều; xem danh từ sau chỗ trống đếm được hay không.', '___ employee must wear a badge. → Every', 10, 14),
  ('Động từ khuyết thiếu', 'grammar', '## Quy tắc ngữ pháp
- Modal + **V nguyên mẫu**: must **submit**, should **contact**, may **experience**.
- Bị động: modal + **be + V3**: must **be submitted**.
- Hoàn thành: modal + **have + V3**: should **have arrived**.
- Không chia theo ngôi, không thêm -s, không đi với to (trừ ought to, have to, be able to, need to).

## Nghĩa
| Modal | Nghĩa | Ví dụ |
|---|---|---|
| must / have to | bắt buộc | All staff **must** complete the training. |
| must not (mustn''t) | cấm | You **must not** share your password. |
| don''t have to / need not | không cần | You **don''t have to** bring a laptop. |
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

> Mẹo: thấy will/can/must/should… ngay trước chỗ trống → loại hết V-ing, V-ed, to V, chỉ chọn V nguyên mẫu (hoặc be V3).', 'Modal + V nguyên mẫu (không to, không chia).
must / have to: bắt buộc · should / ought to: nên · may / might / could: có thể · can / be able to: khả năng.
Modal + have V3: phỏng đoán / tiếc nuối về quá khứ.', 'Sau will, can, must, should, may… chỗ trống là V nguyên mẫu (hoặc be + V3 nếu bị động).', 'Visitors must ___ at the front desk. → register', 6, 15),
  ('Câu giả định (suggest / require that…)', 'grammar', '## Cấu trúc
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

> Bẫy: chủ ngữ số ít (he, the client, each employee) mà đáp án đúng lại là V không có -s → đây chính là dấu hiệu câu giả định.', 'suggest, recommend, request, require, ask, insist, propose, demand + that + S + V NGUYÊN MẪU (không chia, không -s).
It is essential / important / necessary / imperative / vital that + S + V nguyên mẫu.', 'Có động từ / tính từ "đề nghị, yêu cầu, quan trọng" + that; chủ ngữ số ít nhưng đáp án có V không -s.', 'The manager requested that each employee ___ the form. → submit', 9, 16),
  ('Trạng từ dễ nhầm', 'grammar', '## Cặp trạng từ đổi nghĩa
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
- **yet**: chưa (phủ định / câu hỏi, cuối câu hoặc ngay sau not): has **not yet** shipped / hasn''t shipped **yet**.
- **still**: vẫn còn (khẳng định trước động từ; phủ định trước auxiliary): is **still** pending / **still** hasn''t replied.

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
- **too + adj + to V** (quá… không thể); **adj + enough + to V** (đủ… để); **enough + N**.', 'hard (chăm, khó) / hardly (hầu như không) · late (muộn) / lately (gần đây) · near (gần) / nearly (gần như) · high / highly (rất) · close / closely (sát sao).
already (rồi – khẳng định) · yet (chưa – phủ định, câu hỏi) · still (vẫn).', '4 đáp án là trạng từ khác nghĩa; hoặc cặp adj / adv cùng gốc nhưng khác nghĩa.', 'The shipment has ___ arrived. → already / not arrived ___ → yet', 23, 17),
  ('Cặp liên từ (both…and, either…or…)', 'grammar', '## Các cặp liên từ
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
- **Neither / Nor** đầu mệnh đề: I didn''t attend, and **neither did** she.

## Lỗi hay gặp
- both … **or** ✘ → both … **and** ✔
- neither … **or** ✘ → neither … **nor** ✔
- **whether** … or not; **whether** + to V: decide **whether to accept** the offer. ✘ if to accept.', 'both A and B · either A or B · neither A nor B · not only A but (also) B · whether A or B · between A and B.
A và B phải cùng dạng (song song): N – N, V – V, adj – adj.', 'Trong câu đã có một nửa của cặp (both, either, neither, not only, whether) → chọn nửa còn lại.', 'Applicants must have ___ a degree and two years of experience. → both', 7, 18),
  ('Mệnh đề danh từ (that / whether / what / wh-)', 'grammar', '## Mệnh đề danh từ là gì
Một mệnh đề (S + V) đóng vai trò **danh từ**: làm chủ ngữ, tân ngữ, hoặc sau giới từ / be.
✔ **What the customers want** is faster delivery. (chủ ngữ)
✔ We need to know **whether the venue is available**. (tân ngữ)

## Chọn từ nối
| Từ | Dùng khi | Ví dụ |
|---|---|---|
| that | mệnh đề **đầy đủ**, nghĩa "rằng" | The report shows **that** sales increased. |
| what | mệnh đề **thiếu** chủ ngữ / tân ngữ, = "điều mà" | This is **what** we ordered. |
| whether / if | "liệu … có … không" (mệnh đề đầy đủ) | Please confirm **whether** you can attend. |
| who / whom | người | We don''t know **who** will replace her. |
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

> Bẫy: "which" không mở đầu mệnh đề danh từ khi không có lựa chọn cụ thể; "that" không đứng sau giới từ (✘ depends on that).', 'Mệnh đề danh từ làm chủ ngữ / tân ngữ: that (rằng), whether / if (liệu), what (điều mà), who / when / where / why / how.
What = the thing that (không có danh từ trước). Whether đứng đầu câu, trước to V, sau giới từ; if thì không.', 'Chỗ trống sau động từ (know, ask, decide, confirm, determine…) hoặc đầu câu làm chủ ngữ; 4 đáp án là that / what / whether / which.', '___ the event will be held outdoors depends on the weather. → Whether', 8, 19),
  ('Rút gọn mệnh đề & phân từ', 'grammar', '## Rút gọn mệnh đề trạng ngữ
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
✔ When **submitted** late, reports will not be accepted. (reports bị nộp → V3)', 'Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: When/While/After/Before + V-ing (chủ động), When/If/Once/Unless + V3 (bị động).
Cụm phân từ đầu câu: V-ing (chủ ngữ tự làm) / V3 (chủ ngữ bị tác động) / Having V3 (làm xong trước).', 'Sau when / before / after / once / unless / if là chỗ trống, không có chủ ngữ; hoặc chỗ trống đầu câu trước dấu phẩy.', 'When ___ the form, please use black ink. → completing', 11, 20),
  ('Đảo ngữ', 'grammar', '## Cấu trúc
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
- He didn''t attend, and **neither / nor did** I.

## Đảo ngữ với trạng từ nơi chốn (không cần trợ động từ)
**Enclosed is** a copy of the invoice. / **Attached are** the documents you requested. (rất hay gặp trong thư)', 'Trạng từ phủ định / hạn chế đầu câu → đảo trợ động từ lên trước chủ ngữ: Never, Rarely, Seldom, Hardly, Not only, Only when / Only after / Only by, Under no circumstances, At no time, Little.
Đảo ngữ điều kiện: Should / Were / Had + S.', 'Câu bắt đầu bằng chỗ trống + trợ động từ (did, has, will, can) + chủ ngữ.', '___ had the meeting started when the fire alarm rang. → Hardly', 26, 21),
  ('Động từ nội / ngoại & cặp dễ nhầm', 'grammar', '## Nội động từ (không có tân ngữ)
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
- **explain** sth **to** sb (✘ explain sb sth).', 'Ngoại động từ cần tân ngữ (raise, lay, discuss, attend, reach, contact); nội động từ không có tân ngữ, không có bị động (rise, lie, arrive, occur, happen, respond to).
Một số ngoại động từ KHÔNG đi với giới từ: discuss, attend, contact, reach, approach, enter, answer, mention.', '4 đáp án là động từ gần nghĩa; kiểm tra sau chỗ trống có tân ngữ / giới từ không.', 'The company plans to ___ prices next year. → raise (không phải rise)', 23, 22),
  ('Part 6 – các dạng câu', 'reading', '## Cấu trúc Part 6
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

> Mẹo: ngày trong dòng "Date:" của e-mail rất quan trọng cho câu hỏi thì (sự kiện trước hay sau ngày gửi).', NULL, NULL, NULL, NULL, 23),
  ('Part 6 – điền câu vào đoạn', 'reading', '## Đặc điểm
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
- B4. Nếu còn phân vân: chọn câu **liên kết cả hai phía**, không chỉ một phía.', NULL, NULL, NULL, NULL, 24),
  ('Part 7 – chiến lược & các loại văn bản', 'reading', '## Cấu trúc Part 7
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
- Câu hỏi đoạn ba thường có 1–2 câu cần **kết hợp 2 văn bản** – làm các câu "1 văn bản" trước.', '54 câu, ~55 phút: 29 câu đoạn đơn (10 đoạn), 25 câu đoạn kép / ba (5 bộ).
Đọc câu hỏi trước → xác định từ khóa → scan văn bản → tìm câu chứa thông tin → so với đáp án đã PARAPHRASE.', 'Đáp án đúng hiếm khi lặp nguyên văn văn bản – thường dùng từ đồng nghĩa / diễn đạt khác.', 'Văn bản: "will be closed for renovations" → Đáp án: "It is being remodeled."', 15, 25),
  ('Part 7 – câu hỏi ý chính & chi tiết', 'reading', '## Câu hỏi ý chính / mục đích (~10–15%)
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
| quarterly | every three months |', 'Ý chính / mục đích: What is the purpose of…, Why was … written → đọc đoạn đầu.
Chi tiết: What / When / Where / How much… → scan từ khóa, đọc câu chứa nó.
Đáp án đúng = paraphrase, không lặp nguyên văn.', 'Câu hỏi có "purpose / mainly / primarily / main topic" → ý chính; có tên riêng, số, ngày → chi tiết.', 'What is the purpose of the e-mail? → câu "I am writing to…" thường nằm ở đoạn đầu.', 16, 26),
  ('Part 7 – NOT true, suy luận & từ đồng nghĩa', 'reading', '## Câu NOT true / NOT mentioned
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
Xem chủ điểm "Part 7 – điền câu & ý định trong tin nhắn".', 'NOT true / NOT mentioned: tìm 3 đáp án CÓ trong bài, loại trừ → còn lại là đáp án.
Suy luận (suggested / implied / most likely): đáp án được bài ủng hộ, không cần nói thẳng nhưng không được "tưởng tượng".
Đồng nghĩa: thay từ vào câu gốc, chọn nghĩa hợp NGỮ CẢNH.', 'Câu hỏi có NOT, indicated, suggested, implied, most likely, "closest in meaning to".', 'The word "cover" in paragraph 2, line 3, is closest in meaning to → "pay for" (cover the cost)', 20, 27),
  ('Part 7 – điền câu & ý định trong tin nhắn', 'reading', '## Câu chèn câu (sentence insertion)
Dạng: In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?
- Đọc **câu cho sẵn trước**, gạch chân: đại từ (this, these, it, they, such), từ nối (however, also, as a result), "the + N", từ chỉ thời gian (then, after that).
- Từ đó đoán **câu trước** phải nói gì → tìm trong bài.
- Thử đặt vào từng vị trí, đọc liền câu trước – câu chèn – câu sau.
- Thường **1 câu hỏi / đoạn có vị trí đánh dấu**, nên làm cuối cùng sau khi đã nắm nội dung bài.

✔ Câu cho sẵn: "**These** include a fitness center and a rooftop pool." → câu trước phải nhắc đến các tiện ích (amenities / facilities).

## Câu hỏi ý định trong tin nhắn (text message / online chat)
Dạng: At 10:08 A.M., what does Ms. Wu most likely mean when she writes, "You''re a lifesaver"?
- Đọc **ngữ cảnh trước** câu được trích (2–3 tin), và câu trả lời **sau** nó.
- Câu trích thường là thành ngữ / câu ngắn: "I''m on it." (tôi làm ngay), "That works for me." (đồng ý), "Not there." (không tìm thấy), "Tell me about it." (tôi đồng ý), "I''ll take care of it.", "Go ahead.", "No problem.", "Sounds good.", "I wish I could." (tiếc là không thể).
- Đáp án đúng nói **ý định / chức năng** (đồng ý, từ chối, đề nghị giúp, xác nhận), không dịch nghĩa đen.

## Một số câu trích hay gặp
| Câu | Ý định |
|---|---|
| I''m on it. / I''ll handle it. | nhận làm ngay |
| That works for me. / Sounds good. | đồng ý với đề xuất |
| I wish I could. | từ chối lịch sự |
| You read my mind. | đồng ý, đang định đề xuất điều đó |
| It''s not up to me. | không có quyền quyết định |
| Let me check. | sẽ kiểm tra thông tin |
| Don''t mention it. | đáp lại lời cảm ơn |
| I''m afraid not. | trả lời không (lịch sự) |', 'Điền câu: "In which of the positions marked [1]–[4] does the following sentence best belong?" → tìm đại từ / từ nối / "the + N" trong câu cho sẵn, đặt vào vị trí liên kết được cả trước & sau.
Ý định trong chat: đọc 2–3 tin nhắn TRƯỚC câu được hỏi; nghĩa đen thường không phải đáp án.', 'Câu hỏi có [1] [2] [3] [4] hoặc "At 10:08 A.M., what does Ms. Wu most likely mean when she writes, …?"', '"You''re a lifesaver." → Cô ấy biết ơn vì được giúp kịp lúc.', 17, 28),
  ('Part 7 – đoạn kép & đoạn ba', 'reading', '## Cấu trúc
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
- Ngày trong e-mail sau so với hạn chót trong e-mail trước (gửi trễ hạn?).', '5 câu / bộ. Thường 1–2 câu cần KẾT HỢP thông tin từ 2 văn bản (vd: giá ở văn bản 1 + số lượng ở văn bản 2).
Làm theo thứ tự: câu chỉ hỏi về 1 văn bản trước, câu kết hợp sau.', 'Câu hỏi nhắc thông tin ở văn bản này nhưng đáp án phụ thuộc điều kiện / bảng ở văn bản khác.', 'E-mail 1: giảm 10% cho nhóm từ 50 người · E-mail 2: 55 khách → khách được giảm giá.', 18, 29)
ON CONFLICT (title) DO UPDATE SET
  category      = EXCLUDED.category,
  lesson        = EXCLUDED.lesson,
  sort_order    = EXCLUDED.sort_order,
  rules         = coalesce(EXCLUDED.rules, template_grammar_topics.rules),
  signals       = coalesce(EXCLUDED.signals, template_grammar_topics.signals),
  example       = coalesce(EXCLUDED.example, template_grammar_topics.example),
  suggested_day = coalesce(EXCLUDED.suggested_day, template_grammar_topics.suggested_day);

-- 2. Câu luyện (thay toàn bộ)
DELETE FROM template_grammar_questions WHERE topic_id IN (SELECT id FROM template_grammar_topics WHERE title IN ('Từ loại & vị trí trong câu', 'Thì động từ', 'Hòa hợp chủ ngữ – động từ', 'Câu bị động', 'V-ing và to V', 'Đại từ', 'Giới từ', 'Liên từ vs giới từ', 'Mệnh đề quan hệ', 'Câu điều kiện', 'So sánh', 'Từ vựng & collocation', 'Phân từ làm tính từ (V-ing / V3)', 'Danh từ đếm được & lượng từ', 'Động từ khuyết thiếu', 'Câu giả định (suggest / require that…)', 'Trạng từ dễ nhầm', 'Cặp liên từ (both…and, either…or…)', 'Mệnh đề danh từ (that / whether / what / wh-)', 'Rút gọn mệnh đề & phân từ', 'Đảo ngữ', 'Động từ nội / ngoại & cặp dễ nhầm', 'Part 6 – các dạng câu', 'Part 6 – điền câu vào đoạn', 'Part 7 – chiến lược & các loại văn bản', 'Part 7 – câu hỏi ý chính & chi tiết', 'Part 7 – NOT true, suy luận & từ đồng nghĩa', 'Part 7 – điền câu & ý định trong tin nhắn', 'Part 7 – đoạn kép & đoạn ba'));
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The new software allows employees to access client files more ___.', ARRAY['easy', 'easily', 'ease', 'easier']::text[], 'B', 'Bổ nghĩa cho động từ "access" (more + adv). "more easily" là so sánh hơn của trạng từ.', 1),
    (5, NULL, 'Ms. Patel was recognized for her ___ to the company''s expansion into Asia.', ARRAY['contribute', 'contributed', 'contribution', 'contributive']::text[], 'C', 'Sau tính từ sở hữu "her" cần danh từ → contribution (sự đóng góp). "contribution to" là cụm cố định.', 2),
    (5, NULL, 'All applicants must submit their forms by Friday to be considered ___ for the position.', ARRAY['eligibility', 'eligible', 'eligibly', 'eligibleness']::text[], 'B', 'Sau động từ nối "be considered" cần tính từ → eligible (đủ điều kiện). Cụm "eligible for".', 3),
    (5, NULL, 'The hotel''s conference rooms were ___ renovated last spring.', ARRAY['complete', 'completion', 'completely', 'completing']::text[], 'C', 'Giữa trợ động từ "were" và phân từ "renovated" → trạng từ completely.', 4),
    (5, NULL, 'Customers have expressed strong ___ with the updated mobile app.', ARRAY['satisfy', 'satisfied', 'satisfying', 'satisfaction']::text[], 'D', 'Sau tính từ "strong" và là tân ngữ của "expressed" → danh từ satisfaction. "satisfaction with" = hài lòng với.', 5),
    (5, NULL, 'The marketing team prepared a ___ analysis of competitor pricing.', ARRAY['thorough', 'thoroughly', 'thoroughness', 'more thoroughly']::text[], 'A', 'a + ___ + danh từ "analysis" → tính từ thorough (kỹ lưỡng).', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Từ loại & vị trí trong câu';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Mr. Tanaka ___ as the head of the accounting department since 2018.', ARRAY['serves', 'served', 'has served', 'will serve']::text[], 'C', '"since 2018" (từ mốc quá khứ đến nay) → hiện tại hoàn thành has served.', 1),
    (5, NULL, 'Please inform the front desk as soon as your guests ___.', ARRAY['arrive', 'will arrive', 'arrived', 'are arriving']::text[], 'A', 'Sau "as soon as" dùng hiện tại đơn để chỉ tương lai → arrive.', 2),
    (5, NULL, 'By the time the director arrived, the team ___ the presentation.', ARRAY['already finishes', 'has already finished', 'had already finished', 'will already finish']::text[], 'C', '"By the time + QKĐ (arrived)" → hành động xảy ra trước dùng quá khứ hoàn thành.', 3),
    (5, NULL, 'The company ___ its annual shareholders'' meeting next Thursday in Boston.', ARRAY['held', 'has held', 'will hold', 'had held']::text[], 'C', '"next Thursday" → tương lai will hold.', 4),
    (5, NULL, 'Over the past five years, online sales ___ steadily.', ARRAY['grow', 'grew', 'have grown', 'will grow']::text[], 'C', '"Over the past five years" kéo dài đến hiện tại → hiện tại hoàn thành.', 5),
    (5, NULL, 'Our technicians ___ the server upgrade at the moment, so the website may be slow.', ARRAY['perform', 'are performing', 'performed', 'have performed']::text[], 'B', '"at the moment" → hiện tại tiếp diễn.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Thì động từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The results of the customer survey ___ that most clients prefer online booking.', ARRAY['shows', 'show', 'showing', 'has shown']::text[], 'B', 'Chủ ngữ chính là "results" (số nhiều); "of the customer survey" chỉ là cụm chen → show.', 1),
    (5, NULL, 'Each of the participants ___ a certificate at the end of the workshop.', ARRAY['receive', 'receiving', 'receives', 'have received']::text[], 'C', '"Each of + N số nhiều" → động từ số ít receives.', 2),
    (5, NULL, 'A number of local businesses ___ agreed to sponsor the festival.', ARRAY['has', 'have', 'is', 'was']::text[], 'B', '"A number of + N số nhiều" = nhiều → động từ số nhiều have.', 3),
    (5, NULL, 'The office equipment ___ inspected every six months.', ARRAY['are', 'were', 'is', 'have been']::text[], 'C', '"equipment" là danh từ không đếm được → số ít is.', 4),
    (5, NULL, 'Ms. Lopez, together with her two assistants, ___ the trade show next week.', ARRAY['attend', 'are attending', 'is attending', 'have attended']::text[], 'C', '"together with…" không cộng vào chủ ngữ; chủ ngữ chính là Ms. Lopez (số ít); "next week" → is attending.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Hòa hợp chủ ngữ – động từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'All expense reports must ___ to the finance department by the end of the month.', ARRAY['submit', 'submitting', 'be submitted', 'have submitted']::text[], 'C', 'Chủ ngữ "reports" không tự nộp, sau chỗ trống không có tân ngữ → bị động must be submitted.', 1),
    (5, NULL, 'The annual awards ceremony ___ at the Grand Hotel last Saturday.', ARRAY['was held', 'held', 'has held', 'holding']::text[], 'A', 'Buổi lễ "được tổ chức", không có tân ngữ, "last Saturday" → was held.', 2),
    (5, NULL, 'Employees are ___ to wear their identification badges at all times.', ARRAY['require', 'requiring', 'required', 'requirement']::text[], 'C', 'Cấu trúc "be required to V" (được yêu cầu làm gì).', 3),
    (5, NULL, 'The shipment ___ yesterday afternoon, two days ahead of schedule.', ARRAY['was arrived', 'arrived', 'has been arrived', 'is arriving']::text[], 'B', '"arrive" là nội động từ, không có bị động; "yesterday" → arrived.', 4),
    (5, NULL, 'The new branch office is fully ___ with state-of-the-art video conferencing systems.', ARRAY['equip', 'equipping', 'equipment', 'equipped']::text[], 'D', '"be equipped with" (được trang bị) – bị động / tính từ V3.', 5),
    (5, NULL, 'The marketing director is currently ___ the results of the campaign.', ARRAY['analyzed', 'analyzing', 'being analyzed', 'analysis']::text[], 'B', 'Có tân ngữ "the results" sau chỗ trống và "currently" → chủ động tiếp diễn is analyzing.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Câu bị động';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'We look forward to ___ you at our grand opening next month.', ARRAY['see', 'seeing', 'be seen', 'have seen']::text[], 'B', '"look forward to" – "to" là giới từ → V-ing.', 1),
    (5, NULL, 'The board has decided ___ the merger until market conditions improve.', ARRAY['postpone', 'postponing', 'to postpone', 'postponed']::text[], 'C', '"decide + to V".', 2),
    (5, NULL, 'The consultant recommended ___ the old filing system with a cloud-based solution.', ARRAY['replace', 'to replace', 'replacing', 'replaced']::text[], 'C', '"recommend + V-ing" (khi không có tân ngữ người).', 3),
    (5, NULL, 'Visitors are not allowed ___ photographs inside the museum.', ARRAY['take', 'taking', 'to take', 'taken']::text[], 'C', '"allow + O + to V" → bị động "be allowed to V".', 4),
    (5, NULL, 'You can reduce printing costs by ___ documents on both sides of the paper.', ARRAY['print', 'printing', 'to print', 'printed']::text[], 'B', 'Sau giới từ "by" → V-ing.', 5),
    (5, NULL, 'The supervisor had the new interns ___ the safety manual before starting work.', ARRAY['read', 'to read', 'reading', 'reads']::text[], 'A', '"have + O (người) + V nguyên mẫu" (nhờ / bảo ai làm).', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'V-ing và to V';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Ms. Ahmed prepared the entire budget proposal by ___.', ARRAY['she', 'her', 'hers', 'herself']::text[], 'D', '"by + oneself" = tự mình làm → herself.', 1),
    (5, NULL, 'Clearwater Inc. announced that ___ quarterly profits exceeded expectations.', ARRAY['it', 'its', 'their', 'theirs']::text[], 'B', 'Trước danh từ "quarterly profits" cần tính từ sở hữu; chủ thể là một công ty (số ít) → its.', 2),
    (5, NULL, '___ who are interested in the training session should sign up by Friday.', ARRAY['Anyone', 'Those', 'They', 'Whoever']::text[], 'B', '"Those who + V số nhiều (are)" = những người mà.', 3),
    (5, NULL, 'If you cannot attend the meeting, please ask one of your colleagues to take notes for ___.', ARRAY['you', 'your', 'yours', 'yourself']::text[], 'A', 'Sau giới từ "for" cần tân ngữ; người ghi chép là đồng nghiệp, không phải chính bạn → you.', 4),
    (5, NULL, 'The salaries offered by our company are higher than ___ of most competitors.', ARRAY['that', 'those', 'them', 'theirs']::text[], 'B', 'Thay cho danh từ số nhiều đã nhắc "salaries" → those of.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Đại từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Applications for the summer internship must be received ___ April 30.', ARRAY['until', 'by', 'within', 'since']::text[], 'B', 'Hạn chót "chậm nhất là ngày…" → by.', 1),
    (5, NULL, 'The cafeteria will remain closed ___ the renovation is complete.', ARRAY['by', 'during', 'until', 'within']::text[], 'C', 'Trạng thái kéo dài đến thời điểm hoàn thành; theo sau là mệnh đề → until (cũng là liên từ).', 2),
    (5, NULL, 'Customers may return any item ___ 30 days of purchase for a full refund.', ARRAY['within', 'during', 'among', 'throughout']::text[], 'A', '"within 30 days of purchase" = trong vòng 30 ngày kể từ khi mua.', 3),
    (5, NULL, 'Ms. Chen accepted the award ___ the entire research team.', ARRAY['in charge of', 'on behalf of', 'instead', 'according to']::text[], 'B', '"on behalf of" = thay mặt.', 4),
    (5, NULL, 'All employees are expected to comply ___ the new safety regulations.', ARRAY['to', 'for', 'with', 'by']::text[], 'C', 'Cụm cố định "comply with".', 5),
    (5, NULL, 'There has been a sharp increase ___ demand for electric vehicles this year.', ARRAY['in', 'on', 'at', 'of']::text[], 'A', '"an increase in + thứ tăng" = sự tăng về.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Giới từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, '___ the heavy snowfall, all flights departed on schedule.', ARRAY['Although', 'Despite', 'However', 'Because']::text[], 'B', 'Sau chỗ trống là cụm danh từ "the heavy snowfall", nghĩa tương phản → Despite.', 1),
    (5, NULL, 'The seminar was postponed ___ the guest speaker had a scheduling conflict.', ARRAY['due to', 'because', 'because of', 'in spite of']::text[], 'B', 'Sau chỗ trống là mệnh đề (S + had) và chỉ nguyên nhân → because.', 2),
    (5, NULL, 'Sales declined in the first quarter. ___, the company remained profitable.', ARRAY['Although', 'Despite', 'Nevertheless', 'Because']::text[], 'C', 'Đầu câu + dấu phẩy, nối với câu trước, nghĩa tương phản → trạng từ liên kết Nevertheless.', 3),
    (5, NULL, 'Please keep your receipt ___ you need to exchange the item.', ARRAY['in case', 'in case of', 'so that', 'unless']::text[], 'A', 'Sau là mệnh đề "you need…", nghĩa "phòng khi" → in case.', 4),
    (5, NULL, 'The position requires not only strong technical skills ___ excellent communication abilities.', ARRAY['and', 'or', 'but also', 'as well']::text[], 'C', 'Cặp "not only … but also".', 5),
    (5, NULL, '___ you complete the online form, a confirmation e-mail will be sent to you.', ARRAY['Once', 'During', 'Upon', 'Following']::text[], 'A', 'Sau là mệnh đề "you complete…" → liên từ Once (ngay khi). During/Upon/Following là giới từ.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Liên từ vs giới từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Employees ___ wish to attend the training session should contact Ms. Kim.', ARRAY['who', 'whom', 'whose', 'which']::text[], 'A', 'Thay cho người, sau chỗ trống là động từ "wish" (thiếu chủ ngữ) → who.', 1),
    (5, NULL, 'We partnered with a firm ___ designs have won several international awards.', ARRAY['who', 'which', 'whose', 'that']::text[], 'C', 'Sau chỗ trống là danh từ "designs" + động từ → sở hữu whose.', 2),
    (5, NULL, 'The documents ___ to this e-mail contain the revised contract terms.', ARRAY['attach', 'attaching', 'attached', 'are attached']::text[], 'C', 'MĐQH rút gọn bị động (which are attached) → attached. Động từ chính của câu là "contain".', 3),
    (5, NULL, 'The conference center, ___ was renovated last year, can host up to 2,000 guests.', ARRAY['that', 'which', 'where', 'what']::text[], 'B', 'Sau dấu phẩy không dùng that; thay cho vật, làm chủ ngữ → which.', 4),
    (5, NULL, 'The firm received over 200 applications, most of ___ came from recent graduates.', ARRAY['them', 'which', 'whom', 'whose']::text[], 'B', '"most of which" thay cho "applications" (vật) để nối 2 mệnh đề. "them" không nối được mệnh đề.', 5),
    (5, NULL, 'This is the hotel ___ the annual sales conference will be held.', ARRAY['which', 'where', 'whose', 'what']::text[], 'B', 'Sau chỗ trống là mệnh đề đầy đủ (bị động, không thiếu thành phần), chỉ nơi chốn → where.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Mệnh đề quan hệ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, '___ you require further assistance, please contact our customer service team.', ARRAY['Should', 'Had', 'Were', 'Unless']::text[], 'A', 'Đảo ngữ điều kiện loại 1: Should + S + V nguyên mẫu (require).', 1),
    (5, NULL, 'If the marketing budget ___ approved, the campaign will launch in May.', ARRAY['is', 'will be', 'would be', 'had been']::text[], 'A', 'Mệnh đề chính "will launch" → loại 1, mệnh đề If dùng hiện tại đơn: is approved.', 2),
    (5, NULL, '___ we known about the road closure, we would have taken another route.', ARRAY['If', 'Should', 'Had', 'Were']::text[], 'C', 'Đảo ngữ loại 3: Had + S + V3 (known), mệnh đề chính would have taken.', 3),
    (5, NULL, 'Tickets will not be refunded ___ the event is canceled by the organizer.', ARRAY['unless', 'if not', 'otherwise', 'without']::text[], 'A', '"unless" = trừ khi, theo sau là mệnh đề.', 4),
    (5, NULL, 'If the company had more warehouse space, it ___ larger orders.', ARRAY['accepts', 'will accept', 'would accept', 'would have accepted']::text[], 'C', 'If + QKĐ (had) → loại 2, mệnh đề chính would + V.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Câu điều kiện';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The new model is ___ lighter than the previous version, weighing only 1.2 kilograms.', ARRAY['very', 'much', 'most', 'more']::text[], 'B', 'Nhấn mạnh so sánh hơn (lighter than) dùng much/far/even, không dùng very.', 1),
    (5, NULL, 'Grandview Hotel is one of the ___ hotels in the downtown area.', ARRAY['popular', 'more popular', 'most popular', 'popularity']::text[], 'C', '"one of the + so sánh nhất + N số nhiều" → most popular.', 2),
    (5, NULL, 'Please respond to customer inquiries as ___ as possible.', ARRAY['prompt', 'promptly', 'more prompt', 'promptness']::text[], 'B', 'as … as bổ nghĩa cho động từ "respond" → trạng từ promptly.', 3),
    (5, NULL, 'This year''s conference attracted ___ participants than last year''s event.', ARRAY['many', 'most', 'more', 'much']::text[], 'C', 'Có "than" → so sánh hơn more (participants đếm được).', 4),
    (5, NULL, 'The ___ you submit your application, the sooner you will receive a response.', ARRAY['early', 'earlier', 'earliest', 'more early']::text[], 'B', 'Cấu trúc "The + so sánh hơn …, the + so sánh hơn" → earlier.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'So sánh';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The revised travel policy will ___ effect on the first of next month.', ARRAY['make', 'take', 'do', 'have']::text[], 'B', 'Cụm cố định "take effect" = có hiệu lực.', 1),
    (5, NULL, 'To ___ the growing demand, the factory added a second production shift.', ARRAY['reach', 'meet', 'fill', 'gain']::text[], 'B', '"meet demand" = đáp ứng nhu cầu.', 2),
    (5, NULL, 'Prices listed in the catalog are ___ to change without notice.', ARRAY['subject', 'likely', 'possible', 'responsible']::text[], 'A', '"be subject to change" = có thể thay đổi.', 3),
    (5, NULL, 'Guests staying at the resort receive a ___ breakfast each morning.', ARRAY['complimentary', 'complementary', 'compliant', 'competitive']::text[], 'A', '"complimentary" = miễn phí (đi kèm). "complementary" = bổ sung cho nhau.', 4),
    (5, NULL, 'The research team will ___ a survey to measure customer satisfaction.', ARRAY['conduct', 'perform', 'proceed', 'operate']::text[], 'A', 'Collocation "conduct a survey".', 5),
    (5, NULL, 'The museum will be ___ closed while the east wing is being renovated.', ARRAY['temporarily', 'shortly', 'previously', 'promptly']::text[], 'A', '"temporarily closed" = tạm đóng cửa, hợp nghĩa với "while … being renovated".', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Từ vựng & collocation';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Please review the ___ schedule and confirm your availability by Thursday.', ARRAY['revise', 'revising', 'revised', 'revision']::text[], 'C', 'Lịch "được sửa đổi" → V3 revised.', 1),
    (5, NULL, 'Only ___ candidates with at least five years of experience will be interviewed.', ARRAY['qualify', 'qualifying', 'qualified', 'qualification']::text[], 'C', '"qualified candidates" = ứng viên đủ năng lực (tính từ V3).', 2),
    (5, NULL, 'The sales figures for the third quarter were quite ___.', ARRAY['encourage', 'encouraged', 'encouraging', 'encouragement']::text[], 'C', 'Số liệu gây cảm giác khích lệ (vật gây cảm xúc) → encouraging.', 3),
    (5, NULL, 'Due to ___ costs, the restaurant has raised its menu prices.', ARRAY['rise', 'rising', 'risen', 'raised']::text[], 'B', '"rise" là nội động từ, chi phí tự tăng → rising costs.', 4),
    (5, NULL, '___ in 1985, Halvorsen Shipping now operates in over 40 countries.', ARRAY['Founding', 'Founded', 'To found', 'Founder']::text[], 'B', 'Chủ ngữ "Halvorsen Shipping" được thành lập → cụm phân từ bị động Founded.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Phân từ làm tính từ (V-ing / V3)';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The new hires received ___ useful advice from their mentors during orientation.', ARRAY['many', 'a few', 'a lot of', 'several']::text[], 'C', '"advice" không đếm được → không dùng many/a few/several; a lot of dùng được.', 1),
    (5, NULL, '___ department must submit its budget proposal by the end of the week.', ARRAY['All', 'Every', 'Most', 'Many']::text[], 'B', 'Danh từ số ít "department" + động từ số ít "must…its" → Every.', 2),
    (5, NULL, 'Unfortunately, there is ___ time left to revise the presentation before the meeting.', ARRAY['few', 'little', 'a few', 'many']::text[], 'B', '"time" không đếm được; nghĩa tiêu cực (hầu như không còn) → little.', 3),
    (5, NULL, 'Please make sure all of the ___ is turned off before you leave the laboratory.', ARRAY['equipment', 'equipments', 'equip', 'equipping']::text[], 'A', '"equipment" không đếm được, không thêm -s; động từ "is" số ít.', 4),
    (5, NULL, '___ of the participants have said that the workshop was very informative.', ARRAY['Almost', 'Most', 'Every', 'Each']::text[], 'B', '"Most of the + N số nhiều" + động từ số nhiều "have". Almost là trạng từ (cần "almost all"); Every không đi với "of"; Each of cần động từ số ít (has).', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Danh từ đếm được & lượng từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Passengers should ___ at the gate at least 30 minutes before departure.', ARRAY['arrive', 'arriving', 'to arrive', 'arrived']::text[], 'A', 'Sau modal "should" → V nguyên mẫu.', 1),
    (5, NULL, 'The signed contract must ___ to the legal department by noon.', ARRAY['return', 'be returned', 'returning', 'returned']::text[], 'B', 'Hợp đồng "được trả lại", không có tân ngữ → bị động must be returned.', 2),
    (5, NULL, 'The report should ___ last week, but the data was incomplete.', ARRAY['finish', 'be finished', 'have been finished', 'finishing']::text[], 'C', '"last week" + nghĩa "lẽ ra phải" → should have been finished (bị động, quá khứ).', 3),
    (5, NULL, 'Employees ___ wear formal attire on Fridays; business casual is acceptable.', ARRAY['must', 'don''t have to', 'must not', 'had better']::text[], 'B', 'Vế sau nói trang phục thường được chấp nhận → không bắt buộc: don''t have to.', 4),
    (5, NULL, 'Due to heavy traffic, the delivery truck ___ arrive later than scheduled.', ARRAY['may', 'must not', 'should have', 'ought']::text[], 'A', 'Khả năng có thể xảy ra → may + V nguyên mẫu. "ought" thiếu "to".', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Động từ khuyết thiếu';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The safety inspector recommended that the factory ___ its ventilation system.', ARRAY['upgrades', 'upgrade', 'upgraded', 'will upgrade']::text[], 'B', '"recommend that + S + V nguyên mẫu" → upgrade (dù chủ ngữ số ít).', 1),
    (5, NULL, 'It is essential that all visitors ___ in at the reception desk.', ARRAY['sign', 'signs', 'signed', 'are signing']::text[], 'A', '"It is essential that + S + V nguyên mẫu".', 2),
    (5, NULL, 'The client has requested that the delivery date ___ by one week.', ARRAY['extends', 'is extending', 'be extended', 'extending']::text[], 'C', 'Giả định bị động: be + V3 (ngày giao được dời).', 3),
    (5, NULL, 'Our accountant suggested ___ the receipts in a separate folder.', ARRAY['keep', 'to keep', 'keeping', 'kept']::text[], 'C', 'Không có "that + S" → suggest + V-ing.', 4),
    (5, NULL, 'The committee insisted that the proposal ___ revised before the final vote.', ARRAY['is', 'be', 'was', 'being']::text[], 'B', '"insist that + S + V nguyên mẫu"; bị động → be revised.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Câu giả định (suggest / require that…)';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The new accounting software is ___ recommended by financial experts.', ARRAY['high', 'highly', 'higher', 'height']::text[], 'B', '"highly recommended" = được đánh giá rất cao.', 1),
    (5, NULL, 'Because of the storm, the train arrived ___ an hour behind schedule.', ARRAY['near', 'nearly', 'nearby', 'nearest']::text[], 'B', '"nearly an hour" = gần một tiếng (trạng từ đi với số lượng).', 2),
    (5, NULL, 'The marketing team has not ___ finalized the launch date.', ARRAY['already', 'yet', 'still', 'soon']::text[], 'B', 'Câu phủ định "has not ___ finalized" → yet.', 3),
    (5, NULL, 'The keynote speech was ___ informative that many attendees requested copies of the slides.', ARRAY['such', 'too', 'so', 'very']::text[], 'C', '"so + adj + that" (quá… đến nỗi).', 4),
    (5, NULL, 'The director will make an announcement ___ after the board meeting ends.', ARRAY['shortly', 'short', 'shortage', 'shorten']::text[], 'A', '"shortly after" = ngay sau khi.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Trạng từ dễ nhầm';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Payment can be made ___ by credit card or by bank transfer.', ARRAY['both', 'either', 'neither', 'whether']::text[], 'B', '"either … or" = hoặc … hoặc.', 1),
    (5, NULL, 'Neither the manager ___ her assistant was available to answer questions.', ARRAY['or', 'and', 'nor', 'but']::text[], 'C', '"neither … nor".', 2),
    (5, NULL, 'The workshop is designed for both new employees ___ experienced supervisors.', ARRAY['and', 'or', 'nor', 'as well']::text[], 'A', '"both … and".', 3),
    (5, NULL, 'The committee has not decided ___ to extend the deadline or to cancel the project.', ARRAY['if', 'whether', 'either', 'that']::text[], 'B', '"whether to V … or to V" – không dùng if trước to V.', 4),
    (5, NULL, 'The new tablet is not only lighter ___ more durable than the previous model.', ARRAY['and', 'but also', 'or', 'also but']::text[], 'B', '"not only … but also", hai vế song song (lighter – more durable).', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Cặp liên từ (both…and, either…or…)';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, '___ the outdoor concert will take place depends on tomorrow''s weather forecast.', ARRAY['If', 'Whether', 'That', 'What']::text[], 'B', 'Mệnh đề làm chủ ngữ đầu câu, nghĩa "liệu … hay không" → Whether (không dùng If).', 1),
    (5, NULL, 'The survey results indicate ___ most customers prefer shopping online.', ARRAY['what', 'that', 'whether', 'which']::text[], 'B', 'Mệnh đề sau đầy đủ (S + V + O), nghĩa "rằng" → that.', 2),
    (5, NULL, 'The new manager listened carefully to ___ the employees had to say.', ARRAY['that', 'which', 'what', 'whether']::text[], 'C', 'Sau giới từ "to", mệnh đề thiếu tân ngữ của "say" → what.', 3),
    (5, NULL, 'Please let us know ___ you will need a vegetarian meal at the banquet.', ARRAY['whether', 'what', 'that', 'which']::text[], 'A', '"cho chúng tôi biết liệu bạn có cần…" → whether.', 4),
    (5, NULL, '___ submits the best design will receive a cash prize.', ARRAY['Who', 'Whoever', 'Whom', 'Anyone']::text[], 'B', '"Whoever" = bất kỳ ai, làm chủ ngữ của cả mệnh đề danh từ. "Anyone" cần "who".', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Mệnh đề danh từ (that / whether / what / wh-)';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'Before ___ the building, all visitors must return their temporary badges.', ARRAY['leave', 'leaving', 'left', 'to leave']::text[], 'B', 'Cùng chủ ngữ "visitors" tự rời đi → Before + V-ing.', 1),
    (5, NULL, 'Once ___, the new hiring policy will apply to all departments.', ARRAY['approve', 'approving', 'approved', 'approval']::text[], 'C', 'Chính sách "được phê duyệt" → Once + V3 (rút gọn bị động).', 2),
    (5, NULL, 'Unless otherwise ___, all prices include tax and delivery.', ARRAY['note', 'noting', 'noted', 'notes']::text[], 'C', 'Cụm cố định "Unless otherwise noted".', 3),
    (5, NULL, '___ the quarterly report, Ms. Park sent it to the board members.', ARRAY['Finish', 'Having finished', 'Finished', 'To be finished']::text[], 'B', 'Ms. Park hoàn thành báo cáo TRƯỚC khi gửi → Having + V3.', 4),
    (5, NULL, '___ in the heart of the city, the hotel offers easy access to museums and theaters.', ARRAY['Locating', 'Located', 'Location', 'To locate']::text[], 'B', 'Khách sạn "được đặt" ở trung tâm → V3 Located.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Rút gọn mệnh đề & phân từ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, '___ has the company reported such strong quarterly earnings.', ARRAY['Ever', 'Rarely', 'Usually', 'Always']::text[], 'B', 'Sau chỗ trống là "has + S" (đảo ngữ) → trạng từ phủ định Rarely.', 1),
    (5, NULL, 'Only after the contract is signed ___ the construction begin.', ARRAY['can', 'it can', 'can it', 'that can']::text[], 'A', '"Only after + mệnh đề" → đảo ngữ ở mệnh đề chính: can + the construction + begin.', 2),
    (5, NULL, '___ are the documents you requested during our meeting.', ARRAY['Attach', 'Attached', 'Attaching', 'Attachment']::text[], 'B', 'Đảo ngữ "Attached are …" = Đính kèm là các tài liệu…', 3),
    (5, NULL, 'Under no circumstances ___ employees share their login credentials.', ARRAY['should', 'they should', 'do not', 'must not']::text[], 'A', '"Under no circumstances" (đã mang nghĩa phủ định) + đảo ngữ should + S + V.', 4),
    (5, NULL, 'Not only ___ the new printer faster, but it also uses less ink.', ARRAY['it is', 'is', 'does', 'has']::text[], 'B', '"Not only" đầu câu → đảo "be": is the new printer faster.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Đảo ngữ';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (5, NULL, 'The landlord plans to ___ the rent by five percent next year.', ARRAY['rise', 'raise', 'arise', 'risen']::text[], 'B', 'Có tân ngữ "the rent" → ngoại động từ raise.', 1),
    (5, NULL, 'The participants will ___ the proposed changes at Friday''s meeting.', ARRAY['discuss', 'discuss about', 'talk', 'speak']::text[], 'A', '"discuss" là ngoại động từ, không đi với about; talk/speak cần giới từ (about).', 2),
    (5, NULL, 'Please ___ our customer service team if you have any questions.', ARRAY['contact to', 'contact', 'contact with', 'reply']::text[], 'B', '"contact someone" – không có giới từ.', 3),
    (5, NULL, 'The new regulation prohibits drivers ___ mobile phones while driving.', ARRAY['to use', 'use', 'from using', 'using']::text[], 'C', '"prohibit sb from V-ing".', 4),
    (5, NULL, 'The marketing director ___ the team that the deadline had been moved.', ARRAY['said', 'told', 'spoke', 'talked']::text[], 'B', '"tell + người + that…"; "say" không có tân ngữ người trực tiếp.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Động từ nội / ngoại & cặp dễ nhầm';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (6, 'To: All Customers
From: Brightline Office Supply
Subject: Holiday shipping schedule

Our warehouse will be closed from December 24 to December 26. Orders placed during this period will be processed on December 27. ___(1)___, orders placed before noon on December 23 will still arrive before the holiday. We apologize for any inconvenience. ___(2)___', 'Chỗ trống (1) – chọn từ nối phù hợp.', ARRAY['Therefore', 'However', 'For example', 'Otherwise']::text[], 'B', 'Câu trước: đơn trong kỳ nghỉ sẽ xử lý trễ. Câu sau: đơn đặt trước trưa 23/12 vẫn đến kịp → tương phản: However.', 1),
    (6, 'Ms. Alvarez joined our firm in 2015 as a junior analyst. Over the years, she ___ many of our most successful projects. Next month, she will become our new vice president of operations.', 'Chọn dạng động từ đúng.', ARRAY['leads', 'will lead', 'has led', 'is leading']::text[], 'C', '"Over the years" (từ 2015 đến nay) → hiện tại hoàn thành has led.', 2),
    (6, 'Thank you for registering for the Digital Marketing Summit. Your ___ includes access to all workshops, lunch on both days, and the evening networking reception.', 'Chọn từ phù hợp ngữ cảnh.', ARRAY['subscription', 'registration', 'reservation', 'donation']::text[], 'B', 'Câu trước nói "registering for the Summit" → "Your registration includes…".', 3),
    (6, 'The city council has approved a plan to expand the public library. ___ will include a new children''s wing and a larger computer lab.', 'Chọn đại từ phù hợp.', ARRAY['They', 'It', 'Those', 'Its']::text[], 'B', '"The expansion / the plan" (số ít) → It.', 4),
    (6, 'Due to the rising cost of materials, the price of all our furniture will increase by 5 percent on July 1. ___, orders placed before that date will be charged at the current price.', 'Chọn từ nối phù hợp.', ARRAY['Similarly', 'Nevertheless', 'As a result', 'In addition']::text[], 'B', 'Câu trước: giá sẽ tăng. Câu sau: đặt trước 1/7 vẫn giữ giá cũ → ý trái ngược, nhượng bộ → Nevertheless (tuy nhiên). As a result sai vì câu sau không phải hệ quả của việc tăng giá.', 5),
    (6, 'Thank you for your interest in the Brookfield Community Garden. All plots for this season have already been ___. However, we will add your name to our waiting list.', 'Chọn dạng từ đúng.', ARRAY['assign', 'assigning', 'assigned', 'assignment']::text[], 'C', '"have been + V3" → bị động hiện tại hoàn thành: plots have been assigned (đã được phân hết). Câu sau "waiting list" xác nhận nghĩa đã hết chỗ.', 6),
    (6, 'Our technicians will visit your office on Thursday to upgrade the network. The work is expected to take about three hours. During this ___, internet access will be unavailable.', 'Chọn từ phù hợp ngữ cảnh.', ARRAY['time', 'location', 'decision', 'price']::text[], 'A', 'Câu trước nói công việc kéo dài 3 giờ → "During this time" (trong khoảng thời gian này) internet bị gián đoạn.', 7)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 6 – các dạng câu';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (6, 'To: All Customers
From: Brightline Office Supply
Subject: Holiday shipping schedule

Our warehouse will be closed from December 24 to December 26. Orders placed during this period will be processed on December 27. ___(1)___, orders placed before noon on December 23 will still arrive before the holiday. We apologize for any inconvenience. ___(2)___', 'Chỗ trống (2) – chọn câu phù hợp nhất để kết thúc e-mail.', ARRAY['Our new catalog features over 300 products.', 'Thank you for your understanding and continued business.', 'The warehouse was built in 1998.', 'Please return the damaged items within 30 days.']::text[], 'B', 'Ngay sau lời xin lỗi về sự bất tiện → câu cảm ơn khách hàng thông cảm là kết thư tự nhiên. Các câu khác đưa thông tin mới không liên quan.', 1),
    (6, 'We are pleased to announce that Dr. Helen Moss will deliver the keynote address at this year''s conference. ___ Her talk will focus on sustainable urban design.', 'Chọn câu phù hợp.', ARRAY['The conference will be held in a different city next year.', 'Dr. Moss is a professor of architecture at Lindell University.', 'Registration fees have increased slightly.', 'Lunch will be served in the main hall.']::text[], 'B', 'Câu sau dùng "Her talk" → câu được chọn tiếp tục nói về Dr. Moss (giới thiệu lý lịch) – liên kết cả câu trước và câu sau.', 2),
    (6, 'Starting next Monday, employees must use their ID cards to enter the parking garage. ___ These will be distributed at the security desk on Friday.', 'Chọn câu phù hợp.', ARRAY['Staff who do not yet have a card will receive a new one.', 'The garage has space for 200 cars.', 'Parking fees will remain the same.', 'Visitors may park on the street.']::text[], 'A', 'Câu sau "These will be distributed" cần danh từ số nhiều có thể phát → thẻ mới cho nhân viên chưa có thẻ.', 3),
    (6, 'Kessler Electronics is pleased to announce the opening of its newest store in downtown Milford. ___ To celebrate, all customers will receive 20 percent off any purchase during the opening week.', 'Chọn câu phù hợp.', ARRAY['The store will open its doors on Saturday, April 6.', 'Our headquarters are located in Chicago.', 'Many customers prefer to shop online.', 'The previous store closed due to low sales.']::text[], 'A', 'Câu sau "To celebrate… during the opening week" cần câu trước nêu thời điểm khai trương → ngày mở cửa. Các câu khác không nối được với "opening week".', 4),
    (6, 'Dear Mr. Lim, I am writing to follow up on the proposal I sent you last week. ___ If you have any questions, please do not hesitate to call me.', 'Chọn câu phù hợp.', ARRAY['I have attached a revised version that includes the updated budget.', 'Our company was founded thirty years ago.', 'The weather has been unusually warm this month.', 'I will be on vacation until next year.']::text[], 'A', 'Thư "follow up on the proposal" → câu tiếp nói về bản đề xuất (bản sửa kèm ngân sách mới), rồi mới "If you have any questions". Câu D mâu thuẫn với "call me".', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 6 – điền câu vào đoạn';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (7, 'NOTICE – Westfield Fitness Center

Beginning on March 1, the swimming pool will close at 8 P.M. instead of 10 P.M. on weekdays. This change is necessary because the pool''s filtration system will undergo maintenance every evening for the next two months. Members who wish to swim later in the evening may use the pool at our Eastside location, which will keep its regular hours. Weekend hours will not be affected.', 'What is the purpose of the notice?', ARRAY['To announce a new swimming class', 'To inform members of a change in hours', 'To advertise a new fitness location', 'To request feedback from members']::text[], 'B', 'Câu đầu: hồ bơi đóng cửa lúc 8 giờ thay vì 10 giờ → thông báo thay đổi giờ.', 1),
    (7, 'NOTICE – Westfield Fitness Center

Beginning on March 1, the swimming pool will close at 8 P.M. instead of 10 P.M. on weekdays. This change is necessary because the pool''s filtration system will undergo maintenance every evening for the next two months. Members who wish to swim later in the evening may use the pool at our Eastside location, which will keep its regular hours. Weekend hours will not be affected.', 'Why is the change being made?', ARRAY['Because of low attendance', 'Because of staff shortages', 'Because equipment requires maintenance', 'Because the Eastside location is closing']::text[], 'C', '"the pool''s filtration system will undergo maintenance" → paraphrase: equipment requires maintenance.', 2),
    (7, 'Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.', 'What is a requirement for the position?', ARRAY['Fluency in Japanese', 'Availability on weekends', 'A degree in hotel management', 'Experience in housekeeping']::text[], 'B', '"be available to work weekends" là yêu cầu bắt buộc (must). Tiếng Nhật chỉ là "a plus" (điểm cộng).', 3),
    (7, 'To: All Staff
From: Facilities Department
Date: October 3

Please be aware that the elevators in the east wing will be out of service from October 10 to October 14 while new safety equipment is installed. During this period, employees on the fifth and sixth floors are encouraged to use the elevators in the west wing. Staff who require assistance moving heavy materials between floors should contact the facilities office at extension 214 at least one day in advance. We apologize for any inconvenience.', 'What is the main purpose of the memo?', ARRAY['To announce new safety training', 'To inform staff about a temporary service interruption', 'To request volunteers to move materials', 'To introduce new facilities staff']::text[], 'B', 'Câu đầu: thang máy cánh đông ngừng hoạt động 10–14/10 → thông báo gián đoạn tạm thời. "Mục đích" gần như luôn nằm ở 1–2 câu đầu.', 4),
    (7, 'To: All Staff
From: Facilities Department
Date: October 3

Please be aware that the elevators in the east wing will be out of service from October 10 to October 14 while new safety equipment is installed. During this period, employees on the fifth and sixth floors are encouraged to use the elevators in the west wing. Staff who require assistance moving heavy materials between floors should contact the facilities office at extension 214 at least one day in advance. We apologize for any inconvenience.', 'What are some employees advised to do?', ARRAY['Work from home', 'Use different elevators', 'Arrive early on October 10', 'Contact their managers']::text[], 'B', '"encouraged to use the elevators in the west wing" → paraphrase: use different elevators.', 5),
    (7, 'To: All Staff
From: Facilities Department
Date: October 3

Please be aware that the elevators in the east wing will be out of service from October 10 to October 14 while new safety equipment is installed. During this period, employees on the fifth and sixth floors are encouraged to use the elevators in the west wing. Staff who require assistance moving heavy materials between floors should contact the facilities office at extension 214 at least one day in advance. We apologize for any inconvenience.', 'According to the memo, why should staff call extension 214?', ARRAY['To report a broken elevator', 'To get help moving heavy items', 'To reserve a meeting room', 'To schedule safety inspections']::text[], 'B', '"Staff who require assistance moving heavy materials… should contact… extension 214" → nhờ giúp chuyển đồ nặng.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 7 – chiến lược & các loại văn bản';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (7, 'Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.', 'What is mentioned as a responsibility of the position?', ARRAY['Training housekeeping staff', 'Responding to guest complaints', 'Making hotel reservations', 'Translating documents']::text[], 'B', '"handle guest complaints" → paraphrase: responding to guest complaints.', 1),
    (7, 'Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.', 'What are applicants asked to send?', ARRAY['A completed application form', 'A résumé and references', 'A cover letter and photo', 'Proof of language ability']::text[], 'B', '"send a résumé and two letters of reference" → A résumé and references.', 2),
    (7, 'Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.', 'What will most likely happen in late May?', ARRAY['The hotel will open', 'Interviews will take place', 'A new supervisor will start work', 'The hotel will hire eight staff members']::text[], 'B', 'Hạn nộp 15/5, "Interviews will be held the following week" → khoảng cuối tháng 5.', 3),
    (7, 'NOTICE – Westfield Fitness Center

Beginning on March 1, the swimming pool will close at 8 P.M. instead of 10 P.M. on weekdays. This change is necessary because the pool''s filtration system will undergo maintenance every evening for the next two months. Members who wish to swim later in the evening may use the pool at our Eastside location, which will keep its regular hours. Weekend hours will not be affected.', 'What is indicated about the Eastside location?', ARRAY['It will close at 8 P.M.', 'It is undergoing maintenance', 'Its hours will not change', 'It does not have a pool']::text[], 'C', '"our Eastside location, which will keep its regular hours" → giờ không đổi.', 4),
    (7, '★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.', 'Why did Mr. Ortega stay at the Lakeview Inn?', ARRAY['He was on vacation', 'He was traveling for work', 'He was attending a wedding', 'He was visiting relatives']::text[], 'B', '"during a business trip" → paraphrase: traveling for work.', 5),
    (7, '★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.', 'What was Mr. Ortega dissatisfied with?', ARRAY['The size of the room', 'The cleanliness of the room', 'The restaurant''s hours', 'The location of the inn']::text[], 'C', '"My only complaint is that the restaurant closes at 9 P.M." → giờ mở cửa nhà hàng. Phòng rộng (spacious), sạch (spotless), vị trí thuận tiện đều được khen.', 6),
    (7, '★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.', 'What did the front desk staff help Mr. Ortega with?', ARRAY['Booking a taxi', 'Printing documents', 'Finding a restaurant', 'Changing his room']::text[], 'B', '"extremely helpful when I needed to print documents late at night" → in tài liệu.', 7)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 7 – câu hỏi ý chính & chi tiết';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (7, 'Harbor Point Hotel is seeking an experienced front desk supervisor to join our team. The successful candidate will oversee a staff of eight, handle guest complaints, and coordinate with the housekeeping department. Applicants must have at least three years of experience in hotel operations and be available to work weekends. Fluency in Spanish or Japanese is a plus. To apply, send a résumé and two letters of reference to hr@harborpointhotel.com by May 15. Interviews will be held the following week.', 'What is NOT mentioned as a duty or requirement of the job?', ARRAY['Supervising staff', 'Working on weekends', 'Coordinating with another department', 'Managing the hotel budget']::text[], 'D', 'Bài có: oversee staff (giám sát nhân viên), work weekends, coordinate with housekeeping. Không nhắc đến ngân sách.', 1),
    (7, 'NOTICE – Westfield Fitness Center

Beginning on March 1, the swimming pool will close at 8 P.M. instead of 10 P.M. on weekdays. This change is necessary because the pool''s filtration system will undergo maintenance every evening for the next two months. Members who wish to swim later in the evening may use the pool at our Eastside location, which will keep its regular hours. Weekend hours will not be affected.', 'What is suggested about the maintenance work?', ARRAY['It will be done on weekends', 'It is expected to last about two months', 'It will be performed at the Eastside location', 'It has already been completed']::text[], 'B', '"every evening for the next two months" → kéo dài khoảng 2 tháng.', 2),
    (7, 'Our insurance plan will cover the full cost of the repairs, so you will not need to pay anything.', 'The word "cover" is closest in meaning to', ARRAY['hide', 'pay for', 'protect', 'report on']::text[], 'B', '"cover the cost" = chi trả chi phí → pay for.', 3),
    (7, 'Mr. Daniels was asked to address the concerns raised by employees at the last staff meeting.', 'The word "address" is closest in meaning to', ARRAY['deal with', 'write to', 'locate', 'speak loudly']::text[], 'A', '"address the concerns" = giải quyết các mối lo ngại → deal with.', 4),
    (7, '★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.', 'What is NOT mentioned about the Lakeview Inn?', ARRAY['Its rooms are large', 'It is close to a convention center', 'It offers a free airport shuttle', 'Its staff are helpful']::text[], 'C', 'Bài có: spacious (rộng), near the convention center, staff helpful. Không hề nhắc xe đưa đón sân bay → C. Mẹo NOT: dò từng đáp án, gạch 3 cái có trong bài.', 5),
    (7, '★★★★☆ Reviewed by Paul Ortega
I stayed at the Lakeview Inn for three nights during a business trip. The room was spacious and spotless, and the staff at the front desk were extremely helpful when I needed to print documents late at night. My only complaint is that the restaurant closes at 9 P.M., which was too early for me since my meetings often ran late. I would still recommend the inn to other business travelers, especially for its convenient location near the convention center.', 'What can be inferred about Mr. Ortega?', ARRAY['He often has dinner late in the evening', 'He will not stay at the inn again', 'He works at the convention center', 'He stayed at the inn for a week']::text[], 'A', 'Nhà hàng đóng 9 giờ "too early for me since my meetings often ran late" → suy ra anh ấy thường ăn tối muộn. B sai (vẫn recommend), D sai (3 đêm).', 6),
    (7, 'To: All Staff
From: Facilities Department
Date: October 3

Please be aware that the elevators in the east wing will be out of service from October 10 to October 14 while new safety equipment is installed. During this period, employees on the fifth and sixth floors are encouraged to use the elevators in the west wing. Staff who require assistance moving heavy materials between floors should contact the facilities office at extension 214 at least one day in advance. We apologize for any inconvenience.', 'The word "require" in the memo is closest in meaning to', ARRAY['need', 'order', 'demand', 'expect']::text[], 'A', '"Staff who require assistance" = nhân viên cần giúp đỡ → need. "demand" (đòi hỏi gắt) và "order" (ra lệnh) không hợp ngữ cảnh lịch sự.', 7)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 7 – NOT true, suy luận & từ đồng nghĩa';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (7, 'Dana Wu [10:02 A.M.]: Has anyone seen the projector remote? The client presentation starts in 20 minutes.
Marco Ruiz [10:03 A.M.]: Check the top drawer in Conference Room B.
Dana Wu [10:05 A.M.]: Not there.
Marco Ruiz [10:06 A.M.]: Hmm. Lena borrowed it yesterday for the training session.
Lena Park [10:08 A.M.]: Sorry! It''s on my desk. I''ll bring it over right now.
Dana Wu [10:08 A.M.]: You''re a lifesaver.', 'At 10:05 A.M., what does Ms. Wu most likely mean when she writes, "Not there"?', ARRAY['She cannot find Conference Room B', 'The remote is not in the drawer', 'The client has not arrived', 'She will not attend the presentation']::text[], 'B', 'Tin trước: Marco bảo kiểm tra ngăn kéo phòng họp B → "Not there" = điều khiển không có trong ngăn kéo.', 1),
    (7, 'Dana Wu [10:02 A.M.]: Has anyone seen the projector remote? The client presentation starts in 20 minutes.
Marco Ruiz [10:03 A.M.]: Check the top drawer in Conference Room B.
Dana Wu [10:05 A.M.]: Not there.
Marco Ruiz [10:06 A.M.]: Hmm. Lena borrowed it yesterday for the training session.
Lena Park [10:08 A.M.]: Sorry! It''s on my desk. I''ll bring it over right now.
Dana Wu [10:08 A.M.]: You''re a lifesaver.', 'At 10:08 A.M., what does Ms. Wu most likely mean when she writes, "You''re a lifesaver"?', ARRAY['She is grateful for Ms. Park''s quick help', 'She thinks Ms. Park should lead the presentation', 'She is worried about the client', 'She wants Ms. Park to attend a training session']::text[], 'A', 'Lena vừa nói sẽ mang điều khiển tới ngay trước buổi thuyết trình → Dana cảm ơn vì được giúp kịp lúc.', 2),
    (7, 'The Riverside Mall will undergo major renovations this year. [1] The project will add 40 new stores. [2] The food court will also be expanded. [3] During construction, the north parking lot will be closed. [4]', 'In which position does the following sentence best belong? "Shoppers are advised to use the south entrance instead."', ARRAY['[1]', '[2]', '[3]', '[4]']::text[], 'D', 'Câu chèn khuyên dùng lối vào phía nam "thay vào đó" → phải đứng ngay sau câu nói bãi đỗ xe phía bắc bị đóng → vị trí [4].', 3),
    (7, 'Kim Soo-ah [2:14 P.M.]: The printer on our floor is jammed again.
Rob Fischer [2:15 P.M.]: I need to print 50 copies of the sales report by 3.
Kim Soo-ah [2:16 P.M.]: The one on the fourth floor works fine.
Rob Fischer [2:17 P.M.]: Good idea. I''ll head up there now.
Kim Soo-ah [2:18 P.M.]: I''ll call the technician about ours.', 'At 2:16 P.M., what does Ms. Kim most likely mean when she writes, "The one on the fourth floor works fine"?', ARRAY['She recently repaired a printer', 'Mr. Fischer can use another printer', 'The sales report has been printed', 'The technician is on the fourth floor']::text[], 'B', 'Rob cần in gấp mà máy tầng mình kẹt → Kim gợi ý dùng máy tầng 4; Rob đáp "Good idea. I''ll head up there" xác nhận. Mẹo: đọc tin TRƯỚC và SAU câu được hỏi.', 4),
    (7, 'Greenleaf Bakery has been serving the town of Ashford for more than 40 years. [1] Founded by Maria Costa in 1982, it began as a small shop selling only bread. [2] Today, the bakery offers over 100 products, including cakes, pastries, and sandwiches. [3] Ms. Costa''s granddaughter now manages the business. [4]', 'In which position does the following sentence best belong? "Its menu has grown considerably since then."', ARRAY['[1]', '[2]', '[3]', '[4]']::text[], 'B', '"since then" chỉ về thời điểm thành lập 1982, và "has grown" dẫn tới câu "Today… over 100 products" → đứng ở [2], giữa câu nói về khởi đầu và câu nói về hiện tại.', 5),
    (7, 'Ana Lopez [9:30 A.M.]: Did the shipment from Norland Supplies arrive?
Tom Reyes [9:31 A.M.]: Only half of it. The rest is on back order.
Ana Lopez [9:32 A.M.]: That''s a problem. We promised the client the full order by Friday.
Tom Reyes [9:34 A.M.]: I''ll see what I can do.', 'At 9:34 A.M., what does Mr. Reyes most likely mean when he writes, "I''ll see what I can do"?', ARRAY['He will try to find a solution', 'He will cancel the client''s order', 'He thinks the shipment is complete', 'He will check the delivery address']::text[], 'A', 'Ana nói có vấn đề vì đã hứa giao đủ hàng thứ Sáu → "I''ll see what I can do" = tôi sẽ cố tìm cách giải quyết.', 6)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 7 – điền câu & ý định trong tin nhắn';
INSERT INTO template_grammar_questions (topic_id, toeic_part, passage, question, options, answer, explanation, sort_order)
SELECT t.id, v.part, v.passage, v.question, v.options, v.answer, v.explanation, v.sort_order
  FROM template_grammar_topics t, (VALUES
    (7, '[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company''s retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.', 'What is the purpose of the first e-mail?', ARRAY['To confirm details of a catering order', 'To advertise a new lunch menu', 'To request payment for a past event', 'To invite Ms. Mendel to a retirement party']::text[], 'A', 'E-mail 1 cảm ơn khách chọn dịch vụ, nhắc lại số khách, giá và hạn xác nhận → xác nhận chi tiết đơn đặt tiệc.', 1),
    (7, '[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company''s retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.', 'What will Ms. Mendel''s company most likely receive?', ARRAY['A free dessert', 'A 10 percent discount', 'Lunch for 40 guests', 'An earlier delivery time']::text[], 'B', 'Câu kết hợp: E-mail 1 – nhóm từ 50 người được giảm 10%; E-mail 2 – nay có 55 khách → được giảm 10%.', 2),
    (7, '[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company''s retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.', 'What is indicated about Ms. Mendel''s confirmation?', ARRAY['It was sent after the deadline', 'It was sent before the deadline', 'It changed the date of the party', 'It canceled the order']::text[], 'B', 'Hạn xác nhận 13/6 (e-mail 1), e-mail 2 gửi ngày 12/6 → trước hạn.', 3),
    (7, '[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company''s retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.', 'What does Ms. Mendel ask Mr. Okafor to do?', ARRAY['Reduce the price per person', 'Send staff early to prepare', 'Bring extra chairs', 'Change the menu']::text[], 'B', '"could your staff arrive by 11:00 A.M. to set up?" → đến sớm để chuẩn bị.', 4),
    (7, '[E-mail 1]
To: Grace Mendel
From: Tom Okafor, Okafor Catering
Date: June 3
Subject: Your order

Dear Ms. Mendel,
Thank you for choosing Okafor Catering for your company''s retirement party on June 20. As discussed, we will provide lunch for 40 guests. Our standard lunch package costs $25 per person. Groups of 50 or more receive a 10 percent discount. Please confirm the final number of guests by June 13.

[E-mail 2]
To: Tom Okafor
From: Grace Mendel
Date: June 12
Subject: RE: Your order

Dear Mr. Okafor,
I am writing to confirm our order. Since my original message, several employees from our regional office have decided to attend, so we now expect 55 guests. Also, could your staff arrive by 11:00 A.M. to set up? The party begins at noon.', 'How many guests will most likely attend the event?', ARRAY['40', '50', '55', '60']::text[], 'C', 'E-mail 2 cập nhật con số mới 55 khách (thay số ban đầu ở e-mail 1). Đoạn kép: luôn lấy thông tin MỚI NHẤT khi 2 văn bản khác nhau.', 5)
  ) AS v(part, passage, question, options, answer, explanation, sort_order)
 WHERE t.title = 'Part 7 – đoạn kép & đoạn ba';

-- 3. Đồng bộ cho các tài khoản đã có
UPDATE grammar_topics g
   SET template_id = t.id
  FROM template_grammar_topics t
 WHERE g.template_id IS NULL AND lower(g.title) = lower(t.title);

UPDATE grammar_topics g
   SET category = t.category, sort_order = t.sort_order
  FROM template_grammar_topics t
 WHERE g.template_id = t.id;

INSERT INTO grammar_topics (user_id, title, rules, signals, example, suggested_day, sort_order, category, template_id)
SELECT u.id, t.title, t.rules, t.signals, t.example, t.suggested_day, t.sort_order, t.category, t.id
  FROM users u CROSS JOIN template_grammar_topics t
 WHERE NOT EXISTS (
         SELECT 1 FROM grammar_topics g
          WHERE g.user_id = u.id AND (g.template_id = t.id OR lower(g.title) = lower(t.title)))
ON CONFLICT DO NOTHING;

COMMIT;
