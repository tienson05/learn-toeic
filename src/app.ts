import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import { checkDb } from './db/pool.js';
import { errorHandler, notFound } from './middlewares/error-handler.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));
  app.use(express.static(path.resolve('public')));

  app.get('/', (_req, res) => {
    res.json({ app: 'learn-toeic-with-ts', status: 'running', health: '/api/health' });
  });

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

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
