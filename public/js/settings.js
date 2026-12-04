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

  const { data } = await api('/api/pronunciation/token');
  setStatus(Boolean(data?.hasToken));
}
