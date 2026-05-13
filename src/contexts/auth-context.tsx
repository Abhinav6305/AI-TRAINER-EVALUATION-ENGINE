import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuthStore } from '@/stores/auth-store'
import type { User, LoginCredentials, SignupCredentials } from '@/types'

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  signup: (credentials: SignupCredentials) => Promise<void>
  authenticate: (user: User, token: string, refreshToken?: string) => void
  logout: () => void
  forgotPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, token, isAuthenticated, login: storeLogin, logout: storeLogout, setLoading } = useAuthStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setLoading(false)
      setIsLoading(false)
    }
    checkAuth()
  }, [setLoading])

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(errorData?.error || 'Invalid credentials')
      }

      const data = await response.json()
      const { user: authUser, tokens } = data
      storeLogin(
        {
          id: authUser.id,
          email: authUser.email,
          name: authUser.name,
          avatar: authUser.avatar,
          role: authUser.role,
          organization: authUser.organization,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        tokens.accessToken
      )
    } finally {
      setIsLoading(false)
    }
  }

  const authenticate = (user: User, token: string) => {
    setIsLoading(false)
    storeLogin(user, token)
  }

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
          fullName: credentials.name,
          organization: credentials.organization,
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(errorData?.error || 'Signup failed')
      }

      const data = await response.json()
      const { user: authUser, tokens } = data
      storeLogin(
        {
          id: authUser.id,
          email: authUser.email,
          name: authUser.name,
          avatar: authUser.avatar,
          role: authUser.role,
          organization: authUser.organization,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        tokens.accessToken
      )
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    storeLogout()
  }

  const forgotPassword = async (email: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Password reset email sent to:', email)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading,
        login,
        signup,
        authenticate,
        logout,
        forgotPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
