import pg from 'pg';
import { env } from '../config/env.js';

// Cột DATE trả về chuỗi 'YYYY-MM-DD' thay vì Date của JS → không bị lệch ngày do múi giờ
pg.types.setTypeParser(pg.types.builtins.DATE, (value) => value);
// bigint (id, count(*)) trả về number thay vì string – an toàn vì giá trị luôn < 2^53
pg.types.setTypeParser(pg.types.builtins.INT8, (value) => Number(value));

export const pool = new pg.Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

pool.on('error', (err) => {
  console.error('[db] Lỗi kết nối nền:', err.message);
});

export interface DbInfo {
  database: string;
  postgres: string;
  tables: number;
}

export async function checkDb(): Promise<DbInfo> {
  const { rows } = await pool.query<DbInfo>(`
    SELECT current_database() AS database,
           current_setting('server_version') AS postgres,
           (SELECT count(*) FROM information_schema.tables
             WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS tables
  `);
  return rows[0]!;
}

export async function closeDb(): Promise<void> {
  await pool.end();
}
