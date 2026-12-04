import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { parseId } from '../../utils/params.js';
import { cardsOfWord, getSummary, getTodayQueue, gradeCard, updateCard } from './reviews.repository.js';
import { RATINGS } from './srs.js';

/**
 * Ôn tập ngắt quãng (mount tại /api, cần đăng nhập):
 *   GET   /reviews/today        hàng ôn hôm nay (tự tạo thẻ cho từ mới)
 *   GET   /reviews/summary      số thẻ cần ôn, lịch 7 ngày tới… (trang chủ)
 *   POST  /reviews/:cardId      chấm thẻ { rating: again|hard|good|easy, responseMs?, answerText? }
 *   GET   /words/:id/cards      lịch ôn các thẻ của 1 từ
 *   PATCH /cards/:id            { suspended?: boolean, reset?: true }
 */
export const reviewsRouter = Router();

const gradeSchema = z.object({
  rating: z.enum(RATINGS, { error: 'Chọn Quên / Khó / Nhớ / Dễ' }),
  responseMs: z.number().int().min(0).max(3_600_000).optional(),
  answerText: z.string().max(300).optional(),
});

const cardPatch = z
  .object({ suspended: z.boolean().optional(), reset: z.literal(true).optional() })
  .refine((v) => v.suspended !== undefined || v.reset, 'Không có gì để cập nhật');

reviewsRouter.get('/reviews/today', requireAuth, async (req, res) => {
  res.json(await getTodayQueue(req.session.userId!));
});

reviewsRouter.get('/reviews/summary', requireAuth, async (req, res) => {
  res.json(await getSummary(req.session.userId!));
});

reviewsRouter.post('/reviews/:cardId', requireAuth, validateBody(gradeSchema), async (req, res) => {
  res.json({ card: await gradeCard(req.session.userId!, parseId(req.params.cardId, 'cardId'), req.body) });
});

reviewsRouter.get('/words/:id/cards', requireAuth, async (req, res) => {
  res.json({ cards: await cardsOfWord(req.session.userId!, parseId(req.params.id)) });
});

reviewsRouter.patch('/cards/:id', requireAuth, validateBody(cardPatch), async (req, res) => {
  await updateCard(req.session.userId!, parseId(req.params.id), req.body);
  res.status(204).end();
});
