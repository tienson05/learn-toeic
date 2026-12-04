import { api, getCurrentUser } from './api.js';

const user = await getCurrentUser();
if (!user) {
  location.replace('/login');
} else {
  document.getElementById('username').textContent = user.username;
  document.getElementById('greeting-name').textContent = user.username;
  document.getElementById('app').hidden = false;

  document.getElementById('logout').addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' });
    location.replace('/login');
  });
}
