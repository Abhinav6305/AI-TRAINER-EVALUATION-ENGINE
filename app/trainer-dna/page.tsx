"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/ui-custom/navbar";
import { BackgroundOrbs } from "@/components/ui-custom/background-orbs";
import { GlassCard } from "@/components/ui-custom/glass-card";
import {
  Dna,
  Target,
  Brain,
  Heart,
  Zap,
  MessageSquare,
  Users,
  TrendingUp,
  Award,
  Lightbulb,
  Clock,
  BarChart3,
} from "lucide-react";

const trainerTraits = [
  { trait: "Communication", score: 94, icon: MessageSquare, color: "violet" },
  { trait: "Empathy", score: 88, icon: Heart, color: "rose" },
  { trait: "Technical Depth", score: 91, icon: Brain, color: "cyan" },
  { trait: "Adaptability", score: 85, icon: Zap, color: "amber" },
  { trait: "Engagement", score: 92, icon: Users, color: "emerald" },
  { trait: "Pacing", score: 78, icon: Clock, color: "violet" },
];

const behavioralPatterns = [
  { pattern: "Visual Learner Support", strength: 92, trend: "+5%" },
  { pattern: "Interactive Teaching", strength: 88, trend: "+3%" },
  { pattern: "Storytelling", strength: 85, trend: "+8%" },
  { pattern: "Question Handling", strength: 90, trend: "+2%" },
  { pattern: "Complex Simplification", strength: 87, trend: "+4%" },
];

const growthAreas = [
  {
    area: "Pacing Consistency",
    current: 78,
    target: 90,
    recommendation: "Practice maintaining steady pace during complex topics",
  },
  {
    area: "Non-verbal Communication",
    current: 82,
    target: 92,
    recommendation: "Incorporate more gestures and movement during delivery",
  },
  {
    area: "Audience Polling",
    current: 75,
    target: 88,
    recommendation: "Add interactive polls every 10-15 minutes",
  },
];

const trainers = [
  { id: 1, name: "Sarah Chen", role: "Senior Trainer", score: 94 },
  { id: 2, name: "Michael Park", role: "Lead Instructor", score: 91 },
  { id: 3, name: "Emily Johnson", role: "Training Specialist", score: 89 },
];

