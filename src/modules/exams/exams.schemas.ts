import { z } from 'zod';
import { optText } from '../../utils/schema.js';

/** Số câu đúng 1 phần (đề full: /100, mini test: /50). */
const correct = z.number().int().min(0, 'Không được âm').max(100, 'Tối đa 100 câu').nullable().optional();
/** Điểm quy đổi 1 phần theo bảng ETS: 5–495, bước 5. */
const score = z
  .number()
  .int()
  .min(5, 'Điểm mỗi phần từ 5')
  .max(495, 'Điểm mỗi phần tối đa 495')
  .multipleOf(5, 'Điểm TOEIC là bội số của 5')
  .nullable()
  .optional();

const fields = {
  examDate: z.iso.date('Ngày dạng YYYY-MM-DD').optional(),
  isFullTest: z.boolean().optional(),
  lCorrect: correct,
  rCorrect: correct,
  lScore: score,
  rScore: score,
  weakestPart: z.number().int().min(1).max(7, 'Part 1–7').nullable().optional(),
  note: optText(2000),
};

export const createExamSchema = z.object({
  name: z.string({ error: 'Nhập tên đề' }).trim().min(1, 'Nhập tên đề').max(200, 'Tối đa 200 ký tự'),
  ...fields,
});

export const updateExamSchema = z
  .object({ name: z.string().trim().min(1, 'Nhập tên đề').max(200).optional(), ...fields })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

export type CreateExamInput = z.infer<typeof createExamSchema>;
export type UpdateExamInput = z.infer<typeof updateExamSchema>;
