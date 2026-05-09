import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { z } from 'zod'

export const authRouter = Router()

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

authRouter.post('/login', (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' })
  }
  const token = jwt.sign(
    { sub: 'demo-user', email: parsed.data.email, role: 'manager' },
    process.env.JWT_SECRET ?? 'dev-secret',
    { expiresIn: '7d' }
  )
  return res.json({
    token,
    user: {
      id: 'demo-user',
      name: 'AURA Demo Admin',
      email: parsed.data.email,
      role: 'manager',
    },
  })
})

authRouter.post('/signup', (req, res) => {
  const parsed = loginSchema.extend({ name: z.string().min(2) }).safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' })
  }
  return res.status(201).json({ message: 'User created' })
})
