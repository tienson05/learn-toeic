import { z } from 'zod';

export const USERNAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_.]{2,31}$/;

export const usernameSchema = z
  .string({ error: 'Nhập tên tài khoản' })
  .trim()
  .regex(
    USERNAME_PATTERN,
    'Tên tài khoản 3–32 ký tự: chữ không dấu, số, dấu _ hoặc . và bắt đầu bằng chữ hoặc số',
  );

export const registerSchema = z.object({
  username: usernameSchema,
  password: z
    .string({ error: 'Nhập mật khẩu' })
    .min(8, 'Mật khẩu tối thiểu 8 ký tự')
    .max(128, 'Mật khẩu tối đa 128 ký tự'),
});

export const loginSchema = z.object({
  username: z.string({ error: 'Nhập tên tài khoản' }).trim().min(1, 'Nhập tên tài khoản'),
  password: z
    .string({ error: 'Nhập mật khẩu' })
    .min(1, 'Nhập mật khẩu')
    .max(128, 'Mật khẩu tối đa 128 ký tự'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
