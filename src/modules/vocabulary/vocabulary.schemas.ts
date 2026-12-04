import { z } from 'zod';

export const PARTS_OF_SPEECH = [
  'n', 'v', 'adj', 'adv', 'phrasal_v', 'phrase', 'prep', 'conj', 'pron', 'det', 'idiom', 'other',
] as const;
export const SENTENCE_KINDS = ['own', 'from_test', 'ai_example'] as const;
export const PHRASE_KINDS = ['collocation', 'phrasal_verb', 'idiom', 'other'] as const;
export const RELATIONS = ['synonym', 'antonym', 'confusable'] as const;

/**
 * Chuỗi tùy chọn: undefined = không gửi (giữ nguyên khi sửa), '' hoặc null = xóa giá trị.
 */
const optText = (max: number) =>
  z
    .union([z.string().trim().max(max, `Tối đa ${max} ký tự`), z.null()])
    .optional()
    .transform((v) => (v === '' ? null : v));

const requiredText = (max: number, message: string) =>
  z.string({ error: message }).trim().min(1, message).max(max, `Tối đa ${max} ký tự`);

const wordFamilySchema = z
  .object({
    n: z.string().trim().max(200).optional(),
    v: z.string().trim().max(200).optional(),
    adj: z.string().trim().max(200).optional(),
    adv: z.string().trim().max(200).optional(),
  })
  .transform((family) =>
    Object.fromEntries(Object.entries(family).filter(([, value]) => value)),
  );

// ---------- Câu / cụm từ / quan hệ ----------
export const sentenceInput = z.object({
  en: requiredText(1000, 'Nhập câu tiếng Anh'),
  vi: optText(1000),
  kind: z.enum(SENTENCE_KINDS).default('own'),
  // Có khi câu đã được nhờ AI sửa trước lúc lưu từ (trang "Thêm từ đầy đủ")
  verified: z.boolean().default(false),
  originalEn: optText(1000),
  aiExplanation: optText(2000),
});

export const sentencePatch = z.object({
  en: requiredText(1000, 'Nhập câu tiếng Anh').optional(),
  vi: optText(1000),
  kind: z.enum(SENTENCE_KINDS).optional(),
  verified: z.boolean().optional(),
  originalEn: optText(1000),
  aiExplanation: optText(2000),
});

export const phraseInput = z.object({
  phrase: requiredText(200, 'Nhập cụm từ'),
  meaningVi: optText(500),
  example: optText(1000),
  kind: z.enum(PHRASE_KINDS).default('collocation'),
});

export const phrasePatch = z.object({
  phrase: requiredText(200, 'Nhập cụm từ').optional(),
  meaningVi: optText(500),
  example: optText(1000),
  kind: z.enum(PHRASE_KINDS).optional(),
});

export const relationInput = z.object({
  relation: z.enum(RELATIONS),
  text: requiredText(200, 'Nhập từ'),
  note: optText(500),
});

// ---------- Từ ----------
const wordFields = {
  term: requiredText(100, 'Nhập từ / cụm từ'),
  partOfSpeech: z.enum(PARTS_OF_SPEECH).nullable().optional(),
  meaningVi: optText(500),
  ipaUk: optText(100),
  ipaUs: optText(100),
  wordFamily: wordFamilySchema.optional(),
  topic: optText(100),
  toeicPart: z.number().int().min(1).max(7).nullable().optional(),
  source: optText(200),
  mnemonic: optText(1000),
  imageUrl: optText(500),
  deckId: z.number().int().positive().nullable().optional(),
};

export const createWordSchema = z.object({
  ...wordFields,
  sentences: z.array(sentenceInput).max(20).default([]),
  phrases: z.array(phraseInput).max(30).default([]),
  relations: z.array(relationInput).max(50).default([]),
});

export const updateWordSchema = z
  .object({ ...wordFields, term: wordFields.term.optional() })
  .refine((v) => Object.keys(v).length > 0, 'Không có gì để cập nhật');

export const listWordsQuery = z.object({
  q: z.string().trim().max(100).optional(),
  deckId: z.coerce.number().int().positive().optional(),
  topic: z.string().trim().max(100).optional(),
  part: z.coerce.number().int().min(1).max(7).optional(),
  incomplete: z
    .enum(['1', 'true', '0', 'false'])
    .optional()
    .transform((v) => v === '1' || v === 'true'),
  sort: z.enum(['newest', 'oldest', 'alpha']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(30),
});

export type CreateWordInput = z.infer<typeof createWordSchema>;
export type UpdateWordInput = z.infer<typeof updateWordSchema>;
export type ListWordsQuery = z.infer<typeof listWordsQuery>;
export type SentenceInput = z.infer<typeof sentenceInput>;
export type SentencePatch = z.infer<typeof sentencePatch>;
export type PhraseInput = z.infer<typeof phraseInput>;
export type PhrasePatch = z.infer<typeof phrasePatch>;
export type RelationInput = z.infer<typeof relationInput>;
