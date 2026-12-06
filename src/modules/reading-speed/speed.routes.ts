import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { parseId } from '../../utils/params.js';
import * as repo from './speed.repository.js';
import { createSpeedSchema, updateSpeedSchema } from './speed.schemas.js';

/**
 * Tốc độ làm Reading (mount tại /api, cần đăng nhập):
 *   GET    /speed-logs        nhật ký bấm giờ + thống kê theo Part + gợi ý (hôm nay, buổi, nguồn)
 *   POST   /speed-logs        { parts: [5|6|7], questions, actualMinutes?, correct?, targetMinutes?, logDate?, sessionNo?, source?, note? }
 *   PATCH | DELETE /speed-logs/:id
 */
export const speedRouter = Router();

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

speedRouter.get('/speed-logs', requireAuth, async (req, res) => {
  res.json(await repo.listLogs(uid(req)));
});

speedRouter.post('/speed-logs', requireAuth, validateBody(createSpeedSchema), async (req, res) => {
  res.status(201).json({ log: await repo.createLog(uid(req), req.body) });
});

speedRouter.patch('/speed-logs/:id', requireAuth, validateBody(updateSpeedSchema), async (req, res) => {
  res.json({ log: await repo.updateLog(uid(req), parseId(req.params.id), req.body) });
});

speedRouter.delete('/speed-logs/:id', requireAuth, async (req, res) => {
  await repo.deleteLog(uid(req), parseId(req.params.id));
  res.status(204).end();
});
