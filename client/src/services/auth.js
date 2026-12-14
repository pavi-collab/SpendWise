import { reactive } from 'vue'

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001').replace(/\/$/, '')

const savedToken = localStorage.getItem('spendwise_token') || ''
export const authState = reactive({ token: savedToken, user: null, initialized: false })
function saveSession(data) {
  authState.token = data.token; authState.user = data.user
  localStorage.setItem('spendwise_token', data.token)
}
export function clearSession() {
  authState.token = ''; authState.user = null
  localStorage.removeItem('spendwise_token')
}
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`)
  return data
}
export async function registerAccount(formData) {
  const data = await request('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) })
  saveSession(data); return data.user
}
export async function loginAccount(credentials) {
  const data = await request('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(credentials) })
  saveSession(data); return data.user
}
export async function restoreSession() {
  if (!authState.token) { authState.initialized = true; return null }
  try {
    const data = await authRequest('/api/auth/me')
    authState.user = data.user; return data.user
  } catch { clearSession(); return null }
  finally { authState.initialized = true }
}
export async function authRequest(path, options = {}) {
  const headers = { ...(options.headers || {}), Authorization: `Bearer ${authState.token}` }
  const data = await request(path, { ...options, headers })
  return data
}
export async function authFetch(url, options = {}) {
  const headers = { ...(options.headers || {}), Authorization: `Bearer ${authState.token}` }
  const response = await fetch(url, { ...options, headers })
  if (response.status === 401) { clearSession(); window.location.assign('/login') }
  return response
}
export async function updateProfile(payload) {
  const data = await authRequest('/api/auth/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  authState.user = data.user; return data.user
}
export async function updatePreferences(payload) {
  const data = await authRequest('/api/auth/preferences', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  authState.user = data.user; return data.user
}
