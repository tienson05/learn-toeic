import { pool } from '../../db/pool.js';

export interface UserRecord {
  id: number;
  username: string;
  password_hash: string;
}

export interface PublicUser {
  id: number;
  username: string;
  displayName: string | null;
  createdAt: string;
}

const PG_UNIQUE_VIOLATION = '23505';

export async function findUserByUsername(username: string): Promise<UserRecord | null> {
  const { rows } = await pool.query<UserRecord>(
    'SELECT id, username, password_hash FROM users WHERE lower(username) = lower($1)',
    [username],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: number): Promise<PublicUser | null> {
  const { rows } = await pool.query<PublicUser>(
    `SELECT id, username, display_name AS "displayName", created_at AS "createdAt"
       FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

/** Tạo tài khoản. Trả về null nếu tên tài khoản đã tồn tại. */
export async function createUser(
  username: string,
  passwordHash: string,
): Promise<{ id: number; username: string } | null> {
  try {
    const { rows } = await pool.query<{ id: number; username: string }>(
      // Trigger users_init_space tự tạo cài đặt + chép dữ liệu mẫu cho tài khoản mới
      'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username',
      [username, passwordHash],
    );
    return rows[0]!;
  } catch (err) {
    if ((err as { code?: string }).code === PG_UNIQUE_VIOLATION) return null;
    throw err;
  }
}

export async function touchLastLogin(id: number): Promise<void> {
  await pool.query('UPDATE users SET last_login_at = now() WHERE id = $1', [id]);
}
