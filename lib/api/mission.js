import { apiFetch } from './client'

export function completeMission(missionId) {
  return apiFetch('/missions/complete', { method: 'POST', body: { missionId } })
}
