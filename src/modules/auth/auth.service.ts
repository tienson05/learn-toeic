import argon2 from 'argon2';
import { HttpError } from '../../utils/http-error.js';
import * as repo from './auth.repository.js';
import type { LoginInput, RegisterInput } from './auth.schemas.js';

export interface SessionUser {
  id: number;
  username: string;
}

const INVALID_LOGIN = 'Sai tên tài khoản hoặc mật khẩu';

// Hash giả để khi tên tài khoản không tồn tại vẫn tốn thời gian như khi sai mật khẩu
// → không đoán được tên tài khoản nào có thật qua thời gian phản hồi.
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= argon2.hash('dummy-password-for-timing'));

export async function register(input: RegisterInput): Promise<SessionUser> {
  const passwordHash = await argon2.hash(input.password, { type: argon2.argon2id });
  const user = await repo.createUser(input.username, passwordHash);
  if (!user) throw new HttpError(409, 'Tên tài khoản đã được sử dụng');
  await repo.touchLastLogin(user.id);
  return user;
}

export async function login(input: LoginInput): Promise<SessionUser> {
  const user = await repo.findUserByUsername(input.username);
  if (!user) {
    await argon2.verify(await getDummyHash(), input.password);
    throw new HttpError(401, INVALID_LOGIN);
  }
  const ok = await argon2.verify(user.password_hash, input.password);
  if (!ok) throw new HttpError(401, INVALID_LOGIN);

  await repo.touchLastLogin(user.id);
  return { id: user.id, username: user.username };
}
