"use client"

import { motion } from "framer-motion"
import { Activity, Bell, Search, Settings, Sparkles } from "lucide-react"

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-4 mb-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-violet">
              <Sparkles className="w-5 h-5 text-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight glow-text-violet" style={{ color: "oklch(0.7 0.25 280)" }}>
                NEXUS<span className="text-secondary">AI</span>
              </h1>
              <p className="text-xs text-muted-foreground">Trainer Intelligence Platform</p>
            </div>
          </div>

          {/* Status indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20">
            <Activity className="w-4 h-4 text-secondary animate-pulse" />
            <span className="text-xs text-secondary font-medium">System Online</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/50 border border-border/50">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search trainers, sessions..."
              className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground w-48"
            />
            <kbd className="px-1.5 py-0.5 rounded text-[10px] bg-muted text-muted-foreground">⌘K</kbd>
          </div>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors relative"
          >
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full" />
          </motion.button>

          {/* Settings */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
          >
            <Settings className="w-5 h-5 text-muted-foreground" />
          </motion.button>

          {/* Profile */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center cursor-pointer glow-violet"
          >
            <span className="text-sm font-bold text-foreground">JD</span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}
