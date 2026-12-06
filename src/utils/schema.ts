import { z } from 'zod';

/**
 * Chuỗi tùy chọn: undefined = không gửi (giữ nguyên khi sửa), '' hoặc null = xóa giá trị.
 */
export const optText = (max: number) =>
  z
    .union([z.string().trim().max(max, `Tối đa ${max} ký tự`), z.null()])
    .optional()
    .transform((v) => (v === '' ? null : v));

export const requiredText = (max: number, message: string) =>
  z.string({ error: message }).trim().min(1, message).max(max, `Tối đa ${max} ký tự`);

/** Cờ trên query string: 1 / true → true */
export const queryFlag = z
  .enum(['1', 'true', '0', 'false'])
  .optional()
  .transform((v) => v === '1' || v === 'true');
