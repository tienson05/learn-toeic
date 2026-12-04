/**
 * Tiện ích giao diện dùng chung (không framework).
 */

/**
 * Tạo phần tử DOM.
 *   el('button', { class: 'btn', text: 'Lưu', onclick: fn }, [con...])
 * - text: textContent · class: className · dataset: {..}
 * - onXxx (hàm): addEventListener('xxx')
 * - value / checked / selected: gán thuộc tính DOM
 * - null / undefined / false: bỏ qua
 */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key === 'text') node.textContent = value;
    else if (key === 'class') node.className = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'value' || key === 'checked' || key === 'selected') node[key] = value;
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of [].concat(children)) if (child != null && child !== false) node.append(child);
  return node;
}

let toastBox;
/** Thông báo nhỏ góc dưới. type: 'ok' | 'error' | 'info' */
export function toast(message, type = 'ok', ms = 2800) {
  if (!toastBox) {
    toastBox = el('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(toastBox);
  }
  const item = el('div', { class: `toast toast-${type}`, text: message });
  toastBox.append(item);
  setTimeout(() => item.remove(), ms);
}

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/** Đọc bằng giọng trình duyệt. accent: 'en-US' | 'en-GB' */
export function speak(text, accent = 'en-US') {
  if (!text || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = accent;
  const voice = synth.getVoices().find((v) => v.lang === accent) ?? synth.getVoices().find((v) => v.lang.startsWith('en'));
  if (voice) utter.voice = voice;
  utter.rate = 0.95;
  synth.speak(utter);
}

/** Nút loa nhỏ. */
export function speakButton(getText, accent = 'en-US', label = '🔊') {
  return el('button', {
    type: 'button',
    class: 'icon-btn',
    title: accent === 'en-GB' ? 'Đọc giọng Anh (UK)' : 'Đọc giọng Mỹ (US)',
    'aria-label': 'Phát âm',
    text: label,
    onclick: (e) => {
      e.stopPropagation();
      speak(typeof getText === 'function' ? getText() : getText, accent);
    },
  });
}

/** Chép vào clipboard. @returns {Promise<boolean>} */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = el('textarea', { value: text, style: 'position:fixed;opacity:0' });
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

/** Đang gõ trong ô nhập? (để bỏ qua phím tắt) */
export const isTyping = (target) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

// ---------- Phát âm thật (file mp3 đã lưu) ----------
let currentAudio;

/**
 * Phát âm một từ: ưu tiên bản ghi đã lưu (Cambridge / Wiktionary), không có thì giọng trình duyệt.
 * accent: 'en-GB' | 'en-US' | 'auto' (auto: US, không có thì UK)
 */
export function pronounce(word, accent = 'auto') {
  const path =
    accent === 'en-GB' ? word.audioUkPath : accent === 'en-US' ? word.audioUsPath : word.audioUsPath || word.audioUkPath;
  const fallback = () => speak(word.term, accent === 'auto' ? 'en-US' : accent);
  if (!path) return fallback();
  currentAudio?.pause();
  currentAudio = new Audio(`/api/audio/${path}`);
  currentAudio.play().catch(fallback);
}

const SOURCE_LABEL = { cambridge: 'Cambridge', wiktionary: 'Wiktionary' };

/** Nút phát âm cho một từ. getWord() trả về { term, audioUkPath, audioUsPath, audioSource }. */
export function pronounceButton(getWord, accent = 'auto', label = '🔊') {
  const button = el('button', {
    type: 'button',
    class: 'icon-btn',
    'aria-label': 'Phát âm',
    text: label,
    onclick: (e) => {
      e.stopPropagation();
      const word = getWord();
      if (word?.term) pronounce(word, accent);
    },
  });
  const refreshTitle = () => {
    const w = getWord() ?? {};
    const path = accent === 'en-GB' ? w.audioUkPath : accent === 'en-US' ? w.audioUsPath : w.audioUsPath || w.audioUkPath;
    const voice = accent === 'en-GB' ? 'UK' : accent === 'en-US' ? 'US' : '';
    button.title = path ? `Bản ghi ${voice} – ${SOURCE_LABEL[w.audioSource] ?? 'người thật'}`.replace('  ', ' ') : `Giọng trình duyệt ${voice}`.trim();
    button.classList.toggle('has-audio', Boolean(path));
  };
  button.addEventListener('mouseenter', refreshTitle);
  refreshTitle();
  return button;
}
