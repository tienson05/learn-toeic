import { z } from 'zod';
import { optText } from '../../utils/schema.js';

/** Thời gian mục tiêu (phút/câu) theo lịch ôn: Part 5 30 câu ≈ 12 phút, Part 6 16 câu ≈ 8 phút, Part 7 54 câu ≈ 55 phút. */
export const TARGET_MIN_PER_Q: Record<number, number> = { 5: 12 / 30, 6: 8 / 16, 7: 55 / 54 };
/** Số câu mỗi Part trong 1 đề – để tính mục tiêu khi bấm giờ nhiều Part cùng lúc. */
export const PART_SIZE: Record<number, number> = { 5: 30, 6: 16, 7: 54 };

/** Mục tiêu (phút) cho N câu của các Part đã chọn, làm tròn 0,5 phút. */
export function targetMinutes(parts: number[], questions: number): number {
  const weight = parts.reduce((s, p) => s + PART_SIZE[p]!, 0);
  const perQ = parts.reduce((s, p) => s + PART_SIZE[p]! * TARGET_MIN_PER_Q[p]!, 0) / weight;
  return Math.max(0.5, Math.round(perQ * questions * 2) / 2);
}

const minutes = z.number().positive('Phải lớn hơn 0').max(999, 'Tối đa 999 phút');

const fields = {
  logDate: z.iso.date('Ngày dạng YYYY-MM-DD').optional(),
  sessionNo: z.number().int().min(1).max(365, 'Buổi 1–365').nullable().optional(),
  source: optText(200),
  parts: z
    .array(z.union([z.literal(5), z.literal(6), z.literal(7)]), { error: 'Chọn Part' })
    .min(1, 'Chọn ít nhất 1 Part')
    .transform((a) => [...new Set(a)].sort()),
  questions: z.number({ error: 'Nhập số câu' }).int().min(1, 'Ít nhất 1 câu').max(200, 'Tối đa 200 câu'),
  targetMinutes: minutes.nullable().optional(),
  actualMinutes: minutes.nullable().optional(),
  correct: z.number().int().min(0, 'Không được âm').max(200).nullable().optional(),
  note: optText(2000),
};

const correctOk = (v: { correct?: number | null; questions?: number }) =>
  v.correct == null || v.questions === undefined || v.correct <= v.questions;

export const createSpeedSchema = z
  .object(fields)
  .refine(correctOk, { message: 'Số câu đúng lớn hơn số câu', path: ['correct'] });

export const updateSpeedSchema = z
  .object({ ...fields, parts: fields.parts.optional(), questions: fields.questions.optional() })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật')
  .refine(correctOk, { message: 'Số câu đúng lớn hơn số câu', path: ['correct'] });

export type CreateSpeedInput = z.infer<typeof createSpeedSchema>;
export type UpdateSpeedInput = z.infer<typeof updateSpeedSchema>;
