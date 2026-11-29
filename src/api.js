// Small fetch wrapper. In dev, Vite proxies /api to the Express server (VITE_API_URL stays empty).
// In production set VITE_API_URL to your backend link, e.g. https://your-backend.vercel.app
const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
// photos / logo live in the backend: "/api/files/..." -> "https://backend/api/files/..."
export const assetUrl = (u) => (u && /^\/(api|uploads)\//.test(u) ? `${API}${u}` : u || '');
const TOKEN_KEY = 'mj-admin-token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

async function request(method, url, body, isForm = false) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${API}/api${url}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined
  });
  let data = {};
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok || data.success === false) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  get: (u) => request('GET', u),
  post: (u, b) => request('POST', u, b),
  put: (u, b) => request('PUT', u, b),
  del: (u) => request('DELETE', u),
  upload: (file) => {
    const fd = new FormData();
    fd.append('image', file);
    return request('POST', '/upload', fd, true);
  }
};
