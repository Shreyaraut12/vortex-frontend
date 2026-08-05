import { apiFetch } from './client'

export function generateCommitMessage(files) {
  return apiFetch('/ai/generate-commit', { method: 'POST', body: { files } })
}
