import { apiFetch } from './client'

export function listBranches(repoId) {
  return apiFetch(`/branches/${repoId}`)
}

export function createBranch(body) {
  return apiFetch('/branches/create', { method: 'POST', body })
}
