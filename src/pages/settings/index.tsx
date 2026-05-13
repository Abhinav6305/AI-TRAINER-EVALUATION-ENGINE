import { useState, type ComponentType } from 'react'
import { Bell, ShieldCheck, MoonStar, Bot } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

export default function SettingsPage() {
  const [realtimeAlerts, setRealtimeAlerts] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [aiCopilot, setAiCopilot] = useState(true)
  const [sessionRecording, setSessionRecording] = useState(true)

  return (
    <div className="space-y-6">
      <div className="glass-strong rounded-3xl p-8">
        <h2 className="text-3xl font-bold">Platform Settings</h2>
        <p className="text-muted-foreground mt-2">Configure Visionix Evaluator behavior, notifications, privacy, and AI preferences.</p>
      </div>
      <Card className="glass border-border/30">
        <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <SettingRow icon={Bell} label="Real-time AI notifications" checked={realtimeAlerts} setChecked={setRealtimeAlerts} />
          <SettingRow icon={MoonStar} label="Dark mode" checked={darkMode} setChecked={setDarkMode} />
          <SettingRow icon={Bot} label="AI assistant in meetings" checked={aiCopilot} setChecked={setAiCopilot} />
          <SettingRow icon={ShieldCheck} label="Automatic session recording" checked={sessionRecording} setChecked={setSessionRecording} />
        </CardContent>
      </Card>
    </div>
  )
}

function SettingRow({
  icon: Icon,
  label,
  checked,
  setChecked,
}: {
  icon: ComponentType<{ className?: string }>
  label: string
  checked: boolean
  setChecked: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-secondary/25 p-4">
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-primary" />
        <Label>{label}</Label>
      </div>
      <Switch checked={checked} onCheckedChange={setChecked} />
    </div>
  )
}
