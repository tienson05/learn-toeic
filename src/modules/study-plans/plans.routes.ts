import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { parseId } from '../../utils/params.js';
import * as repo from './plans.repository.js';
import { createPlanSchema, updateDaySchema, updatePlanSchema } from './plans.schemas.js';

/**
 * Lộ trình học (mount tại /api, cần đăng nhập):
 *   GET    /plan-templates        lộ trình mẫu (vd TOEIC L&R – 45 ngày)
 *   GET    /plans                 các lộ trình của tôi + tiến độ
 *   POST   /plans                 { templateId, startDate?, title? } hoặc { title, totalDays, startDate? }
 *   GET    /plans/today           buổi hôm nay của lộ trình đang chạy (trang chủ)
 *   GET | PATCH | DELETE /plans/:id     (PATCH: title, description, startDate, status)
 *   PATCH  /plan-days/:id         nhật ký buổi (status, minutes, newWords, lCorrect…) hoặc sửa nội dung buổi
 */
export const plansRouter = Router();

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

plansRouter.get('/plan-templates', requireAuth, async (_req, res) => {
  res.json({ templates: await repo.listTemplates() });
});

plansRouter.get('/plans', requireAuth, async (req, res) => {
  res.json({ plans: await repo.listPlans(uid(req)) });
});

plansRouter.post('/plans', requireAuth, validateBody(createPlanSchema), async (req, res) => {
  res.status(201).json(await repo.createPlan(uid(req), req.body));
});

plansRouter.get('/plans/today', requireAuth, async (req, res) => {
  res.json(await repo.getToday(uid(req)));
});

plansRouter.get('/plans/:id', requireAuth, async (req, res) => {
  res.json(await repo.getPlan(uid(req), parseId(req.params.id)));
});

plansRouter.patch('/plans/:id', requireAuth, validateBody(updatePlanSchema), async (req, res) => {
  res.json({ plan: await repo.updatePlan(uid(req), parseId(req.params.id), req.body) });
});

plansRouter.delete('/plans/:id', requireAuth, async (req, res) => {
  await repo.deletePlan(uid(req), parseId(req.params.id));
  res.status(204).end();
});

plansRouter.patch('/plan-days/:id', requireAuth, validateBody(updateDaySchema), async (req, res) => {
  res.json({ day: await repo.updateDay(uid(req), parseId(req.params.id), req.body) });
});
