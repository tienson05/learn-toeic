/**
 * Luyện tập kiểu TOEIC trong 1 chủ điểm: bấm A–D → biết đúng / sai + giải thích ngay.
 * Làm xong → tự cộng kết quả vào chủ điểm (số câu đã luyện / đúng). Câu sai → ghi vào Sổ lỗi sai 1 chạm.
 * Trạng thái giữ trong `state` (theo id chủ điểm) để không mất khi danh sách vẽ lại.
 */
import { api } from '../api.js';
import { el, toast } from '../ui.js';

const LETTERS = ['A', 'B', 'C', 'D'];

/** state: { questions, answers: { [qid]: 'A' }, saved, logged: Set<qid> } */
export async function startQuiz(topicId) {
  const res = await api(`/api/grammar-topics/${topicId}/questions`);
  if (!res.ok) {
    toast(res.data?.error ?? 'Không tải được câu luyện', 'error');
    return null;
  }
  return { questions: res.data.questions, answers: {}, saved: false, logged: new Set() };
}

/**
 * @param topic chủ điểm (id, title, category)
 * @param state trạng thái quiz
 * @param onChange gọi khi cần vẽ lại (sau khi chọn đáp án)
 * @param onFinish gọi 1 lần khi làm hết (đã lưu kết quả)
 */
export function renderQuiz(topic, state, { onChange, onFinish, onClose }) {
  const total = state.questions.length;
  const done = Object.keys(state.answers).length;
  const correct = state.questions.filter((q) => state.answers[q.id] === q.answer).length;

  const items = state.questions.map((q, i) => {
    const chosen = state.answers[q.id];
    const answered = chosen != null;
    const options = q.options.map((text, k) => {
      const letter = LETTERS[k];
      const cls = !answered ? '' : letter === q.answer ? ' correct' : letter === chosen ? ' wrong' : ' dim';
      return el('button', {
        type: 'button',
        class: `quiz-option${cls}`,
        disabled: answered,
        onclick: () => choose(q, letter),
      }, [el('span', { class: 'quiz-letter', text: `(${letter})` }), ` ${text}`]);
    });

    const feedback = answered
      ? el('div', { class: `quiz-feedback ${chosen === q.answer ? 'ok' : 'bad'}` }, [
          el('b', { text: chosen === q.answer ? '✔ Đúng. ' : `✘ Sai – đáp án ${q.answer}. ` }),
          q.explanation,
          chosen !== q.answer &&
            el('div', { class: 'quiz-log' }, [
              state.logged.has(q.id)
                ? el('span', { class: 'small muted', text: '✔ Đã ghi vào Sổ lỗi sai (sẽ làm lại trong Ôn tập)' })
                : el('button', { type: 'button', class: 'link-btn', text: '＋ Ghi câu này vào Sổ lỗi sai', onclick: () => logMistake(q, chosen) }),
            ]),
        ])
      : null;

    return el('li', { class: 'quiz-item' }, [
      // Nhiều câu chung 1 đoạn (như đề thật) → chỉ hiện đoạn văn ở câu đầu nhóm
      q.passage && q.passage !== state.questions[i - 1]?.passage && el('div', { class: 'quiz-passage pre', text: q.passage }),
      el('div', { class: 'quiz-q' }, [el('span', { class: 'muted small', text: `Câu ${i + 1} · Part ${q.part} ` }), el('div', { class: 'pre', text: q.question })]),
      el('div', { class: 'quiz-options' }, options),
      feedback,
    ]);
  });

  async function choose(q, letter) {
    state.answers[q.id] = letter;
    const finished = Object.keys(state.answers).length === total;
    if (finished && !state.saved) {
      state.saved = true;
      const right = state.questions.filter((x) => state.answers[x.id] === x.answer).length;
      const res = await api(`/api/grammar-topics/${topic.id}/practice`, { method: 'POST', body: { questions: total, correct: right } });
      if (res.ok) toast(`Xong! Đúng ${right}/${total} – đã cộng vào chủ điểm`);
      else toast(res.data?.error ?? 'Không lưu được kết quả', 'error');
      onFinish?.();
    } else {
      onChange();
    }
  }

  async function logMistake(q, chosen) {
    const content = [q.passage, q.question, ...q.options.map((o, k) => `(${LETTERS[k]}) ${o}`)].filter(Boolean).join('\n');
    const body = {
      toeicPart: q.part,
      errorType: topic.category === 'reading' ? 'Không tìm được thông tin' : 'Ngữ pháp',
      topic: topic.title,
      source: 'Luyện tập trong app',
      content,
      chosenAnswer: chosen,
      correctAnswer: q.answer,
      lesson: q.explanation,
      review: true,
    };
    const res = await api('/api/mistakes', { method: 'POST', body });
    if (!res.ok) return toast(res.data?.error ?? 'Không ghi được', 'error');
    state.logged.add(q.id);
    toast('Đã ghi vào Sổ lỗi sai – hãy bổ sung "Vì sao sai"');
    onChange();
  }

  const finished = done === total;
  return el('div', { class: 'quiz' }, [
    el('div', { class: 'quiz-head' }, [
      el('b', { text: `✍️ Luyện tập ${total} câu` }),
      el('span', { class: 'small muted', text: finished ? `Kết quả: đúng ${correct}/${total} (${Math.round((correct / total) * 100)}%)` : `Đã làm ${done}/${total} · đúng ${correct}` }),
      el('span', { class: 'push-right row' }, [
        finished && el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: '↻ Làm lại', onclick: () => {
          state.answers = {};
          state.saved = false;
          onChange();
        } }),
        el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Đóng', onclick: onClose }),
      ].filter(Boolean)),
    ]),
    el('ol', { class: 'quiz-list' }, items),
  ]);
}
