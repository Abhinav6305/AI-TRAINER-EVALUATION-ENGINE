import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function OnboardingPage() {
  const navigate = useNavigate()
  const [orgName, setOrgName] = useState('')
  const [teamSize, setTeamSize] = useState('')

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl glass-strong rounded-3xl p-8">
        <h1 className="text-3xl font-bold">Welcome to Visionix Evaluator</h1>
        <p className="text-muted-foreground mt-2 mb-8">Finish onboarding to personalize your trainer intelligence workspace.</p>
        <div className="space-y-5">
          <div>
            <Label>Organization name</Label>
            <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} className="mt-1" placeholder="Visionix Academy" />
          </div>
          <div>
            <Label>Team size</Label>
            <Input value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className="mt-1" placeholder="e.g. 20" />
          </div>
          <Button className="w-full bg-gradient-to-r from-primary to-accent" onClick={() => navigate('/dashboard')} disabled={!orgName || !teamSize}>
            Continue to Dashboard
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
