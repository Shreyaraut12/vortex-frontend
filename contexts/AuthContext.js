'use client'
import { createContext, useCallback, useEffect, useState } from 'react'
import * as authApi from '@/lib/api/auth'
import { getToken, setToken as persistToken, clearToken } from '@/utils/token'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken())
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => !!getToken())

  const refreshUser = useCallback(async () => {
    if (!getToken()) {
      setUser(null)
      return
    }
    const result = await authApi.getStats()
    if (result.ok) {
      setUser(result.data)
    }
  }, [])

  useEffect(() => {
    if (!token) return
    refreshUser().finally(() => setLoading(false))
  }, [token, refreshUser])

  const login = async (email, password) => {
    const result = await authApi.login(email, password)
    if (result.ok) {
      persistToken(result.data.token)
      setTokenState(result.data.token)
      await refreshUser()
    }
    return result
  }

  const signup = async (username, email, password) => {
    const result = await authApi.signup(username, email, password)
    if (result.ok) {
      persistToken(result.data.token)
      setTokenState(result.data.token)
      await refreshUser()
    }
    return result
  }

  const logout = () => {
    clearToken()
    setTokenState(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ token, user, loading, login, signup, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}
