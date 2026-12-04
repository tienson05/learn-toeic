import express, { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { rateLimit } from '../../middlewares/rate-limit.js';
import { HttpError } from '../../utils/http-error.js';
import { parseId } from '../../utils/params.js';
import { AUDIO_ROOT, isValidAudioPath } from './audio-store.js';
import {
  cambridgeImportSchema,
  createImportToken,
  fetchFromWiktionary,
  hasImportToken,
  importCambridge,
  revokeImportToken,
  userIdFromToken,
  userOwnsAudio,
} from './pronunciation.service.js';

/**
 * Phát âm (mount tại /api, cần đăng nhập):
 *   POST   /words/:id/pronunciation   lấy (lại) phát âm từ Wiktionary
 *   GET    /audio/:accent/:file       phát file mp3 đã lưu (chỉ file của từ mình)
 *   GET | POST | DELETE /pronunciation/token   mã bí mật cho bookmarklet Cambridge
 */
export const pronunciationRouter = Router();

pronunciationRouter.post('/words/:id/pronunciation', requireAuth, async (req, res) => {
  res.json({ pronunciation: await fetchFromWiktionary(req.session.userId!, parseId(req.params.id)) });
});

pronunciationRouter.get('/audio/:accent/:file', requireAuth, async (req, res) => {
  const rel = `${req.params.accent}/${req.params.file}`;
  if (!isValidAudioPath(rel) || !(await userOwnsAudio(req.session.userId!, rel))) {
    throw new HttpError(404, 'Không tìm thấy file âm thanh');
  }
  res.sendFile(rel, {
    root: AUDIO_ROOT,
    headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=31536000, immutable' },
  });
});

pronunciationRouter.get('/pronunciation/token', requireAuth, async (req, res) => {
  res.json({ hasToken: await hasImportToken(req.session.userId!) });
});

pronunciationRouter.post('/pronunciation/token', requireAuth, async (req, res) => {
  res.status(201).json({ token: await createImportToken(req.session.userId!) });
});

pronunciationRouter.delete('/pronunciation/token', requireAuth, async (req, res) => {
  await revokeImportToken(req.session.userId!);
  res.status(204).end();
});

/**
 * POST /api/pronunciation/cambridge – nhận phát âm do bookmarklet gửi từ trang Cambridge
 * người dùng đang xem trong trình duyệt của họ. Xác thực bằng mã bí mật (header X-Import-Token)
 * vì cookie đăng nhập không được gửi kèm từ trang web khác.
 * Mount TRƯỚC express.json() chung (cần giới hạn dung lượng lớn hơn để chứa mp3).
 */
export const CAMBRIDGE_ORIGIN = 'https://dictionary.cambridge.org';
export const cambridgeImportRouter = Router();

cambridgeImportRouter.use((req, res, next) => {
  if (req.headers.origin === CAMBRIDGE_ORIGIN) {
    res.set({
      'Access-Control-Allow-Origin': CAMBRIDGE_ORIGIN,
      'Access-Control-Allow-Private-Network': 'true',
      Vary: 'Origin',
    });
  }
  if (req.method === 'OPTIONS') {
    if (req.headers.origin === CAMBRIDGE_ORIGIN) {
      res.set({
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type, X-Import-Token',
        'Access-Control-Max-Age': '600',
      });
    }
    res.status(204).end();
    return;
  }
  next();
});

cambridgeImportRouter.post(
  '/',
  rateLimit({ windowMs: 60_000, max: 30, message: 'Gửi quá nhanh, thử lại sau 1 phút' }),
  express.json({ limit: '8mb' }),
  async (req, res) => {
    const userId = await userIdFromToken(req.get('x-import-token') ?? '');
    if (!userId) throw new HttpError(401, 'Mã bookmarklet sai hoặc đã đổi – tạo lại nút trong Cài đặt của Learn TOEIC');
    const parsed = cambridgeImportSchema.safeParse(req.body);
    if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ');
    try {
      res.json({ results: await importCambridge(userId, parsed.data) });
    } catch (err) {
      if (err instanceof Error && /mp3|âm thanh/.test(err.message)) throw new HttpError(400, err.message);
      throw err;
    }
  },
);
