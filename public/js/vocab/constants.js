/** Nhãn hiển thị cho module từ vựng (khớp với CHECK trong database). */

export const POS = {
  n: 'Danh từ (n)',
  v: 'Động từ (v)',
  adj: 'Tính từ (adj)',
  adv: 'Trạng từ (adv)',
  phrasal_v: 'Cụm động từ',
  phrase: 'Cụm từ',
  prep: 'Giới từ (prep)',
  conj: 'Liên từ (conj)',
  pron: 'Đại từ (pron)',
  det: 'Hạn định từ (det)',
  idiom: 'Thành ngữ',
  other: 'Khác',
};

export const POS_SHORT = {
  n: 'n', v: 'v', adj: 'adj', adv: 'adv', phrasal_v: 'phr.v', phrase: 'cụm',
  prep: 'prep', conj: 'conj', pron: 'pron', det: 'det', idiom: 'idiom', other: 'khác',
};

/** Chủ đề gợi ý (giống file Excel 01_Tu_Vung.xlsx). Người dùng vẫn gõ chủ đề khác được. */
export const TOPICS = [
  'Văn phòng / Công việc', 'Nhân sự / Tuyển dụng', 'Họp / Hội nghị / Sự kiện', 'Du lịch / Khách sạn',
  'Sân bay / Giao thông', 'Nhà hàng / Ăn uống', 'Mua sắm / Bán lẻ', 'Tài chính / Ngân hàng / Kế toán',
  'Marketing / Quảng cáo / Bán hàng', 'Sản xuất / Nhà máy', 'Vận chuyển / Giao hàng / Kho',
  'Xây dựng / Bất động sản / Bảo trì', 'Y tế / Sức khỏe', 'Công nghệ / IT', 'Hợp đồng / Pháp lý',
  'Giáo dục / Đào tạo', 'Giải trí / Văn hóa', 'Mô tả tranh (Part 1)', 'Từ chức năng / Ngữ pháp', 'Khác',
];

export const PARTS = {
  1: 'Part 1 – Mô tả tranh',
  2: 'Part 2 – Hỏi đáp',
  3: 'Part 3 – Hội thoại',
  4: 'Part 4 – Bài nói',
  5: 'Part 5 – Điền câu',
  6: 'Part 6 – Điền đoạn văn',
  7: 'Part 7 – Đọc hiểu',
};

export const SENTENCE_KINDS = { own: 'Tự đặt', from_test: 'Trong đề', ai_example: 'Ví dụ AI' };
export const PHRASE_KINDS = { collocation: 'Collocation', phrasal_verb: 'Phrasal verb', idiom: 'Thành ngữ', other: 'Khác' };
export const RELATIONS = { synonym: 'Đồng nghĩa', antonym: 'Trái nghĩa', confusable: 'Dễ nhầm với' };
