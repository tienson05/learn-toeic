import type { PoolClient } from 'pg';
import { pool } from './pool.js';

/** Chạy fn trong 1 transaction: lỗi → ROLLBACK, xong → COMMIT. */
export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

/** Mã lỗi PostgreSQL hay dùng */
export const PgCode = {
  UNIQUE_VIOLATION: '23505',
  FOREIGN_KEY_VIOLATION: '23503',
} as const;

export function pgErrorCode(err: unknown): string | undefined {
  return (err as { code?: string } | null)?.code;
}
