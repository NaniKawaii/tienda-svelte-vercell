const base = import.meta.env.PUBLIC_API_BASE || 'http://localhost:3001';

function getToken() {
  if (typeof localStorage === 'undefined') return '';
  return localStorage.getItem('token') || '';
}

export function setToken(token) {
  if (typeof localStorage === 'undefined') return;
  if (!token) localStorage.removeItem('token');
  else localStorage.setItem('token', token);
}

export function getVendor() {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem('vendor');
  return raw ? JSON.parse(raw) : null;
}

export function setVendor(vendor) {
  if (typeof localStorage === 'undefined') return;
  if (!vendor) localStorage.removeItem('vendor');
  else localStorage.setItem('vendor', JSON.stringify(vendor));
}

export async function apiGet(path, auth = false) {
  const headers = {};
  if (auth) {
    const t = getToken();
    if (t) headers.Authorization = `Bearer ${t}`;
  }
  const r = await fetch(`${base}${path}`, { headers });
  if (!r.ok) throw new Error(await safeErr(r));
  return r.json();
}

export async function apiPost(path, body, auth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const t = getToken();
    if (t) headers.Authorization = `Bearer ${t}`;
  }
  const r = await fetch(`${base}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error(await safeErr(r));
  return r.json();
}

async function safeErr(r) {
  try {
    const j = await r.json();
    return j?.error || JSON.stringify(j);
  } catch {
    return await r.text();
  }
}
