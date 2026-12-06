import { z } from 'zod';
import { optText, requiredText } from '../../utils/schema.js';

/** Loại lỗi gợi ý (giống sheet Danh_muc trong 02_So_Loi_Sai.xlsx); vẫn cho gõ loại khác. */
export const ERROR_TYPES = [
  'Từ vựng (không biết nghĩa)',
  'Ngữ pháp',
  'Dính bẫy',
  'Nghe không ra',
  'Không nhận ra paraphrase',
  'Hiểu sai câu hỏi',
  'Không tìm được thông tin',
  'Hết giờ / làm vội',
  'Bất cẩn (biết nhưng chọn nhầm)',
  'Đoán mò',
] as const;

/**
 * Tình trạng câu sai (thay cột "Làm lại lần 1/2" + "Tình trạng" của Excel), tính từ thẻ ôn:
 *   pending  – chưa làm lại lần nào
 *   relearn  – lần làm lại gần nhất vẫn sai (Quên)
 *   learning – đã làm lại đúng, chưa chắc (bậc 1–2)
 *   mastered – đã nắm (bậc ≥ 3, hoặc bậc cuối nếu thang khoảng lặp ngắn hơn)
 *   off      – không ôn câu này và chưa làm lại lần nào
 */
export const MISTAKE_STATUSES = ['pending', 'relearn', 'learning', 'mastered', 'off'] as const;
export type MistakeStatus = (typeof MISTAKE_STATUSES)[number];

/** Giai đoạn của lộ trình 45 buổi (thống kê theo cột "Buổi"). */
export const STAGES = [
  { label: 'GĐ1 Khởi động lại', from: 1, to: 7 },
  { label: 'GĐ2 Củng cố theo Part', from: 8, to: 28 },
  { label: 'GĐ3 Luyện đề full', from: 29, to: 42 },
  { label: 'GĐ4 Nước rút', from: 43, to: 45 },
] as const;

const answer = z.enum(['A', 'B', 'C', 'D'], { error: 'Đáp án là A, B, C hoặc D' }).nullable().optional();

const mistakeFields = {
  mistakeDate: z.iso.date('Ngày dạng YYYY-MM-DD').optional(),
  sessionNo: z.number().int().min(1, 'Buổi từ 1').max(365, 'Buổi tối đa 365').nullable().optional(),
  source: optText(200),
  toeicPart: z.number({ error: 'Chọn Part' }).int().min(1, 'Part 1–7').max(7, 'Part 1–7'),
  questionNo: optText(20),
  chosenAnswer: answer,
  correctAnswer: answer,
  errorType: requiredText(100, 'Chọn loại lỗi'),
  topic: optText(200),
  content: optText(4000),
  whyWrong: optText(2000),
  lesson: optText(2000),
  note: optText(1000),
  review: z.boolean().optional(),
};

export const createMistakeSchema = z.object(mistakeFields);

export const updateMistakeSchema = z
  .object({
    ...mistakeFields,
    toeicPart: mistakeFields.toeicPart.optional(),
    errorType: mistakeFields.errorType.optional(),
  })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

export const listMistakesQuery = z.object({
  q: z.string().trim().max(100).optional(),
  part: z.coerce.number().int().min(1).max(7).optional(),
  skill: z.enum(['L', 'R']).optional(),
  errorType: z.string().trim().max(100).optional(),
  status: z.enum(MISTAKE_STATUSES).optional(),
  sort: z.enum(['newest', 'oldest']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

// ---------- 3 điểm yếu nhất theo mốc ----------
const weakFields = {
  label: optText(200),
  checkpointDate: z.iso.date('Ngày dạng YYYY-MM-DD').optional(),
  weaknesses: z
    .array(z.string().trim().max(200, 'Tối đa 200 ký tự'))
    .max(5, 'Tối đa 5 điểm yếu')
    .transform((a) => a.filter(Boolean))
    .optional(),
  actionPlan: optText(2000),
  improved: z.enum(['yes', 'partial', 'no']).nullable().optional(),
};

export const weakPointSchema = z.object(weakFields);
export const weakPointPatch = z.object(weakFields).refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

export type CreateMistakeInput = z.infer<typeof createMistakeSchema>;
export type UpdateMistakeInput = z.infer<typeof updateMistakeSchema>;
export type ListMistakesQuery = z.infer<typeof listMistakesQuery>;
export type WeakPointInput = z.infer<typeof weakPointSchema>;
