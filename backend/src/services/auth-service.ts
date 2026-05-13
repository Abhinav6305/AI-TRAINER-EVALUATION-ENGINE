import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserModel, UserDocument } from '../models.js'

export interface User {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'manager' | 'trainer' | 'viewer'
  organization?: string
  created_at: Date
  updated_at: Date
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

function serializeUser(user: UserDocument): User {
  return {
    id: user._id,
    email: user.email,
    full_name: user.fullName,
    role: user.role,
    organization: user.organization,
    created_at: user.createdAt,
    updated_at: user.updatedAt
  }
}

export class AuthService {
  private static instance: AuthService
  private jwtSecret: string
  private jwtRefreshSecret: string

  private constructor() {
    this.jwtSecret = process.env.JWT_SECRET || 'dev-secret'
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret'
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12)
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash)
  }

  generateTokens(user: User): AuthTokens {
    const accessToken = jwt.sign(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
        name: user.full_name
      },
      this.jwtSecret,
      { expiresIn: '15m' }
    )

    const refreshToken = jwt.sign(
      { sub: user.id },
      this.jwtRefreshSecret,
      { expiresIn: '7d' }
    )

    return { accessToken, refreshToken }
  }

  verifyAccessToken(token: string): any {
    try {
      return jwt.verify(token, this.jwtSecret)
    } catch (error) {
      throw new Error('Invalid access token')
    }
  }

  verifyRefreshToken(token: string): any {
    try {
      return jwt.verify(token, this.jwtRefreshSecret)
    } catch (error) {
      throw new Error('Invalid refresh token')
    }
  }

  async createUser(email: string, password: string, fullName: string, role: User['role'] = 'viewer', organization?: string): Promise<User> {
    const hashedPassword = await this.hashPassword(password)

    const user = await UserModel.create({
      email,
      passwordHash: hashedPassword,
      fullName,
      role,
      organization
    })

    return serializeUser(user)
  }

  async findUserByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email: email.toLowerCase().trim() })
    return user ? serializeUser(user) : null
  }

  async findUserById(id: string): Promise<User | null> {
    const user = await UserModel.findById(id)
    return user ? serializeUser(user) : null
  }

  async createUserFromGoogle(googleProfile: any): Promise<User> {
    const email = googleProfile.emails?.[0]?.value?.toLowerCase().trim()
    if (!email) {
      throw new Error('Google profile missing email')
    }

    const existingUser = await this.findUserByEmail(email)
    if (existingUser) {
      return existingUser
    }

    const fullName = googleProfile.displayName || `${googleProfile.name?.givenName || 'Demo'} ${googleProfile.name?.familyName || 'User'}`
    const dummyHash = await this.hashPassword('google-auth-dummy')

    const user = await UserModel.create({
      email,
      passwordHash: dummyHash,
      fullName,
      role: 'trainer',
      organization: 'Visionix'
    })

    return serializeUser(user)
  }

  async updateUserProfile(id: string, updates: Partial<Pick<User, 'full_name' | 'organization'>>): Promise<User | null> {
    const updatePayload: any = {}
    if (updates.full_name) updatePayload.fullName = updates.full_name
    if (updates.organization) updatePayload.organization = updates.organization

    const user = await UserModel.findByIdAndUpdate(id, updatePayload, { new: true })
    return user ? serializeUser(user) : null
  }

  async refreshAccessToken(refreshToken: string): Promise<AuthTokens | null> {
    try {
      const decoded = this.verifyRefreshToken(refreshToken)
      const user = await this.findUserById((decoded as any).sub)
      if (!user) {
        return null
      }
      return this.generateTokens(user)
    } catch (error) {
      return null
    }
  }
}

export const authService = AuthService.getInstance()
