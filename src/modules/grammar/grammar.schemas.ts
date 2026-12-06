import { z } from 'zod';
import { optText } from '../../utils/schema.js';

/** Mức nắm vững (giống cột Excel): Chưa học · Mơ hồ · Tạm ổn · Vững */
export const MASTERY = ['not_started', 'vague', 'ok', 'solid'] as const;
/** Nhóm: ngữ pháp (Part 5–6) / đọc hiểu (Part 6–7) */
export const CATEGORIES = ['grammar', 'reading'] as const;

const content = {
  rules: optText(4000),
  signals: optText(2000),
  example: optText(2000),
  commonMistake: optText(2000),
  suggestedDay: z.number().int().min(1).max(365, 'Buổi 1–365').nullable().optional(),
  category: z.enum(CATEGORIES).optional(),
};

export const createTopicSchema = z.object({
  title: z.string({ error: 'Nhập tên chủ điểm' }).trim().min(1, 'Nhập tên chủ điểm').max(200, 'Tối đa 200 ký tự'),
  ...content,
});

const count = z.number().int().min(0, 'Không được âm').max(100000);

export const updateTopicSchema = z
  .object({
    title: z.string().trim().min(1, 'Nhập tên chủ điểm').max(200).optional(),
    ...content,
    mastery: z.enum(MASTERY).optional(),
    reviewDate: z.iso.date('Ngày dạng YYYY-MM-DD').nullable().optional(),
    practiced: count.optional(),
    correct: count.optional(),
  })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật')
  .refine((v) => v.practiced === undefined || v.correct === undefined || v.correct <= v.practiced, {
    message: 'Số câu đúng không được lớn hơn số câu đã luyện',
    path: ['correct'],
  });

/** Ghi 1 lần luyện: cộng thêm vào tổng số câu đã luyện / đúng. */
export const practiceSchema = z
  .object({
    questions: z.number({ error: 'Nhập số câu' }).int().min(1, 'Ít nhất 1 câu').max(1000),
    correct: z.number({ error: 'Nhập số câu đúng' }).int().min(0, 'Không được âm').max(1000),
  })
  .refine((v) => v.correct <= v.questions, { message: 'Số câu đúng lớn hơn số câu', path: ['correct'] });

export type CreateTopicInput = z.infer<typeof createTopicSchema>;
export type UpdateTopicInput = z.infer<typeof updateTopicSchema>;
export type PracticeInput = z.infer<typeof practiceSchema>;
