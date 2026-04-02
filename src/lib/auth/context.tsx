'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { User, AuthSession, ModulePermissions } from '@/types'
import { resolvePermissions } from '@/lib/permissions/engine'
import { MOCK_USERS } from '@/mocks/users'

// ============================================================
// AUTH CONTEXT
// Simulado — preparado para substituição por NextAuth sem
// refatoração nos consumidores. A interface AuthSession é
// compatível com qualquer provider futuro.
// ============================================================

interface AuthContextValue {
  session: AuthSession
  isLoading: boolean
  login: (userId: string) => void
  logout: () => void
  switchUser: (userId: string) => void // apenas para dev
}

const AuthContext = createContext<AuthContextValue | null>(null)

const SESSION_KEY = 'alt_central_session_user'

function buildSession(user: User): AuthSession {
  return { user, permissions: resolvePermissions(user.roleType) }
}

// Sessão padrão usada antes e durante hidratação — nunca nula
const DEFAULT_SESSION = buildSession(MOCK_USERS[0])

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession>(DEFAULT_SESSION)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY)
      if (stored) {
        const user = MOCK_USERS.find(u => u.id === stored)
        if (user) setSession(buildSession(user))
      }
    } catch {}
  }, [])

  const login = (userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId)
    if (!user) return
    setSession(buildSession(user))
    try { localStorage.setItem(SESSION_KEY, userId) } catch {}
  }

  const logout = () => {
    setSession(DEFAULT_SESSION)
    try { localStorage.removeItem(SESSION_KEY) } catch {}
  }

  const switchUser = login

  return (
    <AuthContext.Provider value={{ session, isLoading, login, logout, switchUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function useSession(): AuthSession {
  return useAuth().session
}

export function usePermissions(): ModulePermissions {
  return useAuth().session.permissions
}
