import { api } from './api.js';
import { mountLayout } from './layout.js';
import { copyText, toast } from './ui.js';

const $ = (id) => document.getElementById(id);
const user = await mountLayout();

if (user) {
  const setStatus = (hasToken) => {
    $('token-status').textContent = hasToken ? '✓ Đã có nút đang hoạt động' : 'Chưa tạo nút';
    $('btn-token').textContent = hasToken ? 'Tạo lại nút (nút cũ ngừng hoạt động)' : 'Tạo nút';
    $('btn-revoke').hidden = !hasToken;
  };

  async function showBookmarklet(token) {
    const res = await fetch('/js/pronunciation/bookmarklet.src.js');
    const source = (await res.text())
      .replace(/^\/\*[\s\S]*?\*\/\s*/, '') // bỏ chú thích đầu file
      .split('__APP__').join(location.origin)
      .split('__TOKEN__').join(token);
    const href = `javascript:${encodeURIComponent(source)}`;
    $('bookmarklet-link').href = href;
    $('bookmarklet-code').value = href;
    $('bookmarklet').hidden = false;
  }

  // Bấm ngay trên trang này không có tác dụng (và bị CSP chặn) – chỉ dùng để kéo
  $('bookmarklet-link').addEventListener('click', (e) => {
    e.preventDefault();
    toast('Kéo nút này lên thanh dấu trang, rồi bấm nó khi đang xem trang Cambridge', 'info', 4000);
  });

  $('btn-token').addEventListener('click', async () => {
    const { ok, data } = await api('/api/pronunciation/token', { method: 'POST' });
    if (!ok) return toast(data?.error ?? 'Không tạo được', 'error');
    await showBookmarklet(data.token);
    setStatus(true);
    toast('Đã tạo nút mới – kéo lên thanh dấu trang');
  });

  $('btn-revoke').addEventListener('click', async () => {
    if (!confirm('Thu hồi? Nút trên thanh dấu trang sẽ ngừng hoạt động.')) return;
    const { ok } = await api('/api/pronunciation/token', { method: 'DELETE' });
    if (!ok) return toast('Không thu hồi được', 'error');
    $('bookmarklet').hidden = true;
    setStatus(false);
    toast('Đã thu hồi');
  });

  $('btn-copy-code').addEventListener('click', async () => {
    toast((await copyText($('bookmarklet-code').value)) ? 'Đã copy' : 'Không copy được', 'ok');
  });

  // ---------- Ôn tập ngắt quãng ----------
  const form = $('srs-form');
  const f = (name) => form.elements.namedItem(name);
  const fill = (s) => {
    f('srsIntervals').value = s.srsIntervals.join(', ');
    for (const k of ['newCardsPerDay', 'maxReviewsPerDay', 'leechThreshold', 'preferredAccent', 'timezone']) f(k).value = s[k];
    f('autoPlayAudio').checked = s.autoPlayAudio;
    for (const box of form.querySelectorAll('input[name="kind"]')) box.checked = s.enabledCardKinds.includes(box.value);
  };
  for (const b of form.querySelectorAll('[data-preset]')) {
    b.addEventListener('click', () => (f('srsIntervals').value = b.dataset.preset.split(',').join(', ')));
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const intervals = f('srsIntervals').value.split(/[,;s]+/).filter(Boolean).map(Number);
    if (intervals.some((n) => !Number.isInteger(n))) return toast('Khoảng lặp chỉ gồm số nguyên, cách nhau bằng dấu phẩy', 'error');
    const res = await api('/api/settings', {
      method: 'PATCH',
      body: {
        srsIntervals: intervals,
        newCardsPerDay: Number(f('newCardsPerDay').value),
        maxReviewsPerDay: Number(f('maxReviewsPerDay').value),
        leechThreshold: Number(f('leechThreshold').value),
        enabledCardKinds: [...form.querySelectorAll('input[name="kind"]:checked')].map((b) => b.value),
        preferredAccent: f('preferredAccent').value,
        timezone: f('timezone').value.trim(),
        autoPlayAudio: f('autoPlayAudio').checked,
      },
    });
    if (!res.ok) return toast(res.data?.error ?? 'Không lưu được', 'error');
    fill(res.data.settings);
    toast('Đã lưu cài đặt ôn tập');
  });
  const settingsRes = await api('/api/settings');
  if (settingsRes.ok) fill(settingsRes.data.settings);

  const { data } = await api('/api/pronunciation/token');
  setStatus(Boolean(data?.hasToken));
}
