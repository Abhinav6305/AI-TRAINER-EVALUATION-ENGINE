"use client"

import { motion } from "framer-motion"
import { Award, MapPin, Star, TrendingUp } from "lucide-react"

export function TrainerProfile() {
  return (
    <div className="glass rounded-2xl p-6 glow-cyan">
      <div className="flex items-start gap-4">
        {/* Avatar with ring animation */}
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-secondary"
            animate={{ scale: [1, 1.1, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center relative z-10">
            <span className="text-xl font-bold text-foreground">SM</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-secondary rounded-full flex items-center justify-center z-20 border-2 border-card">
            <Star className="w-3 h-3 text-background" />
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-foreground">Sarah Mitchell</h2>
          <p className="text-sm text-muted-foreground">Senior Training Specialist</p>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>San Francisco, CA</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
        >
          View Profile
        </motion.button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-border/50">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-xl font-bold text-foreground">
            <Award className="w-4 h-4 text-primary" />
            247
          </div>
          <div className="text-xs text-muted-foreground mt-1">Sessions</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-xl font-bold text-foreground">
            <Star className="w-4 h-4 text-secondary" />
            4.9
          </div>
          <div className="text-xs text-muted-foreground mt-1">Rating</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-xl font-bold text-foreground">
            <TrendingUp className="w-4 h-4 text-secondary" />
            +18%
          </div>
          <div className="text-xs text-muted-foreground mt-1">Growth</div>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {["Leadership", "Tech", "Sales", "Onboarding", "Compliance"].map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 rounded-full text-xs bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
