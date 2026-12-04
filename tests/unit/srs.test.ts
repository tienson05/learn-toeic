import { describe, expect, it } from 'vitest';
import { isCorrectAnswer, makeCloze } from '../../src/modules/reviews/cloze.js';
import { addDays, DEFAULT_INTERVALS, previewIntervals, schedule } from '../../src/modules/reviews/srs.js';

const opts = { intervals: DEFAULT_INTERVALS, today: '2026-12-05', leechThreshold: 4 };
const fresh = { step: 0, lapses: 0, reviewed: false };

describe('schedule', () => {
  it('thẻ mới: Quên → hôm nay, Khó → 1 ngày, Nhớ → 1 ngày, Dễ → 3 ngày', () => {
    expect(schedule(fresh, 'again', opts)).toMatchObject({ step: 0, intervalDays: 0, dueDate: '2026-12-05', lapses: 0 });
    expect(schedule(fresh, 'hard', opts)).toMatchObject({ step: 1, intervalDays: 1, dueDate: '2026-12-06' });
    expect(schedule(fresh, 'good', opts)).toMatchObject({ step: 1, intervalDays: 1, dueDate: '2026-12-06' });
    expect(schedule(fresh, 'easy', opts)).toMatchObject({ step: 2, intervalDays: 3, dueDate: '2026-12-08' });
  });

  it('đi hết thang 1 → 3 → 7 → 14 → 30 → 90 → 180 rồi giữ 180', () => {
    let card = { ...fresh };
    const seen: number[] = [];
    for (let i = 0; i < 9; i++) {
      const r = schedule(card, 'good', opts);
      seen.push(r.intervalDays);
      card = { step: r.step, lapses: r.lapses, reviewed: true };
    }
    expect(seen).toEqual([1, 3, 7, 14, 30, 90, 180, 180, 180]);
  });

  it('Khó giữ nguyên khoảng; Quên thẻ đã thuộc → bậc 0, tính 1 lần quên', () => {
    const card = { step: 3, lapses: 1, reviewed: true };
    expect(schedule(card, 'hard', opts)).toMatchObject({ step: 3, intervalDays: 7, dueDate: '2026-12-12' });
    expect(schedule(card, 'again', opts)).toMatchObject({ step: 0, intervalDays: 0, lapses: 2, isLeech: false });
  });

  it('quên lần thứ 4 → từ cứng đầu', () => {
    expect(schedule({ step: 2, lapses: 3, reviewed: true }, 'again', opts).isLeech).toBe(true);
  });

  it('thang tùy chỉnh 1 ngày – 1 tuần – 1 tháng; bậc cũ vượt thang mới vẫn chạy', () => {
    const custom = { ...opts, intervals: [1, 7, 30] };
    expect(schedule({ step: 1, lapses: 0, reviewed: true }, 'good', custom).intervalDays).toBe(7);
    expect(schedule({ step: 6, lapses: 0, reviewed: true }, 'hard', custom)).toMatchObject({ step: 3, intervalDays: 30 });
  });

  it('cộng ngày qua tháng / năm / năm nhuận', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(addDays('2026-12-05', 180)).toBe('2027-06-03');
  });

  it('xem trước khoảng của 4 nút', () => {
    expect(previewIntervals(0, DEFAULT_INTERVALS)).toEqual({ again: 0, hard: 1, good: 1, easy: 3 });
    expect(previewIntervals(2, DEFAULT_INTERVALS)).toEqual({ again: 0, hard: 3, good: 7, easy: 14 });
  });
});

describe('cloze', () => {
  it.each([
    ['We postponed the meeting.', 'postpone', 'We _____ the meeting.', 'postponed'],
    ['They are postponing it.', 'postpone', 'They are _____ it.', 'postponing'],
    ['She applied for the job.', 'apply', 'She _____ for the job.', 'applied'],
    ['We planned a trip.', 'plan', 'We _____ a trip.', 'planned'],
    ["I'm looking forward to it.", 'look forward to', "I'm _____ it.", 'looking forward to'],
    ['Reimbursement is quick.', 'reimburse', '_____ is quick.', 'Reimbursement'],
  ])('%s', (sentence, term, masked, answer) => {
    expect(makeCloze(sentence, term)).toEqual({ masked, answer, sentence });
  });

  it('không che nhầm từ khác / câu không có từ → null', () => {
    expect(makeCloze('The plant is green.', 'plan')).toBeNull();
    expect(makeCloze('He bought a car.', 'buy')).toBeNull();
    expect(makeCloze('anything', '  ')).toBeNull();
  });

  it('chấm câu trả lời gõ vào', () => {
    expect(isCorrectAnswer('  Postponed ', ['postponed', 'postpone'])).toBe(true);
    expect(isCorrectAnswer('postpone.', ['postponed', 'postpone'])).toBe(true);
    expect(isCorrectAnswer('looking  forward to', ['looking forward to'])).toBe(true);
    expect(isCorrectAnswer('delay', ['postponed', 'postpone'])).toBe(false);
    expect(isCorrectAnswer('', ['x'])).toBe(false);
  });
});
