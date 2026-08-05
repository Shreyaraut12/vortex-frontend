import { apiFetch } from './client'

export function listRepos() {
  return apiFetch('/repos/list')
}

export function createRepo({ name, description, visibility }) {
  return apiFetch('/repos/create', { method: 'POST', body: { name, description, visibility } })
}
