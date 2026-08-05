import { apiFetch } from './client'

export function listCommits(repoId) {
  return apiFetch(`/commits/${repoId}`)
}

export function createCommit({ message, repoId, files }) {
  return apiFetch('/commits/create', { method: 'POST', body: { message, repoId, files } })
}
