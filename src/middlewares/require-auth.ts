import type { RequestHandler } from 'express';

/** Chặn API khi chưa đăng nhập. Sau middleware này luôn có req.session.userId. */
export const requireAuth: RequestHandler = (req, res, next) => {
  if (!req.session.userId) {
    res.status(401).json({ error: 'Bạn cần đăng nhập' });
    return;
  }
  next();
};
