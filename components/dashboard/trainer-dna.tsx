"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const traits = [
  { name: "Leadership", value: 92, angle: 0 },
  { name: "Empathy", value: 88, angle: 51.4 },
  { name: "Clarity", value: 95, angle: 102.8 },
  { name: "Creativity", value: 78, angle: 154.2 },
  { name: "Adaptability", value: 85, angle: 205.6 },
  { name: "Technical", value: 90, angle: 257 },
  { name: "Engagement", value: 94, angle: 308.4 },
]

export function TrainerDNA() {
  const [rotation, setRotation] = useState(0)
  const [activeTraitIndex, setActiveTraitIndex] = useState<number | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.5)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const size = 280
  const center = size / 2
  const maxRadius = (size / 2) - 40

  return (
    <div className="glass rounded-2xl p-6 glow-violet">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-foreground/80">TRAINER DNA PROFILE</span>
        <span className="px-2 py-1 rounded-full text-xs bg-primary/20 text-primary">
          INTERACTIVE
        </span>
      </div>

      <div className="relative flex items-center justify-center">
        <svg
          width={size}
          height={size}
          className="overflow-visible"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Background circles */}
          {[0.25, 0.5, 0.75, 1].map((scale, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={maxRadius * scale}
              fill="none"
              stroke="oklch(0.25 0.08 280)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          {/* DNA helix lines */}
          {traits.map((trait, i) => {
            const angleRad = (trait.angle * Math.PI) / 180
            const radius = (trait.value / 100) * maxRadius
            const x = center + radius * Math.cos(angleRad)
            const y = center + radius * Math.sin(angleRad)

            return (
              <g key={trait.name}>
                <motion.line
                  x1={center}
                  y1={center}
                  x2={x}
                  y2={y}
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
                <motion.circle
                  cx={x}
                  cy={y}
                  r={activeTraitIndex === i ? 10 : 6}
                  fill={activeTraitIndex === i ? "oklch(0.75 0.22 195)" : "oklch(0.7 0.25 280)"}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 0.5 }}
                  onMouseEnter={() => setActiveTraitIndex(i)}
                  onMouseLeave={() => setActiveTraitIndex(null)}
                  style={{ cursor: "pointer" }}
                  className="drop-shadow-[0_0_8px_oklch(0.7_0.25_280)]"
                />
              </g>
            )
          })}

          {/* Connecting polygon */}
          <motion.polygon
            points={traits
              .map((trait) => {
                const angleRad = (trait.angle * Math.PI) / 180
                const radius = (trait.value / 100) * maxRadius
                return `${center + radius * Math.cos(angleRad)},${
                  center + radius * Math.sin(angleRad)
                }`
              })
              .join(" ")}
            fill="oklch(0.7 0.25 280 / 0.1)"
            stroke="oklch(0.7 0.25 280 / 0.5)"
            strokeWidth="2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />

          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.7 0.25 280)" />
              <stop offset="100%" stopColor="oklch(0.75 0.22 195)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center indicator */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ transform: `rotate(-${rotation}deg)` }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold glow-text-violet" style={{ color: "oklch(0.7 0.25 280)" }}>
              89
            </div>
            <div className="text-xs text-muted-foreground">Overall Score</div>
          </div>
        </div>
      </div>

      {/* Trait legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {traits.map((trait, i) => (
          <motion.div
            key={trait.name}
            className={`px-2 py-1 rounded-full text-xs transition-colors ${
              activeTraitIndex === i
                ? "bg-secondary/20 text-secondary"
                : "bg-muted/50 text-muted-foreground"
            }`}
            whileHover={{ scale: 1.05 }}
            onMouseEnter={() => setActiveTraitIndex(i)}
            onMouseLeave={() => setActiveTraitIndex(null)}
          >
            {trait.name}: {trait.value}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
