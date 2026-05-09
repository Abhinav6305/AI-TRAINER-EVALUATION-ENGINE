import { motion } from 'framer-motion'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { Dna, BrainCircuit } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const dnaTraits = [
  { trait: 'Clarity', value: 88 },
  { trait: 'Empathy', value: 81 },
  { trait: 'Confidence', value: 92 },
  { trait: 'Communication', value: 90 },
  { trait: 'Interaction', value: 83 },
  { trait: 'Adaptability', value: 86 },
  { trait: 'Technical Depth', value: 79 },
  { trait: 'Pacing', value: 84 },
]

export default function TrainerDNAPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-3xl p-8">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Dna className="w-7 h-7 text-primary" />
          Trainer DNA Intelligence
        </h2>
        <p className="text-muted-foreground mt-2">AURA neural profile of teaching behavior and communication traits.</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="glass border-border/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BrainCircuit className="w-5 h-5" /> Neural Trait Graph</CardTitle>
          </CardHeader>
          <CardContent className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={dnaTraits}>
                <PolarGrid />
                <PolarAngleAxis dataKey="trait" />
                <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="glass border-border/30">
          <CardHeader><CardTitle>Trait Strength Heatmap</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {dnaTraits.map((trait) => (
              <div key={trait.trait}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>{trait.trait}</span>
                  <span className="text-muted-foreground">{trait.value}%</span>
                </div>
                <Progress value={trait.value} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
