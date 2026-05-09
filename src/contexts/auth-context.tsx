import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuthStore } from '@/stores/auth-store'
import type { User, LoginCredentials, SignupCredentials } from '@/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  signup: (credentials: SignupCredentials) => Promise<void>
  logout: () => void
  forgotPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user for demo
const MOCK_USER: User = {
  id: '1',
  email: 'demo@aura.ai',
  name: 'Alex Morgan',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  role: 'manager',
  organization: 'AURA',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, login: storeLogin, logout: storeLogout, setLoading } = useAuthStore()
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      // For demo, accept any credentials
      if (credentials.email && credentials.password) {
        const mockToken = 'mock-jwt-token-' + Date.now()
        storeLogin({ ...MOCK_USER, email: credentials.email }, mockToken)
      } else {
        throw new Error('Invalid credentials')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      const newUser: User = {
        ...MOCK_USER,
        id: 'user-' + Date.now(),
        email: credentials.email,
        name: credentials.name,
        organization: credentials.organization,
      }
      const mockToken = 'mock-jwt-token-' + Date.now()
      storeLogin(newUser, mockToken)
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
        isAuthenticated,
        isLoading,
        login,
        signup,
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
