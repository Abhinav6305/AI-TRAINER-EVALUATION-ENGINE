import passport from 'passport'
import { Request, Response, NextFunction } from 'express'

export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  passport.authenticate('jwt', { session: false }, (err, user: any) => {
    if (err) {
      return next(err)
    }

    if (user) {
      req.user = user
    }

    next()
  })(req, res, next)
}

export const requireAuth = passport.authenticate('jwt', { session: false })

export function ensureAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.user) {
    return next()
  }

  res.status(401).json({ error: 'Authentication required' })
}
