import { api, getCurrentUser } from './api.js';

/** Menu điều hướng – thêm trang mới thì thêm vào đây. */
export const NAV = [
  {
    group: 'Học hôm nay',
    items: [
      { href: '/', label: 'Trang chủ', icon: '🏠' },
      { href: '/review', label: 'Ôn tập', icon: '🔁' },
    ],
  },
  {
    group: 'Ghi chép',
    items: [
      { href: '/vocabulary', label: 'Từ vựng', icon: '📚' },
      { href: '/mistakes', label: 'Sổ lỗi sai', icon: '📝' },
      { href: '/listening', label: 'Listening', icon: '🎧' },
      { href: '/traps', label: 'Bẫy', icon: '⚠️' },
      { href: '/grammar', label: 'Ngữ pháp & Reading', icon: '📖' },
    ],
  },
  {
    group: 'Tiến độ',
    items: [
      { href: '/plan', label: 'Lộ trình', icon: '🗓️' },
      { href: '/exams', label: 'Điểm thi', icon: '📈' },
    ],
  },
];

const SETTINGS = { href: '/settings', label: 'Cài đặt', icon: '⚙️' };

const normalize = (path) => (path === '/index' || path === '/index.html' ? '/' : path.replace(/\.html$/, ''));

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'text') node.textContent = value;
    else if (key === 'class') node.className = value;
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) if (child) node.append(child);
  return node;
}

function navLink(item, current) {
  const active = normalize(item.href) === current;
  return el('a', { href: item.href, class: 'nav-link' + (active ? ' active' : ''), ...(active ? { 'aria-current': 'page' } : {}) }, [
    el('span', { class: 'nav-icon', 'aria-hidden': 'true', text: item.icon }),
    el('span', { text: item.label }),
  ]);
}

/**
 * Dựng khung trang (menu bên trái + thanh trên cùng) cho các trang cần đăng nhập.
 * Nội dung trang đặt trong <div id="page"> của file HTML.
 * @returns {Promise<{id:number, username:string} | null>} người đang đăng nhập (null nếu đã chuyển sang /login)
 */
export async function mountLayout() {
  const user = await getCurrentUser();
  if (!user) {
    location.replace('/login');
    return null;
  }

  const current = normalize(location.pathname);
  const pageTitle = document.body.dataset.title ?? '';
  const page = document.getElementById('page');

  // ----- Menu bên trái -----
  const nav = el('nav', { class: 'nav', 'aria-label': 'Menu chính' });
  for (const section of NAV) {
    nav.append(el('div', { class: 'nav-group', text: section.group }));
    for (const item of section.items) nav.append(navLink(item, current));
  }

  const logout = el('button', { type: 'button', class: 'nav-link nav-logout' }, [
    el('span', { class: 'nav-icon', 'aria-hidden': 'true', text: '↩' }),
    el('span', { text: 'Đăng xuất' }),
  ]);
  logout.addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' });
    location.replace('/login');
  });

  const sidebar = el('aside', { class: 'sidebar', id: 'sidebar' }, [
    el('a', { href: '/', class: 'sidebar-brand', text: 'Learn TOEIC' }),
    nav,
    el('div', { class: 'sidebar-footer' }, [
      navLink(SETTINGS, current),
      el('div', { class: 'sidebar-user' }, [
        el('span', { class: 'avatar', 'aria-hidden': 'true', text: user.username.slice(0, 1).toUpperCase() }),
        el('span', { class: 'sidebar-username', text: user.username }),
      ]),
      logout,
    ]),
  ]);

  // ----- Thanh trên cùng -----
  const menuButton = el('button', { type: 'button', class: 'menu-toggle', 'aria-label': 'Mở menu', 'aria-controls': 'sidebar', 'aria-expanded': 'false', text: '☰' });
  const backdrop = el('div', { class: 'backdrop' });
  const setOpen = (open) => {
    document.body.classList.toggle('nav-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));

  const topbar = el('header', { class: 'topbar' }, [
    menuButton,
    el('h1', { class: 'page-title', text: pageTitle }),
    el('span', { class: 'topbar-user' }, ['Xin chào, ', el('strong', { text: user.username })]),
  ]);

  const main = el('main', { class: 'content' });
  if (page) {
    main.append(page);
    page.hidden = false;
  }

  document.body.append(el('div', { class: 'shell' }, [sidebar, backdrop, el('div', { class: 'main' }, [topbar, main])]));
  document.body.classList.add('ready');
  return user;
}
