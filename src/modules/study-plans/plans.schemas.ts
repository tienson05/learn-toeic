import { z } from 'zod';
import { optText } from '../../utils/schema.js';

/** Đánh dấu buổi (giống cột "Hoàn thành" của Excel): ✔ Xong · ◐ Một phần · ↷ Dời · ✘ Bỏ */
export const DAY_STATUSES = ['done', 'partial', 'moved', 'skipped'] as const;
export const PLAN_STATUSES = ['active', 'paused', 'completed', 'archived'] as const;

const date = z.iso.date('Ngày dạng YYYY-MM-DD');

/** Bắt đầu lộ trình: từ mẫu (templateId) hoặc tự tạo N buổi trống (title + totalDays). */
export const createPlanSchema = z
  .object({
    templateId: z.number().int().positive().optional(),
    title: optText(200),
    description: optText(2000),
    totalDays: z.number().int().min(1, 'Ít nhất 1 buổi').max(365, 'Tối đa 365 buổi').optional(),
    startDate: date.optional(),
  })
  .refine((v) => v.templateId !== undefined || (v.title && v.totalDays), {
    message: 'Chọn lộ trình mẫu, hoặc nhập tên + số buổi để tự tạo',
    path: ['templateId'],
  });

export const updatePlanSchema = z
  .object({
    title: z.string().trim().min(1, 'Nhập tên lộ trình').max(200).optional(),
    description: optText(2000),
    startDate: date.optional(),
    status: z.enum(PLAN_STATUSES).optional(),
  })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

const count = (max: number) => z.number().int().min(0, 'Không được âm').max(max, `Tối đa ${max}`).nullable().optional();

export const updateDaySchema = z
  .object({
    // Nhật ký buổi học
    status: z.enum(DAY_STATUSES).nullable().optional(),
    minutes: count(1440),
    newWords: count(1000),
    lCorrect: count(1000),
    lTotal: count(1000),
    rCorrect: count(1000),
    rTotal: count(1000),
    journal: optText(4000),
    // Nội dung buổi (sửa lại lộ trình cho hợp với mình)
    stage: optText(200),
    listeningTask: optText(1000),
    readingTask: optText(1000),
    notes: optText(2000),
  })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật')
  .refine((v) => v.lCorrect == null || v.lTotal == null || v.lCorrect <= v.lTotal, {
    message: 'Listening: số câu đúng lớn hơn tổng câu',
    path: ['lCorrect'],
  })
  .refine((v) => v.rCorrect == null || v.rTotal == null || v.rCorrect <= v.rTotal, {
    message: 'Reading: số câu đúng lớn hơn tổng câu',
    path: ['rCorrect'],
  });

export type CreatePlanInput = z.infer<typeof createPlanSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
export type UpdateDayInput = z.infer<typeof updateDaySchema>;
