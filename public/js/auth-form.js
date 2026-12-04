import { api, getCurrentUser } from './api.js';

/**
 * Gắn xử lý cho form đăng nhập / đăng ký.
 * @param {HTMLFormElement} form
 * @param {{ endpoint: string, buttonText: string, busyText: string, extraCheck?: (values) => Record<string,string> | null }} opts
 */
export async function setupAuthForm(form, opts) {
  // Đã đăng nhập rồi → về trang chủ
  if (await getCurrentUser()) {
    location.replace('/');
    return;
  }

  const formError = form.querySelector('.form-error');
  const button = form.querySelector('button[type="submit"]');

  const clearErrors = () => {
    formError.textContent = '';
    form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
    form.querySelectorAll('input').forEach((el) => el.removeAttribute('aria-invalid'));
  };

  const showFieldErrors = (fields) => {
    for (const [name, message] of Object.entries(fields)) {
      const input = form.elements.namedItem(name);
      const slot = form.querySelector(`[data-error-for="${name}"]`);
      if (input && slot) {
        input.setAttribute('aria-invalid', 'true');
        slot.textContent = message;
      } else {
        formError.textContent = message;
      }
    }
    form.querySelector('[aria-invalid="true"]')?.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const values = Object.fromEntries(new FormData(form));
    const localErrors = opts.extraCheck?.(values);
    if (localErrors) return showFieldErrors(localErrors);

    button.disabled = true;
    button.textContent = opts.busyText;
    const { ok, data } = await api(opts.endpoint, {
      method: 'POST',
      body: { username: values.username, password: values.password },
    });
    button.disabled = false;
    button.textContent = opts.buttonText;

    if (ok) {
      location.replace('/');
      return;
    }
    if (data?.fields) showFieldErrors(data.fields);
    else formError.textContent = data?.error ?? 'Có lỗi xảy ra, vui lòng thử lại';
  });
}
