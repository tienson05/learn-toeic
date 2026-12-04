/*
 * Mã nguồn bookmarklet "Gửi sang Learn TOEIC" – chạy trên trang từ của dictionary.cambridge.org
 * mà người dùng đang xem trong trình duyệt của mình. Trang Cài đặt thay __APP__ và __TOKEN__ rồi
 * biến thành link javascript: để kéo lên thanh dấu trang. Không tự chạy ở đâu khác.
 */
(async () => {
  const APP = '__APP__';
  const TOKEN = '__TOKEN__';
  const say = (msg, ok) => {
    let box = document.getElementById('learn-toeic-note');
    if (!box) {
      box = document.createElement('div');
      box.id = 'learn-toeic-note';
      document.body.appendChild(box);
    }
    box.style.cssText =
      'position:fixed;z-index:2147483647;right:16px;bottom:16px;max-width:380px;padding:12px 16px;' +
      'border-radius:10px;font:14px/1.45 system-ui,sans-serif;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.25);' +
      'background:' + (ok === false ? '#b42318' : '#1f4e79');
    box.textContent = msg;
    clearTimeout(box.dataset.t);
    box.dataset.t = setTimeout(() => box.remove(), 7000);
  };

  if (location.hostname !== 'dictionary.cambridge.org' || !/\/dictionary\/english\//.test(location.pathname)) {
    alert('Learn TOEIC: hãy mở một trang từ trên dictionary.cambridge.org (từ điển English) rồi bấm lại.');
    return;
  }

  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  const mp3 = (el) => {
    const source = el && el.querySelector('source[type="audio/mpeg"]');
    return (source && source.getAttribute('src')) || undefined;
  };

  // Mỗi .pos-header là một mục từ (vd record: noun / verb) kèm phát âm UK, US
  const entries = [];
  const seen = new Set();
  let headword = '';
  for (const header of document.querySelectorAll('.pos-header')) {
    const uk = header.querySelector('.uk.dpron-i');
    const us = header.querySelector('.us.dpron-i');
    const entry = {
      pos: text(header.querySelector('.pos')),
      ukIpa: text(uk && uk.querySelector('.ipa')) || undefined,
      usIpa: text(us && us.querySelector('.ipa')) || undefined,
      ukSrc: mp3(uk),
      usSrc: mp3(us),
    };
    if (!entry.ukSrc && !entry.usSrc && !entry.ukIpa && !entry.usIpa) continue;
    const key = [entry.pos, entry.ukSrc, entry.usSrc].join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    headword = headword || text(header.querySelector('.hw')) || text(header.querySelector('.headword'));
    entries.push(entry);
    if (entries.length >= 4) break;
  }
  if (!entries.length) {
    say('Learn TOEIC: trang này không có phần phát âm.', false);
    return;
  }
  headword = headword || decodeURIComponent(location.pathname.split('/').filter(Boolean).pop()).replace(/-/g, ' ');
  say('Learn TOEIC: đang gửi phát âm "' + headword + '"…');

  const toBase64 = async (path) => {
    const res = await fetch(new URL(path, location.origin));
    if (!res.ok) throw new Error('tải mp3 lỗi HTTP ' + res.status);
    const bytes = new Uint8Array(await res.arrayBuffer());
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };

  try {
    for (const entry of entries) {
      if (entry.ukSrc) entry.ukAudio = await toBase64(entry.ukSrc);
      if (entry.usSrc) entry.usAudio = await toBase64(entry.usSrc);
    }
    const target = /learn-toeic-word=(\d+)/.exec(location.hash);
    let res;
    try {
      res = await fetch(APP + '/api/pronunciation/cambridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Import-Token': TOKEN },
        body: JSON.stringify({ headword, pageUrl: location.href, wordId: target ? Number(target[1]) : undefined, entries }),
      });
    } catch {
      throw new Error('không kết nối được ' + APP + ' – app Learn TOEIC có đang chạy không?');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'HTTP ' + res.status);
    say(
      '✓ Learn TOEIC: ' +
        data.results
          .map((r) => (r.created ? 'thêm từ mới "' : 'cập nhật "') + r.term + '" – ' + (r.accents.length ? r.accents.join(' + ').toUpperCase() : 'chỉ phiên âm'))
          .join('; '),
    );
  } catch (err) {
    say('Learn TOEIC: ' + (err && err.message ? err.message : err), false);
  }
})();
