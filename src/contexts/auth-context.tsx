import * as React from 'react'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'Demo User',
  role: 'pm',
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>({
    user: mockUser,
    isAuthenticated: true,
  })

  const login = React.useCallback(async () => {
    setState({ user: mockUser, isAuthenticated: true })
  }, [])

  const logout = React.useCallback(() => {
    setState({ user: null, isAuthenticated: false })
  }, [])

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
