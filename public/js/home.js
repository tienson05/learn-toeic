import { mountLayout } from './layout.js';

const user = await mountLayout();
if (user) {
  document.getElementById('greeting-name').textContent = user.username;
}
