import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { parseId } from '../../utils/params.js';
import * as repo from './grammar.repository.js';
import { createTopicSchema, practiceSchema, updateTopicSchema } from './grammar.schemas.js';

/**
 * Chủ điểm ngữ pháp (mount tại /api, cần đăng nhập):
 *   GET    /grammar-topics                 danh sách + tổng kết + lộ trình đang học
 *   POST   /grammar-topics                 { title, rules?, signals?, example?, commonMistake?, suggestedDay? }
 *   PATCH  /grammar-topics/:id             sửa nội dung, mastery, reviewDate, practiced, correct
 *   GET    /grammar-topics/:id/questions   câu luyện tập kiểu TOEIC (từ chủ điểm mẫu)
 *   POST   /grammar-topics/:id/practice    { questions, correct } – cộng thêm 1 lần luyện
 *   DELETE /grammar-topics/:id
 */
export const grammarRouter = Router();

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

grammarRouter.get('/grammar-topics', requireAuth, async (req, res) => {
  res.json(await repo.listTopics(uid(req)));
});

grammarRouter.post('/grammar-topics', requireAuth, validateBody(createTopicSchema), async (req, res) => {
  res.status(201).json({ topic: await repo.createTopic(uid(req), req.body) });
});

grammarRouter.patch('/grammar-topics/:id', requireAuth, validateBody(updateTopicSchema), async (req, res) => {
  res.json({ topic: await repo.updateTopic(uid(req), parseId(req.params.id), req.body) });
});

grammarRouter.get('/grammar-topics/:id/questions', requireAuth, async (req, res) => {
  res.json(await repo.listQuestions(uid(req), parseId(req.params.id)));
});

grammarRouter.post('/grammar-topics/:id/practice', requireAuth, validateBody(practiceSchema), async (req, res) => {
  res.json({ topic: await repo.addPractice(uid(req), parseId(req.params.id), req.body) });
});

grammarRouter.delete('/grammar-topics/:id', requireAuth, async (req, res) => {
  await repo.deleteTopic(uid(req), parseId(req.params.id));
  res.status(204).end();
});
