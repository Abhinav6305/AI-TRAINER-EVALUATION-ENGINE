"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: string
  subValue?: string
  trend?: string
  trendUp?: boolean
}

export function StatsCard({ icon: Icon, label, value, subValue, trend, trendUp }: StatsCardProps) {
  return (
    <div className="glass rounded-xl p-4 glass-hover transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {trend && (
          <span
            className={`text-xs font-medium ${
              trendUp ? "text-secondary" : "text-destructive"
            }`}
          >
            {trend}
          </span>
        )}
      </div>
      <div className="mt-3">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {subValue && <div className="text-xs text-secondary font-mono">{subValue}</div>}
        <div className="text-xs text-muted-foreground mt-1">{label}</div>
      </div>
    </div>
  )
}

export function StatsGrid() {
  const stats = [
    {
      icon: require("lucide-react").Clock,
      label: "Session Duration",
      value: "47:23",
      subValue: "avg. 45min",
      trend: "+5%",
      trendUp: true,
    },
    {
      icon: require("lucide-react").Users,
      label: "Active Learners",
      value: "1,247",
      subValue: "↑ 142 today",
      trend: "+12%",
      trendUp: true,
    },
    {
      icon: require("lucide-react").MessageSquare,
      label: "Questions Asked",
      value: "89",
      subValue: "↑ from avg 67",
      trend: "+33%",
      trendUp: true,
    },
    {
      icon: require("lucide-react").Award,
      label: "Session Rating",
      value: "4.9",
      subValue: "out of 5.0",
      trend: "+0.2",
      trendUp: true,
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <StatsCard {...stat} />
        </motion.div>
      ))}
    </div>
  )
}
