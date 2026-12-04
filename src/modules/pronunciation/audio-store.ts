import { createHash } from 'node:crypto';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Accent } from './wiktionary.js';

/** Thư mục lưu mp3 (đã nằm trong .gitignore – chỉ dùng cá nhân). */
export const AUDIO_ROOT = path.resolve('storage', 'audio');

export const MAX_AUDIO_BYTES = 1024 * 1024; // 1 MB – một file phát âm thường chỉ 10–40 KB
const FILE_NAME = /^[a-z]+-[a-f0-9]{16}\.mp3$/;

/** Đúng là file mp3? (thẻ ID3 hoặc khung MPEG audio) */
export function looksLikeMp3(buf: Buffer) {
  if (buf.length < 4) return false;
  if (buf.subarray(0, 3).toString('latin1') === 'ID3') return true;
  return buf[0] === 0xff && (buf[1]! & 0xe0) === 0xe0;
}

/** Tên file cố định theo nguồn + link gốc → cùng một file thì không tải / lưu lại. */
export function audioFileName(source: string, key: string) {
  return `${source}-${createHash('sha256').update(key).digest('hex').slice(0, 16)}.mp3`;
}

/** Đường dẫn tương đối lưu trong DB, vd "us/wiktionary-0123456789abcdef.mp3". */
export const relativeAudioPath = (accent: Accent, fileName: string) => `${accent}/${fileName}`;

export function isValidAudioPath(relPath: string) {
  const [accent, file, ...rest] = relPath.split('/');
  return rest.length === 0 && (accent === 'uk' || accent === 'us') && !!file && FILE_NAME.test(file);
}

export async function audioExists(relPath: string) {
  try {
    return (await stat(path.join(AUDIO_ROOT, relPath))).isFile();
  } catch {
    return false;
  }
}

export async function saveAudio(relPath: string, data: Buffer) {
  if (!isValidAudioPath(relPath)) throw new Error(`Tên file âm thanh không hợp lệ: ${relPath}`);
  if (data.length > MAX_AUDIO_BYTES) throw new Error('File âm thanh quá lớn');
  if (!looksLikeMp3(data)) throw new Error('Dữ liệu không phải file mp3');
  const full = path.join(AUDIO_ROOT, relPath);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, data);
}
