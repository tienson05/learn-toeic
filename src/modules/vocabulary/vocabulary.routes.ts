import { Router } from 'express';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { HttpError } from '../../utils/http-error.js';
import { parseId } from '../../utils/params.js';
import { currentTerm, onTermChanged, scheduleAutoFetch } from '../pronunciation/pronunciation.service.js';
import * as repo from './vocabulary.repository.js';
import {
  createWordSchema,
  listWordsQuery,
  phraseInput,
  phrasePatch,
  relationInput,
  sentenceInput,
  sentencePatch,
  updateWordSchema,
} from './vocabulary.schemas.js';

/**
 * API từ vựng (mount tại /api). Mọi truy vấn đều lọc theo người đang đăng nhập.
 *   GET    /words              ?q=&deckId=&topic=&part=&incomplete=1&sort=&page=&limit=
 *   POST   /words              tạo từ (có thể kèm sentences, phrases, relations)
 *   GET    /words/topics       chủ đề đang dùng
 *   GET    /words/:id          chi tiết
 *   PATCH  /words/:id          sửa thông tin
 *   DELETE /words/:id
 *   POST   /words/:id/sentences    PATCH|DELETE /sentences/:id
 *   POST   /words/:id/phrases      PATCH|DELETE /phrases/:id
 *   POST   /words/:id/relations    DELETE       /relations/:id
 */
export const vocabularyRouter = Router();
vocabularyRouter.use(requireAuth);

const uid = (req: { session: { userId?: number } }) => req.session.userId!;

// ----- Từ -----
vocabularyRouter.get('/words', async (req, res) => {
  const parsed = listWordsQuery.safeParse(req.query);
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message ?? 'Tham số không hợp lệ');
  res.json(await repo.listWords(uid(req), parsed.data));
});

vocabularyRouter.get('/words/topics', async (req, res) => {
  res.json({ topics: await repo.listTopics(uid(req)) });
});

vocabularyRouter.post('/words', validateBody(createWordSchema), async (req, res) => {
  const word = await repo.createWord(uid(req), req.body);
  scheduleAutoFetch(uid(req), word.id); // lấy phát âm chạy nền, không bắt người dùng chờ
  res.status(201).json({ word });
});

vocabularyRouter.get('/words/:id', async (req, res) => {
  res.json({ word: await repo.getWord(uid(req), parseId(req.params.id)) });
});

vocabularyRouter.patch('/words/:id', validateBody(updateWordSchema), async (req, res) => {
  const id = parseId(req.params.id);
  const before = req.body.term !== undefined ? await currentTerm(uid(req), id) : null;
  const word = await repo.updateWord(uid(req), id, req.body);
  if (before !== null && before.toLowerCase() !== word.term.toLowerCase()) await onTermChanged(uid(req), id);
  res.json({ word: before !== null && before.toLowerCase() !== word.term.toLowerCase() ? await repo.getWord(uid(req), id) : word });
});

vocabularyRouter.delete('/words/:id', async (req, res) => {
  await repo.deleteWord(uid(req), parseId(req.params.id));
  res.status(204).end();
});

// ----- Câu -----
vocabularyRouter.post('/words/:id/sentences', validateBody(sentenceInput), async (req, res) => {
  res.status(201).json({ sentence: await repo.addSentence(uid(req), parseId(req.params.id), req.body) });
});

vocabularyRouter.patch('/sentences/:id', validateBody(sentencePatch), async (req, res) => {
  res.json({ sentence: await repo.updateSentence(uid(req), parseId(req.params.id), req.body) });
});

vocabularyRouter.delete('/sentences/:id', async (req, res) => {
  await repo.deleteSentence(uid(req), parseId(req.params.id));
  res.status(204).end();
});

// ----- Cụm từ -----
vocabularyRouter.post('/words/:id/phrases', validateBody(phraseInput), async (req, res) => {
  res.status(201).json({ phrase: await repo.addPhrase(uid(req), parseId(req.params.id), req.body) });
});

vocabularyRouter.patch('/phrases/:id', validateBody(phrasePatch), async (req, res) => {
  res.json({ phrase: await repo.updatePhrase(uid(req), parseId(req.params.id), req.body) });
});

vocabularyRouter.delete('/phrases/:id', async (req, res) => {
  await repo.deletePhrase(uid(req), parseId(req.params.id));
  res.status(204).end();
});

// ----- Đồng nghĩa / trái nghĩa / dễ nhầm -----
vocabularyRouter.post('/words/:id/relations', validateBody(relationInput), async (req, res) => {
  res.status(201).json({ relation: await repo.addRelation(uid(req), parseId(req.params.id), req.body) });
});

vocabularyRouter.delete('/relations/:id', async (req, res) => {
  await repo.deleteRelation(uid(req), parseId(req.params.id));
  res.status(204).end();
});
