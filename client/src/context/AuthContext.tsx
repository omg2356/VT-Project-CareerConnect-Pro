import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

type Role = 'student' | 'company' | 'admin'

type User = {
  id: string
  email: string
  role: Role
  name: string
}

type AuthContextValue = {
  user: User | null
  login: (email: string, password: string, role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const demoUsers: User[] = [
  { id: 'student-1', email: 'student@example.com', role: 'student', name: 'Maya Chen' },
  { id: 'company-1', email: 'company@example.com', role: 'company', name: 'Ava Solutions' },
  { id: 'admin-1', email: 'admin@example.com', role: 'admin', name: 'Jordan Lee' }
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (email: string, password: string, role: Role) => {
    if (!email || !password) {
      return
    }

    const matchedUser = demoUsers.find((candidate) => candidate.email === email && candidate.role === role)

    if (matchedUser) {
      setUser(matchedUser)
    }
  }

  const logout = () => {
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
