import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import { sessionMiddleware } from './config/session.js';
import { checkDb } from './db/pool.js';
import { errorHandler, notFound } from './middlewares/error-handler.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { decksRouter } from './modules/decks/decks.routes.js';
import { examsRouter } from './modules/exams/exams.routes.js';
import { grammarRouter } from './modules/grammar/grammar.routes.js';
import { speedRouter } from './modules/reading-speed/speed.routes.js';
import { mistakesRouter } from './modules/mistakes/mistakes.routes.js';
import { plansRouter } from './modules/study-plans/plans.routes.js';
import { cambridgeImportRouter, pronunciationRouter } from './modules/pronunciation/pronunciation.routes.js';
import { reviewsRouter } from './modules/reviews/reviews.routes.js';
import { settingsRouter } from './modules/settings/settings.routes.js';
import { vocabularyRouter } from './modules/vocabulary/vocabulary.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  // Bookmarklet Cambridge: CORS + mã bí mật riêng, body lớn hơn → đặt trước json() và session
  app.use('/api/pronunciation/cambridge', cambridgeImportRouter);
  app.use(express.json({ limit: '1mb' }));
  // Giao diện: các trang HTML tĩnh trong public/ (index.html, login.html, register.html)
  app.use(express.static(path.resolve('public'), { extensions: ['html'] }));
  app.use(sessionMiddleware);

  // Kiểm tra server + kết nối PostgreSQL
  app.get('/api/health', async (_req, res) => {
    try {
      const db = await checkDb();
      res.json({ status: 'ok', db, serverTime: new Date().toISOString() });
    } catch (err) {
      res.status(503).json({
        status: 'error',
        db: null,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  app.use('/api/auth', authRouter);
  app.use('/api/decks', decksRouter);
  app.use('/api/settings', settingsRouter);
  app.use('/api', pronunciationRouter);
  app.use('/api', reviewsRouter);
  app.use('/api', mistakesRouter);
  app.use('/api', plansRouter);
  app.use('/api', examsRouter);
  app.use('/api', grammarRouter);
  app.use('/api', speedRouter);
  app.use('/api', vocabularyRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
