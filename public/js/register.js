import { setupAuthForm } from './auth-form.js';

const USERNAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_.]{2,31}$/;

setupAuthForm(document.getElementById('register-form'), {
  endpoint: '/api/auth/register',
  buttonText: 'Tạo tài khoản',
  busyText: 'Đang tạo…',
  extraCheck(values) {
    const errors = {};
    if (!USERNAME_PATTERN.test(values.username.trim())) {
      errors.username =
        'Tên tài khoản 3–32 ký tự: chữ không dấu, số, dấu _ hoặc . và bắt đầu bằng chữ hoặc số';
    }
    if (values.password.length < 8) errors.password = 'Mật khẩu tối thiểu 8 ký tự';
    else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = 'Mật khẩu nhập lại không khớp';
    }
    return Object.keys(errors).length ? errors : null;
  },
});
