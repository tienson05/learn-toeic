import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../../db/pool.js';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';

/**
 * Cài đặt của người dùng:  GET /api/settings   PATCH /api/settings
 */
export const settingsRouter = Router();
settingsRouter.use(requireAuth);

const COLUMNS = `timezone, exam_date::text AS "examDate", target_score AS "targetScore",
  srs_intervals AS "srsIntervals", new_cards_per_day AS "newCardsPerDay",
  max_reviews_per_day AS "maxReviewsPerDay", leech_threshold AS "leechThreshold",
  enabled_card_kinds AS "enabledCardKinds", preferred_accent AS "preferredAccent",
  auto_play_audio AS "autoPlayAudio"`;

const FIELD_COLUMNS: Record<string, string> = {
  timezone: 'timezone',
  examDate: 'exam_date',
  targetScore: 'target_score',
  srsIntervals: 'srs_intervals',
  newCardsPerDay: 'new_cards_per_day',
  maxReviewsPerDay: 'max_reviews_per_day',
  leechThreshold: 'leech_threshold',
  enabledCardKinds: 'enabled_card_kinds',
  preferredAccent: 'preferred_accent',
  autoPlayAudio: 'auto_play_audio',
};

const isTimeZone = (tz: string) => {
  try {
    new Intl.DateTimeFormat('en', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};

const settingsPatch = z
  .object({
    timezone: z.string().max(64).refine(isTimeZone, 'Múi giờ không hợp lệ (vd Asia/Ho_Chi_Minh)'),
    examDate: z.iso.date('Ngày thi dạng YYYY-MM-DD').nullable(),
    targetScore: z.number().int().min(10).max(990).nullable(),
    srsIntervals: z
      .array(z.number().int().min(1, 'Khoảng lặp tối thiểu 1 ngày').max(3650, 'Khoảng lặp tối đa 3650 ngày'))
      .min(1, 'Cần ít nhất 1 khoảng lặp')
      .max(15, 'Tối đa 15 bậc')
      .refine((a) => a.every((v, i) => i === 0 || v > a[i - 1]!), 'Các khoảng lặp phải tăng dần'),
    newCardsPerDay: z.number().int().min(0).max(500),
    maxReviewsPerDay: z.number().int().min(1).max(5000),
    leechThreshold: z.number().int().min(1).max(50),
    enabledCardKinds: z
      .array(z.enum(['recognize', 'cloze', 'type_meaning']))
      .min(1, 'Bật ít nhất 1 kiểu thẻ')
      .transform((a) => [...new Set(a)]),
    preferredAccent: z.enum(['us', 'uk']),
    autoPlayAudio: z.boolean(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

settingsRouter.get('/', async (req, res) => {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM user_settings WHERE user_id = $1`, [req.session.userId]);
  res.json({ settings: rows[0] });
});

settingsRouter.patch('/', validateBody(settingsPatch), async (req, res) => {
  const sets: string[] = [];
  const values: unknown[] = [req.session.userId];
  for (const [key, value] of Object.entries(req.body as Record<string, unknown>)) {
    const column = FIELD_COLUMNS[key];
    if (!column) continue;
    values.push(value);
    sets.push(`${column} = $${values.length}`);
  }
  const { rows } = await pool.query(
    `UPDATE user_settings SET ${sets.join(', ')}, updated_at = now() WHERE user_id = $1 RETURNING ${COLUMNS}`,
    values,
  );
  res.json({ settings: rows[0] });
});
