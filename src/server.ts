import { env } from './config/env.js';
import { createApp } from './app.js';
import { checkDb, closeDb } from './db/pool.js';

async function main() {
  try {
    const db = await checkDb();
    console.log(
      `[db] Đã kết nối database "${db.database}" (PostgreSQL ${db.postgres}, ${db.tables} bảng)`,
    );
  } catch (err) {
    console.error(
      `[db] Không kết nối được PostgreSQL tại ${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}:`,
      err instanceof Error ? err.message : err,
    );
    process.exit(1);
  }

  const server = createApp().listen(env.PORT, () => {
    console.log(`[server] Đang chạy tại http://localhost:${env.PORT}`);
  });

  server.on('error', (err) => {
    console.error('[server] Không khởi động được:', err.message);
    process.exit(1);
  });

  const shutdown = (signal: string) => {
    console.log(`[server] Nhận ${signal}, đang tắt…`);
    server.close(async () => {
      await closeDb();
      process.exit(0);
    });
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

void main();
