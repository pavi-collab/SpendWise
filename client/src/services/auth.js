import { reactive } from 'vue'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'https://spendwise-api-dvyi.onrender.com'
).replace(/\/$/, '')

const savedToken = localStorage.getItem('spendwise_token') || ''

export const authState = reactive({
  token: savedToken,
  user: null,
  initialized: false
})

function saveSession(data) {
  authState.token = data.token
  authState.user = data.user
  localStorage.setItem('spendwise_token', data.token)
}

export function clearSession() {
  authState.token = ''
  authState.user = null
  localStorage.removeItem('spendwise_token')
}

export async function registerAccount(formData) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Registration failed.')
  saveSession(data)
  return data.user
}

export async function loginAccount(credentials) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Login failed.')
  saveSession(data)
  return data.user
}


export async function updateAccountProfile(profileData) {
  const response = await authFetch(`${API_BASE_URL}/api/auth/profile`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profileData)
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Could not update your profile.')

  authState.user = data.user
  return data.user
}


export async function updateAccountPreferences(preferences) {
  const response = await authFetch(`${API_BASE_URL}/api/auth/preferences`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(preferences)
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Could not save your preferences.')

  authState.user = data.user
  return data.user
}

export async function restoreSession() {
  if (!authState.token) {
    authState.initialized = true
    return null
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${authState.token}` }
    })

    if (!response.ok) throw new Error('Session expired.')

    const data = await response.json()
    authState.user = data.user
    return data.user
  } catch (error) {
    clearSession()
    return null
  } finally {
    authState.initialized = true
  }
}

export async function authFetch(url, options = {}) {
  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${authState.token}`
  }

  const response = await fetch(url, { ...options, headers })

  if (response.status === 401) {
    clearSession()
    window.location.assign('/login')
    throw new Error('Your session expired. Please sign in again.')
  }

  return response
}
