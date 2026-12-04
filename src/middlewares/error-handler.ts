import type { ErrorRequestHandler, RequestHandler } from 'express';
import { isProduction } from '../config/env.js';

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({ error: 'Không tìm thấy', path: req.originalUrl });
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = typeof err?.status === 'number' ? err.status : 500;
  if (status >= 500) console.error('[server]', err);
  res.status(status).json({
    error: status >= 500 ? 'Lỗi máy chủ' : String(err?.message ?? 'Yêu cầu không hợp lệ'),
    ...(isProduction || status < 500
      ? {}
      : { detail: err instanceof Error ? err.message : String(err) }),
  });
};
