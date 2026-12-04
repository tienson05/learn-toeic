import { setupAuthForm } from './auth-form.js';

setupAuthForm(document.getElementById('login-form'), {
  endpoint: '/api/auth/login',
  buttonText: 'Đăng nhập',
  busyText: 'Đang đăng nhập…',
});
