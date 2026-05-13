import { Router } from 'express'
import passport from 'passport'
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt'
import { z } from 'zod'
import { authService, User } from '../services/auth-service.js'
import jwt from 'jsonwebtoken'

export const authRouter = Router()

// Passport JWT Strategy
passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET || 'dev-secret'
}, async (payload, done) => {
  try {
    const user = await authService.findUserById(payload.sub)
    if (user) {
      return done(null, user)
    }
    return done(null, false)
  } catch (error) {
    return done(error, false)
  }
}))

// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  callbackURL: process.env.GOOGLE_REDIRECT_URI!
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const user = await authService.createUserFromGoogle(profile)
    return done(null, user)
  } catch (error) {
    return done(error, false)
  }
}))

passport.serializeUser((user: any, done) => {
  done(null, user.id)
})

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await authService.findUserById(id)
    done(null, user)
  } catch (error) {
    done(error, null)
  }
})

// Validation schemas
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2),
  organization: z.string().optional(),
})

// Local authentication routes
authRouter.post('/login', async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid email or password format' })
    }

    const { email, password } = parsed.data
    const user = await authService.findUserByEmail(email)

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const isValidPassword = await authService.verifyPassword(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const tokens = authService.generateTokens(user)

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.full_name,
        role: user.role,
        organization: user.organization,
      },
      tokens,
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

authRouter.post('/signup', async (req, res) => {
  try {
    const parsed = signupSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid signup data' })
    }

    const { email, password, fullName, organization } = parsed.data

    // Check if user already exists
    const existingUser = await authService.findUserByEmail(email)
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' })
    }

    const user = await authService.createUser(email, password, fullName, 'trainer', organization)

    const tokens = authService.generateTokens(user)

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        name: user.full_name,
        role: user.role,
        organization: user.organization,
      },
      tokens,
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

authRouter.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body
    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token required' })
    }

    const tokens = await authService.refreshAccessToken(refreshToken)
    if (!tokens) {
      return res.status(401).json({ error: 'Invalid refresh token' })
    }

    res.json({ tokens })
  } catch (error) {
    console.error('Token refresh error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Google OAuth integration is disabled unless configured with real provider credentials.
authRouter.get('/google', (_req, res) => {
  res.status(501).json({ error: 'Google OAuth is not enabled on this deployment' })
})

// Profile routes (protected)
authRouter.get('/profile', passport.authenticate('jwt', { session: false }), async (req, res) => {
  const user = req.user as User
  res.json({
    id: user.id,
    email: user.email,
    name: user.full_name,
    role: user.role,
    organization: user.organization,
  })
})

authRouter.put('/profile', passport.authenticate('jwt', { session: false }), async (req, res) => {
  try {
    const user = req.user as User
    const { fullName, organization } = req.body

    const updatedUser = await authService.updateUserProfile(user.id, {
      full_name: fullName,
      organization,
    })

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      id: updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.full_name,
      role: updatedUser.role,
      organization: updatedUser.organization,
    })
  } catch (error) {
    console.error('Profile update error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Logout route
authRouter.post('/logout', (req, res) => {
  // In a stateless JWT system, logout is handled on the client side
  // by removing the token from storage
  res.json({ message: 'Logged out successfully' })
})