export default function TrainerDNAPage() {
  const [selectedTrainer, setSelectedTrainer] = useState(trainers[0]);

  const colorMap: Record<string, string> = {
    violet: "bg-violet text-violet",
    rose: "bg-rose text-rose",
    cyan: "bg-cyan text-cyan",
    amber: "bg-amber text-amber",
    emerald: "bg-emerald text-emerald",
  };

  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />
      <Navbar />

      <main className="pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
                <Dna className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Trainer DNA</h1>
            </div>
            <p className="text-muted-foreground">
              Deep behavioral profiling and unique teaching pattern analysis
            </p>
          </motion.div>

          {/* Trainer Selector */}
          <GlassCard className="p-4 mb-8" hover={false}>
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              {trainers.map((trainer) => (
                <button
                  key={trainer.id}
                  onClick={() => setSelectedTrainer(trainer)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-all ${
                    selectedTrainer.id === trainer.id
                      ? "bg-gradient-to-r from-violet to-cyan text-primary-foreground"
                      : "bg-muted/50 text-foreground hover:bg-muted"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      selectedTrainer.id === trainer.id
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-gradient-to-br from-violet to-cyan text-primary-foreground"
                    }`}
                  >
                    {trainer.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="text-left">
                    <div className="font-medium">{trainer.name}</div>
                    <div className={`text-xs ${selectedTrainer.id === trainer.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {trainer.role}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* DNA Visualization */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      DNA Profile
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Core teaching competencies
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald/20 text-emerald text-sm font-medium">
                    <Award className="w-4 h-4" />
                    {selectedTrainer.score}% Overall
                  </div>
                </div>

                {/* Radar Chart Visualization */}
                <div className="relative aspect-square max-w-md mx-auto mb-8">
                  {/* Background circles */}
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 border border-border/30 rounded-full"
                      style={{
                        transform: `scale(${0.25 + i * 0.25})`,
                      }}
                    />
                  ))}

                  {/* Trait points and lines */}
                  <svg className="absolute inset-0 w-full h-full">
                    <defs>
                      <linearGradient id="dna-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="oklch(0.55 0.25 270 / 0.8)" />
                        <stop offset="100%" stopColor="oklch(0.7 0.15 200 / 0.8)" />
                      </linearGradient>
                    </defs>
                    <motion.polygon
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                      points={trainerTraits
                        .map((trait, i) => {
                          const angle = (i * 60 - 90) * (Math.PI / 180);
                          const radius = (trait.score / 100) * 45;
                          const x = 50 + radius * Math.cos(angle);
                          const y = 50 + radius * Math.sin(angle);
                          return `${x},${y}`;
                        })
                        .join(" ")}
                      fill="url(#dna-gradient)"
                      stroke="oklch(0.55 0.25 270)"
                      strokeWidth="2"
                      className="drop-shadow-lg"
                    />
                  </svg>

                  {/* Trait labels */}
                  {trainerTraits.map((trait, i) => {
                    const angle = (i * 60 - 90) * (Math.PI / 180);
                    const x = 50 + 52 * Math.cos(angle);
                    const y = 50 + 52 * Math.sin(angle);
                    const Icon = trait.icon;
                    return (
                      <motion.div
                        key={trait.trait}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="absolute flex flex-col items-center gap-1"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <div className={`w-8 h-8 rounded-lg ${colorMap[trait.color].split(" ")[0]}/20 flex items-center justify-center`}>
                          <Icon className={`w-4 h-4 ${colorMap[trait.color].split(" ")[1]}`} />
                        </div>
                        <span className="text-xs font-medium text-foreground whitespace-nowrap">
                          {trait.trait}
                        </span>
                        <span className="text-xs text-muted-foreground">{trait.score}%</span>
                      </motion.div>
                    );
                  })}

                  {/* Center score */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.5 }}
                        className="text-4xl font-bold text-gradient"
                      >
                        {selectedTrainer.score}
                      </motion.div>
                      <div className="text-xs text-muted-foreground">DNA Score</div>
                    </div>
                  </div>
                </div>

                {/* Trait bars */}
                <div className="grid grid-cols-2 gap-4">
                  {trainerTraits.map((trait, index) => {
                    const Icon = trait.icon;
                    return (
                      <motion.div
                        key={trait.trait}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-8 h-8 rounded-lg ${colorMap[trait.color].split(" ")[0]}/20 flex items-center justify-center shrink-0`}>
                          <Icon className={`w-4 h-4 ${colorMap[trait.color].split(" ")[1]}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-foreground">{trait.trait}</span>
                            <span className="font-medium text-foreground">{trait.score}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-muted overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${trait.score}%` }}
                              transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                              className={`h-full rounded-full ${colorMap[trait.color].split(" ")[0]}`}
                            />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Behavioral Patterns */}
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-violet" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Behavioral Patterns
                  </h2>
                </div>
                <div className="space-y-4">
                  {behavioralPatterns.map((pattern, index) => (
                    <motion.div
                      key={pattern.pattern}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-foreground">{pattern.pattern}</span>
                        <span className="text-emerald font-medium">{pattern.trend}</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pattern.strength}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className="h-full bg-gradient-to-r from-violet to-cyan rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              {/* Growth Opportunities */}
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-amber" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Growth Opportunities
                  </h2>
                </div>
                <div className="space-y-4">
                  {growthAreas.map((area, index) => (
                    <motion.div
                      key={area.area}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="p-3 rounded-xl bg-muted/30"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium text-foreground">
                          {area.area}
                        </span>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-muted-foreground">{area.current}%</span>
                          <span className="text-violet">→</span>
                          <span className="text-emerald font-medium">{area.target}%</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {area.recommendation}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
