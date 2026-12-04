import { api } from './api.js';
import { mountLayout } from './layout.js';
import { el } from './ui.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

if (user) {
  $('greeting-name').textContent = user.username;
  const { ok, data } = await api('/api/reviews/summary');
  if (ok) {
    const stat = (value, label) =>
      el('div', { class: 'stat' }, [el('div', { class: 'stat-value', text: String(value) }), el('div', { class: 'stat-label', text: label })]);
    $('today').replaceChildren(
      stat(data.due, 'Thẻ đến hạn ôn'),
      stat(data.new, 'Thẻ mới hôm nay'),
      stat(data.reviewedToday, 'Lượt ôn hôm nay'),
      stat(data.mature, 'Thẻ đã nhớ lâu (≥ 1 tháng)'),
      stat(data.leeches, 'Từ cứng đầu'),
    );
    const todo = data.due + data.new;
    $('today-action').replaceChildren(
      todo > 0
        ? el('a', { class: 'btn btn-auto', href: '/review', text: `🔁 Bắt đầu ôn (${todo} thẻ)` })
        : el('span', { class: 'badge badge-ok', text: '✓ Đã ôn xong hôm nay' }),
      el('a', { class: 'btn btn-ghost btn-sm', href: '/vocabulary', text: '＋ Thêm từ mới' }),
    );

    const max = Math.max(1, ...data.upcoming.map((d) => d.count));
    $('upcoming').replaceChildren(
      ...data.upcoming.map((d) => {
        const [y, m, day] = d.date.split('-').map(Number);
        const wd = WEEKDAY[new Date(Date.UTC(y, m - 1, day)).getUTCDay()];
        return el('div', { class: 'upcoming-day', title: `${day}/${m}: ${d.count} thẻ` }, [
          el('span', { text: String(d.count) }),
          el('div', { class: 'upcoming-bar', style: `height:${Math.round((d.count / max) * 60)}px` }),
          el('span', { text: `${wd} ${day}/${m}` }),
        ]);
      }),
    );
    $('streak').textContent = data.studyDays ? `Bạn đã ôn tổng cộng ${data.studyDays} ngày.` : 'Chưa có ngày ôn nào – bắt đầu từ hôm nay nhé!';
  }
}
