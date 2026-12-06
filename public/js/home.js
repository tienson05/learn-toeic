import { api } from './api.js';
import { mountLayout } from './layout.js';
import { el } from './ui.js';
import { DAY_STATUS, formatDate, sameTest, weekday } from './plan/shared.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

if (user) {
  $('greeting-name').textContent = user.username;
  renderPlan();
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

/** Lộ trình hôm nay: buổi mấy, học gì, đã đánh dấu chưa, còn bao nhiêu ngày đến kỳ thi. */
async function renderPlan() {
  const [{ ok, data }, scores] = await Promise.all([api('/api/plans/today'), api('/api/exams')]);
  if (!ok) return;
  const latest = scores.ok ? scores.data.summary.latest : null;
  const best = scores.ok ? scores.data.summary.best : null;
  const box = $('home-plan');
  const exam = data.exam?.examDate
    ? el('p', { class: 'muted small', text: `📅 Còn ${data.exam.daysToExam} ngày đến kỳ thi (${formatDate(data.exam.examDate, true)})${data.exam.targetScore ? ` · mục tiêu ${data.exam.targetScore}` : ''}` })
    : null;
  const kids = [];
  if (data.state === 'none') {
    kids.push(
      el('h2', { text: '🗓️ Lộ trình' }),
      el('p', { class: 'muted', text: 'Chưa có lộ trình. Bắt đầu lộ trình mẫu 45 ngày để mỗi ngày biết học gì.' }),
      el('a', { class: 'btn btn-auto btn-sm', href: '/plan', text: 'Bắt đầu lộ trình →' }),
    );
  } else if (data.state === 'upcoming') {
    kids.push(
      el('h2', { text: `🗓️ ${data.plan.title}` }),
      el('p', { class: 'muted', text: `Bắt đầu ${weekday(data.plan.startDate)} ${formatDate(data.plan.startDate, true)} – còn ${1 - data.plan.todayIndex} ngày.` }),
    );
  } else if (data.state === 'finished') {
    kids.push(
      el('h2', { text: `🎉 Đã đi hết "${data.plan.title}"` }),
      el('p', { class: 'muted', text: `Xong ${data.plan.done}/${data.plan.totalDays} buổi.` }),
    );
  } else {
    const d = data.day;
    const full = sameTest(d.readingTask);
    const s = d.status && DAY_STATUS[d.status];
    kids.push(
      el('div', { class: 'panel-head' }, [
        el('h2', { text: `🗓️ Hôm nay: buổi ${d.dayIndex}/${data.plan.totalDays} · ${weekday(d.date)} ${formatDate(d.date)}` }),
        s ? el('span', { class: `badge ${s.cls}`, text: s.label }) : el('span', { class: 'badge', text: 'Chưa đánh dấu' }),
      ]),
      d.stage ? el('p', { class: 'muted small', text: d.stage }) : null,
      el('div', { class: 'day-tasks' }, [
        el('div', { class: 'task' }, [el('span', { class: 'task-label', text: full ? '📝 Cả buổi' : '🎧 Listening' }), el('span', { text: d.listeningTask || '—' })]),
        !full && el('div', { class: 'task' }, [el('span', { class: 'task-label', text: '📖 Reading' }), el('span', { text: d.readingTask || '—' })]),
      ]),
    );
  }
  if (exam) kids.push(exam);
  if (latest) {
    const delta = latest.delta == null ? '' : ' (' + (latest.delta > 0 ? '+' : '') + latest.delta + ')';
    kids.push(el('p', { class: 'muted small' }, [
      `🏁 Đề gần nhất: ${latest.name} – ${latest.total}${delta}${best && best.id !== latest.id ? ` · cao nhất ${best.total}` : ''} · `,
      el('a', { href: '/exams', text: 'Bảng điểm' }),
    ]));
  }
  if (data.unmarked?.length) {
    kids.push(el('p', { class: 'small warn-text', text: `⚠ ${data.unmarked.length} buổi đã qua chưa đánh dấu (buổi ${data.unmarked.slice(0, 5).join(', ')}${data.unmarked.length > 5 ? '…' : ''}).` }));
  }
  if (data.state === 'running' || data.state === 'upcoming') {
    kids.push(el('div', { class: 'row' }, [
      el('a', { class: 'btn btn-auto btn-sm', href: `/plan?id=${data.plan.id}#today`, text: data.day?.status ? 'Xem lộ trình' : '✍️ Ghi nhật ký buổi học' }),
      data.state === 'running' && sameTest(data.day.readingTask) && el('a', { class: 'btn btn-ghost btn-sm', href: '/exams?new=1', text: '📈 Ghi điểm đề' }),
    ]));
  }
  box.replaceChildren(...kids.filter(Boolean));
  box.hidden = false;
}
