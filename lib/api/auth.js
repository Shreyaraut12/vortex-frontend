import { apiFetch } from './client'

export function login(email, password) {
  return apiFetch('/auth/login', { method: 'POST', body: { email, password } })
}

export function signup(username, email, password) {
  return apiFetch('/auth/signup', { method: 'POST', body: { username, email, password } })
}

export function getStats() {
  return apiFetch('/auth/stats')
}
