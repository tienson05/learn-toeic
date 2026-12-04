import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';

/** Kiểm tra req.body bằng zod; hợp lệ thì thay req.body bằng dữ liệu đã chuẩn hóa. */
export function validateBody(schema: ZodType): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      const fields: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = issue.path.join('.') || '_';
        fields[key] ??= issue.message;
      }
      res.status(400).json({ error: result.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ', fields });
      return;
    }
    req.body = result.data;
    next();
  };
}
