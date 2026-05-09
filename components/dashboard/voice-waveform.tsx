"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function VoiceWaveform() {
  const [bars, setBars] = useState<number[]>(Array(40).fill(0.3))

  useEffect(() => {
    const interval = setInterval(() => {
      setBars(
        Array(40)
          .fill(0)
          .map(() => 0.2 + Math.random() * 0.8)
      )
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass rounded-2xl p-6 glow-violet">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          <span className="text-sm font-medium text-foreground/80">LIVE VOICE ANALYSIS</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-mono">00:23:47</span>
          <span className="text-primary">ACTIVE</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-[3px] h-24">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="w-1.5 rounded-full"
            style={{
              background: `linear-gradient(to top, oklch(0.75 0.22 195), oklch(0.7 0.25 280))`,
            }}
            animate={{
              height: `${height * 100}%`,
              opacity: 0.5 + height * 0.5,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15,
            }}
          />
        ))}
      </div>

      <div className="mt-4 flex justify-between text-xs text-muted-foreground">
        <span>Frequency: 440Hz</span>
        <span>Clarity: 94%</span>
        <span>Volume: -12dB</span>
      </div>
    </div>
  )
}
