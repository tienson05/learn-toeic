import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { parseId } from '../../utils/params.js';
import * as repo from './exams.repository.js';
import { createExamSchema, updateExamSchema } from './exams.schemas.js';

/**
 * Điểm đề thi (mount tại /api, cần đăng nhập):
 *   GET    /exams        bảng điểm + tổng kết + các buổi làm đề trong lộ trình + ngày thi / mục tiêu
 *   POST   /exams        { name, examDate?, isFullTest?, lCorrect?, rCorrect?, lScore?, rScore?, weakestPart?, note? }
 *   GET | PATCH | DELETE /exams/:id
 */
export const examsRouter = Router();

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

examsRouter.get('/exams', requireAuth, async (req, res) => {
  res.json(await repo.listExams(uid(req)));
});

examsRouter.post('/exams', requireAuth, validateBody(createExamSchema), async (req, res) => {
  res.status(201).json({ exam: await repo.createExam(uid(req), req.body) });
});

examsRouter.get('/exams/:id', requireAuth, async (req, res) => {
  res.json({ exam: await repo.getExam(uid(req), parseId(req.params.id)) });
});

examsRouter.patch('/exams/:id', requireAuth, validateBody(updateExamSchema), async (req, res) => {
  res.json({ exam: await repo.updateExam(uid(req), parseId(req.params.id), req.body) });
});

examsRouter.delete('/exams/:id', requireAuth, async (req, res) => {
  await repo.deleteExam(uid(req), parseId(req.params.id));
  res.status(204).end();
});
