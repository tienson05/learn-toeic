/** Dùng chung cho trang Lộ trình và trang chủ. */

/** Cột "Hoàn thành" của Excel */
export const DAY_STATUS = {
  done: { label: '✔ Xong', cls: 'badge-ok' },
  partial: { label: '◐ Một phần', cls: 'badge-warn' },
  moved: { label: '↷ Dời', cls: 'badge-own' },
  skipped: { label: '✘ Bỏ', cls: 'badge-danger' },
};

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

/** "2026-12-06" → "T7" */
export function weekday(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEKDAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** "2026-12-06" → "06/12" (hoặc "06/12/2026" khi full) */
export const formatDate = (iso, full = false) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return full ? `${d}/${m}/${y}` : `${d}/${m}`;
};

/** 0.756 → "76%"; thiếu số → "" */
export const pct = (correct, total) => (total > 0 && correct != null ? `${Math.round((correct / total) * 100)}%` : '');

/** 135 phút → "2 giờ 15" */
export function formatMinutes(min) {
  if (!min) return '0 giờ';
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} giờ${m ? ` ${m}` : ''}` : `${m} phút`;
}

/** "(cùng đề)" ở cột Reading nghĩa là buổi làm đề full – gộp hiển thị. */
export const sameTest = (task) => !task || /^\(cùng đề\)$/i.test(task.trim());
