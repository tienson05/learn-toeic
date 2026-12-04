/**
 * Gọi API JSON của server.
 * @returns {Promise<{ ok: boolean, status: number, data: any }>}
 */
export async function api(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    return { ok: false, status: 0, data: { error: 'Không kết nối được máy chủ' } };
  }
  let data = null;
  if (res.status !== 204) {
    try {
      data = await res.json();
    } catch {
      data = null;
    }
  }
  return { ok: res.ok, status: res.status, data };
}

/** Lấy người đang đăng nhập, hoặc null. */
export async function getCurrentUser() {
  const { ok, data } = await api('/api/auth/me');
  return ok ? data.user : null;
}
