import connectPg from 'connect-pg-simple';
import session from 'express-session';
import { pool } from '../db/pool.js';
import { env, isProduction } from './env.js';

export const SESSION_COOKIE = 'toeic.sid';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const PgStore = connectPg(session);

export const sessionMiddleware = session({
  // Phiên đăng nhập lưu trong bảng user_sessions (tạo ở migration 001)
  store: new PgStore({
    pool,
    tableName: 'user_sessions',
    createTableIfMissing: false,
    pruneSessionInterval: 15 * 60, // dọn phiên hết hạn mỗi 15 phút
  }),
  name: SESSION_COOKIE,
  secret: env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  rolling: true, // còn dùng thì còn gia hạn
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: THIRTY_DAYS_MS,
  },
});
