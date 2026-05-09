"use client"

import { motion, useSpring, useTransform } from "framer-motion"
import { useEffect, useState } from "react"

export function ConfidenceMeter() {
  const [confidence, setConfidence] = useState(87)

  useEffect(() => {
    const interval = setInterval(() => {
      setConfidence((prev) => {
        const change = (Math.random() - 0.5) * 10
        return Math.min(100, Math.max(60, prev + change))
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const springValue = useSpring(confidence, { stiffness: 100, damping: 30 })
  const rotation = useTransform(springValue, [0, 100], [-135, 135])

  return (
    <div className="glass rounded-2xl p-6 glow-cyan">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm font-medium text-foreground/80">CONFIDENCE INDEX</span>
        <span className="px-2 py-1 rounded-full text-xs bg-secondary/20 text-secondary">
          REAL-TIME
        </span>
      </div>

      <div className="relative flex items-center justify-center">
        {/* Gauge background */}
        <svg className="w-48 h-24 overflow-visible" viewBox="0 0 200 100">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="oklch(0.25 0.08 280)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Gradient arc */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.577 0.245 27.325)" />
              <stop offset="50%" stopColor="oklch(0.828 0.189 84.429)" />
              <stop offset="100%" stopColor="oklch(0.75 0.22 195)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: confidence / 100 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>

        {/* Needle */}
        <motion.div
          className="absolute bottom-0 left-1/2 origin-bottom"
          style={{ rotate: rotation }}
        >
          <div className="w-1 h-16 bg-gradient-to-t from-primary to-secondary rounded-full -ml-0.5" />
          <div className="w-3 h-3 rounded-full bg-foreground absolute -bottom-1 -left-1" />
        </motion.div>

        {/* Center value */}
        <motion.div
          className="absolute bottom-2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.span
            className="text-4xl font-bold glow-text-cyan"
            style={{ color: "oklch(0.75 0.22 195)" }}
          >
            {Math.round(confidence)}
          </motion.span>
          <span className="text-xl text-muted-foreground">%</span>
        </motion.div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-center text-xs">
        <div>
          <div className="text-muted-foreground mb-1">Low</div>
          <div className="h-1 rounded-full bg-destructive/50" />
        </div>
        <div>
          <div className="text-muted-foreground mb-1">Medium</div>
          <div className="h-1 rounded-full bg-yellow-500/50" />
        </div>
        <div>
          <div className="text-muted-foreground mb-1">High</div>
          <div className="h-1 rounded-full bg-secondary/50" />
        </div>
      </div>
    </div>
  )
}
