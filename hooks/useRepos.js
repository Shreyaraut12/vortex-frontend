'use client'
import { useCallback, useEffect, useState } from 'react'
import * as repoApi from '@/lib/api/repo'
import { useAuth } from './useAuth'

export function useRepos({ auto = true } = {}) {
  const { token } = useAuth()
  const [repos, setRepos] = useState([])

  const fetchRepos = useCallback(async () => {
    const result = await repoApi.listRepos()
    if (result.ok) {
      setRepos(result.data.repos)
    }
  }, [])

  const createRepo = useCallback(
    async ({ name, description, visibility }) => {
      const result = await repoApi.createRepo({ name, description, visibility })
      if (result.ok) {
        await fetchRepos()
      }
      return result
    },
    [fetchRepos]
  )

  useEffect(() => {
    if (auto && token) fetchRepos()
  }, [auto, token, fetchRepos])

  return { repos, fetchRepos, createRepo }
}
