/**
 * Thuật toán ôn ngắt quãng theo bậc (xem docs/spaced-repetition.md). Hàm thuần – không đụng DB.
 *
 * Bậc 0 = thẻ mới / vừa quên (ôn lại ngay trong phiên). Bậc n ≥ 1 → khoảng intervals[n - 1] ngày.
 *   Quên → bậc 0, hôm nay ôn lại      Khó → giữ bậc (tối thiểu 1)
 *   Nhớ  → +1 bậc                      Dễ  → +2 bậc
 */

export const RATINGS = ['again', 'hard', 'good', 'easy'] as const;
export type Rating = (typeof RATINGS)[number];

export const DEFAULT_INTERVALS = [1, 3, 7, 14, 30, 90, 180];

export interface CardState {
  step: number;
  lapses: number;
  /** Thẻ đã từng ôn chưa (chưa → "Quên" không tính là lần quên) */
  reviewed: boolean;
}

export interface ScheduleResult {
  step: number;
  intervalDays: number;
  dueDate: string;
  lapses: number;
  isLeech: boolean;
}

/** 'YYYY-MM-DD' + n ngày (tính theo lịch, không lệch múi giờ). */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Số ngày ứng với bậc (bậc vượt thang → khoảng cuối cùng). */
export function intervalForStep(step: number, intervals: readonly number[]): number {
  if (step <= 0 || intervals.length === 0) return 0;
  return intervals[Math.min(step, intervals.length) - 1]!;
}

export function nextStep(step: number, rating: Rating, maxStep: number): number {
  const current = Math.min(Math.max(step, 0), maxStep);
  switch (rating) {
    case 'again':
      return 0;
    case 'hard':
      return Math.max(current, 1);
    case 'good':
      return Math.min(current + 1, maxStep);
    case 'easy':
      return Math.min(current + 2, maxStep);
  }
}

export function schedule(
  card: CardState,
  rating: Rating,
  options: { intervals: readonly number[]; today: string; leechThreshold: number },
): ScheduleResult {
  const intervals = options.intervals.length ? options.intervals : DEFAULT_INTERVALS;
  const step = nextStep(card.step, rating, intervals.length);
  const intervalDays = intervalForStep(step, intervals);
  // Chỉ tính "quên" khi thẻ đã thuộc (bậc ≥ 1); thẻ mới học sai lần đầu là bình thường
  const lapses = card.lapses + (rating === 'again' && card.reviewed && card.step > 0 ? 1 : 0);
  return {
    step,
    intervalDays,
    dueDate: addDays(options.today, intervalDays),
    lapses,
    isLeech: lapses >= options.leechThreshold,
  };
}

/** Khoảng ngày của cả 4 nút – để hiện trên nút ("Nhớ · 3 ngày"). */
export function previewIntervals(step: number, intervals: readonly number[]): Record<Rating, number> {
  const list = intervals.length ? intervals : DEFAULT_INTERVALS;
  return Object.fromEntries(
    RATINGS.map((r) => [r, intervalForStep(nextStep(step, r, list.length), list)]),
  ) as Record<Rating, number>;
}
