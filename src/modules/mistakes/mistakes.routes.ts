import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { HttpError } from '../../utils/http-error.js';
import { parseId } from '../../utils/params.js';
import * as repo from './mistakes.repository.js';
import { createMistakeSchema, listMistakesQuery, updateMistakeSchema, weakPointPatch, weakPointSchema } from './mistakes.schemas.js';

/**
 * Sổ lỗi sai (mount tại /api, cần đăng nhập):
 *   GET    /mistakes            ?q=&part=&skill=L|R&errorType=&status=&sort=newest|oldest&page=&limit=
 *   POST   /mistakes            ghi 1 câu sai (tự tạo thẻ ôn nếu có nội dung câu)
 *   GET    /mistakes/stats      loại lỗi × Part, tình trạng, giai đoạn, chủ điểm sai nhiều
 *   GET    /mistakes/options    gợi ý cho form (loại lỗi, nguồn, chủ điểm, câu ghi gần nhất)
 *   GET | PATCH | DELETE /mistakes/:id
 *   GET | POST /weak-points     PATCH | DELETE /weak-points/:id     (3 điểm yếu nhất theo mốc)
 */
export const mistakesRouter = Router();

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

mistakesRouter.get('/mistakes', requireAuth, async (req, res) => {
  const parsed = listMistakesQuery.safeParse(req.query);
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message ?? 'Tham số không hợp lệ');
  res.json(await repo.listMistakes(uid(req), parsed.data));
});

mistakesRouter.get('/mistakes/stats', requireAuth, async (req, res) => {
  res.json(await repo.getStats(uid(req)));
});

mistakesRouter.get('/mistakes/options', requireAuth, async (req, res) => {
  res.json(await repo.getOptions(uid(req)));
});

mistakesRouter.post('/mistakes', requireAuth, validateBody(createMistakeSchema), async (req, res) => {
  res.status(201).json({ mistake: await repo.createMistake(uid(req), req.body) });
});

mistakesRouter.get('/mistakes/:id', requireAuth, async (req, res) => {
  res.json({ mistake: await repo.getMistake(uid(req), parseId(req.params.id)) });
});

mistakesRouter.patch('/mistakes/:id', requireAuth, validateBody(updateMistakeSchema), async (req, res) => {
  res.json({ mistake: await repo.updateMistake(uid(req), parseId(req.params.id), req.body) });
});

mistakesRouter.delete('/mistakes/:id', requireAuth, async (req, res) => {
  await repo.deleteMistake(uid(req), parseId(req.params.id));
  res.status(204).end();
});

// ----- 3 điểm yếu nhất theo mốc -----
mistakesRouter.get('/weak-points', requireAuth, async (req, res) => {
  res.json({ weakPoints: await repo.listWeakPoints(uid(req)) });
});

mistakesRouter.post('/weak-points', requireAuth, validateBody(weakPointSchema), async (req, res) => {
  res.status(201).json({ weakPoint: await repo.createWeakPoint(uid(req), req.body) });
});

mistakesRouter.patch('/weak-points/:id', requireAuth, validateBody(weakPointPatch), async (req, res) => {
  res.json({ weakPoint: await repo.updateWeakPoint(uid(req), parseId(req.params.id), req.body) });
});

mistakesRouter.delete('/weak-points/:id', requireAuth, async (req, res) => {
  await repo.deleteWeakPoint(uid(req), parseId(req.params.id));
  res.status(204).end();
});
