/**
 * Hiển thị bài học (cú pháp rút gọn, KHÔNG dùng innerHTML):
 *   ## Tiêu đề        → h4
 *   - gạch đầu dòng   → ul > li
 *   | a | b |         → bảng (dòng đầu là tiêu đề, bỏ dòng |---|)
 *   > mẹo / bẫy       → khung nhấn
 *   ✔ … / ✘ …         → ví dụ đúng / sai
 *   **đậm**           → b
 */
import { el } from '../ui.js';

/** "a **b** c" → ['a ', <b>b</b>, ' c'] */
function inline(text) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => (i % 2 ? el('b', { text: p }) : p)).filter((p) => p !== '');
}

const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function renderLesson(text) {
  const root = el('div', { class: 'lesson' });
  const lines = String(text ?? '').split(/\r?\n/);
  let list = null;
  let table = null;
  const close = () => {
    list = null;
    table = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      close();
      continue;
    }
    if (line.startsWith('## ')) {
      close();
      root.append(el('h4', { text: line.slice(3) }));
    } else if (/^\s*- /.test(line)) {
      table = null;
      if (!list) root.append((list = el('ul')));
      list.append(el('li', {}, inline(line.replace(/^\s*- /, ''))));
    } else if (line.trim().startsWith('|')) {
      list = null;
      const row = cells(line);
      if (row.every((c) => /^:?-{2,}:?$/.test(c))) continue; // |---|---|
      if (!table) {
        const head = el('tr', {}, row.map((c) => el('th', {}, inline(c))));
        table = el('tbody');
        root.append(el('div', { class: 'table-wrap' }, [el('table', { class: 'table lesson-table' }, [el('thead', {}, [head]), table])]));
      } else {
        table.append(el('tr', {}, row.map((c) => el('td', {}, inline(c)))));
      }
    } else if (line.startsWith('> ')) {
      close();
      root.append(el('p', { class: 'lesson-tip' }, inline(line.slice(2))));
    } else if (/^[✔✘]/.test(line)) {
      close();
      root.append(el('p', { class: `lesson-ex ${line.startsWith('✔') ? 'ok' : 'bad'}` }, inline(line)));
    } else {
      close();
      root.append(el('p', {}, inline(line)));
    }
  }
  return root;
}
