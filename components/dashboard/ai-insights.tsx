"use client"

import { motion } from "framer-motion"
import { Brain, Lightbulb, Target, TrendingUp, Zap } from "lucide-react"

const insights = [
  {
    icon: Lightbulb,
    title: "Communication Style",
    insight: "Excellent use of storytelling techniques. Consider adding more pauses for emphasis.",
    score: 94,
    trend: "+5%",
  },
  {
    icon: Target,
    title: "Content Clarity",
    insight: "Key concepts delivered with precision. Reduce jargon usage by 15% for broader reach.",
    score: 88,
    trend: "+3%",
  },
  {
    icon: TrendingUp,
    title: "Audience Sync",
    insight: "Strong emotional resonance detected. Peak engagement at 14:32 during case study.",
    score: 91,
    trend: "+8%",
  },
  {
    icon: Zap,
    title: "Energy Level",
    insight: "Consistent high energy maintained. Slight dip at minute 22 - recommend micro-break.",
    score: 86,
    trend: "+2%",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export function AIInsights() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-violet">
          <Brain className="w-5 h-5 text-foreground" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-foreground/80">AI-GENERATED INSIGHTS</h3>
          <p className="text-xs text-muted-foreground">Real-time analysis powered by NexusAI</p>
        </div>
      </div>

      <div className="grid gap-4">
        {insights.map((item, index) => (
          <motion.div
            key={item.title}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.02, x: 5 }}
            className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-secondary">{item.trend}</span>
                    <span className="text-sm font-mono text-primary">{item.score}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.insight}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
