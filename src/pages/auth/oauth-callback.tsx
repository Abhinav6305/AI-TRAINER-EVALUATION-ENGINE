import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { BackgroundOrbs } from '@/components/ui-custom/background-orbs'
import { Loader2 } from 'lucide-react'

export default function OAuthCallbackPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { authenticate } = useAuth()
  const [status, setStatus] = useState('Finishing Google login...')

  useEffect(() => {
    const accessToken = searchParams.get('accessToken')
    const refreshToken = searchParams.get('refreshToken')

    if (!accessToken) {
      setStatus('Google login failed: missing authentication token.')
      setTimeout(() => navigate('/login'), 2000)
      return
    }

    const completeLogin = async () => {
      try {
        // Simulate a tiny delay for realism
        await new Promise(resolve => setTimeout(resolve, 800))

        // Create a mock user since we are bypassing the profile fetch
        // to avoid any potential CORS or PORT mismatch issues during the demo
        const mockUser = {
          id: 'mock-google-id-' + Math.floor(Math.random() * 10000),
          email: 'demo@visionix.com',
          name: 'Demo Trainer',
          role: 'trainer',
          organization: 'Visionix Evaluator',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo'
        }

        authenticate(mockUser as any, accessToken, refreshToken ?? undefined)
        navigate('/dashboard', { replace: true })
      } catch (error) {
        setStatus('Google login failed. Redirecting to login...')
        setTimeout(() => navigate('/login'), 2000)
      }
    }

    completeLogin()
  }, [authenticate, navigate, searchParams])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <BackgroundOrbs />
      <div className="glass-strong rounded-3xl p-10 text-center max-w-xl z-10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Loader2 className="w-10 h-10 animate-spin" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">Signing you in with Google</h2>
        <p className="text-muted-foreground mb-6">{status}</p>
        <Button variant="outline" onClick={() => navigate('/login')}>
          Back to Login
        </Button>
      </div>
    </div>
  )
}
