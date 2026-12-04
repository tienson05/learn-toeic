import { HttpError } from './http-error.js';

/** Đọc id dương từ req.params, sai → 400. */
export function parseId(value: unknown, name = 'id'): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, `${name} không hợp lệ`);
  return id;
}
