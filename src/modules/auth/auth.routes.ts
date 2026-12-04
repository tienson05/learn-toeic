import { Router, type Request } from 'express';
import { SESSION_COOKIE } from '../../config/session.js';
import { rateLimit } from '../../middlewares/rate-limit.js';
import { validateBody } from '../../middlewares/validate.js';
import { findUserById } from './auth.repository.js';
import { loginSchema, registerSchema } from './auth.schemas.js';
import * as authService from './auth.service.js';
import type { SessionUser } from './auth.service.js';

export const authRouter = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Thử quá nhiều lần, vui lòng đợi 15 phút',
});

/** Tạo phiên mới (đổi session id để chống chiếm phiên) rồi gắn người dùng vào. */
function startSession(req: Request, user: SessionUser): Promise<void> {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.userId = user.id;
      req.session.username = user.username;
      req.session.save((saveErr) => (saveErr ? reject(saveErr) : resolve()));
    });
  });
}

// POST /api/auth/register  { username, password }
authRouter.post('/register', authLimiter, validateBody(registerSchema), async (req, res) => {
  const user = await authService.register(req.body);
  await startSession(req, user);
  res.status(201).json({ user });
});

// POST /api/auth/login  { username, password }
authRouter.post('/login', authLimiter, validateBody(loginSchema), async (req, res) => {
  const user = await authService.login(req.body);
  await startSession(req, user);
  res.json({ user });
});

// POST /api/auth/logout
authRouter.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie(SESSION_COOKIE);
    res.status(204).end();
  });
});

// GET /api/auth/me – người đang đăng nhập
authRouter.get('/me', async (req, res) => {
  const userId = req.session.userId;
  const user = userId ? await findUserById(userId) : null;
  if (!user) {
    res.status(401).json({ error: 'Bạn chưa đăng nhập' });
    return;
  }
  res.json({ user });
});
