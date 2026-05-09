"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const metrics = [
  { label: "Audience Attention", value: 92, color: "oklch(0.7 0.25 280)" },
  { label: "Interaction Rate", value: 78, color: "oklch(0.75 0.22 195)" },
  { label: "Content Retention", value: 85, color: "oklch(0.6 0.2 300)" },
  { label: "Emotional Impact", value: 88, color: "oklch(0.65 0.18 250)" },
]

export function EngagementAnalytics() {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setAnimated(true)
  }, [])

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm font-medium text-foreground/80">ENGAGEMENT METRICS</span>
        <div className="flex gap-2">
          <span className="px-2 py-1 rounded-full text-xs bg-primary/20 text-primary">+12.4%</span>
        </div>
      </div>

      <div className="space-y-5">
        {metrics.map((metric, index) => (
          <div key={metric.label}>
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted-foreground">{metric.label}</span>
              <span className="font-mono" style={{ color: metric.color }}>
                {metric.value}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: metric.color }}
                initial={{ width: 0 }}
                animate={{ width: animated ? `${metric.value}%` : 0 }}
                transition={{ duration: 1, delay: index * 0.15, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Mini chart */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-end justify-between h-16 gap-1">
          {Array(24)
            .fill(0)
            .map((_, i) => {
              const height = 30 + Math.random() * 70
              return (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    background:
                      i >= 20
                        ? "oklch(0.75 0.22 195)"
                        : "oklch(0.7 0.25 280 / 0.5)",
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: animated ? `${height}%` : 0 }}
                  transition={{ duration: 0.5, delay: i * 0.02 }}
                />
              )
            })}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>00:00</span>
          <span>Now</span>
        </div>
      </div>
    </div>
  )
}
