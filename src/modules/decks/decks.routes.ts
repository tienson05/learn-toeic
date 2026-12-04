import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../../db/pool.js';
import { PgCode, pgErrorCode } from '../../db/tx.js';
import { requireAuth } from '../../middlewares/require-auth.js';
import { validateBody } from '../../middlewares/validate.js';
import { HttpError } from '../../utils/http-error.js';
import { parseId } from '../../utils/params.js';

/**
 * Bộ từ (chỉ để tự phân nhóm từ vựng).
 *   GET /api/decks   POST /api/decks   PATCH /api/decks/:id   DELETE /api/decks/:id
 * Xóa bộ từ không xóa từ – từ chỉ bị bỏ khỏi bộ.
 */
export const decksRouter = Router();
decksRouter.use(requireAuth);

const deckSchema = z.object({
  title: z.string({ error: 'Nhập tên bộ từ' }).trim().min(1, 'Nhập tên bộ từ').max(100),
  description: z.string().trim().max(500).nullable().optional(),
});

const DECK_COLUMNS = `d.id, d.title, d.description,
  (SELECT count(*) FROM words w WHERE w.deck_id = d.id) AS "wordCount"`;

function mapDeckError(err: unknown): never {
  if (pgErrorCode(err) === PgCode.UNIQUE_VIOLATION) throw new HttpError(409, 'Tên bộ từ đã tồn tại');
  throw err;
}

decksRouter.get('/', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT ${DECK_COLUMNS} FROM decks d WHERE d.user_id = $1 ORDER BY d.id`,
    [req.session.userId],
  );
  res.json({ decks: rows });
});

decksRouter.post('/', validateBody(deckSchema), async (req, res) => {
  try {
    const { rows } = await pool.query(
      `INSERT INTO decks (user_id, title, description) VALUES ($1, $2, $3)
       RETURNING id, title, description, 0 AS "wordCount"`,
      [req.session.userId, req.body.title, req.body.description ?? null],
    );
    res.status(201).json({ deck: rows[0] });
  } catch (err) {
    mapDeckError(err);
  }
});

decksRouter.patch('/:id', validateBody(deckSchema.partial()), async (req, res) => {
  try {
    const { rows } = await pool.query(
      `UPDATE decks d SET title = coalesce($3, d.title),
                          description = CASE WHEN $4 THEN $5 ELSE d.description END
        WHERE d.id = $1 AND d.user_id = $2
        RETURNING ${DECK_COLUMNS}`,
      [parseId(req.params.id), req.session.userId, req.body.title ?? null,
       req.body.description !== undefined, req.body.description ?? null],
    );
    if (!rows[0]) throw new HttpError(404, 'Không tìm thấy bộ từ');
    res.json({ deck: rows[0] });
  } catch (err) {
    if (err instanceof HttpError) throw err;
    mapDeckError(err);
  }
});

decksRouter.delete('/:id', async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM decks WHERE id = $1 AND user_id = $2', [
    parseId(req.params.id),
    req.session.userId,
  ]);
  if (!rowCount) throw new HttpError(404, 'Không tìm thấy bộ từ');
  res.status(204).end();
});
