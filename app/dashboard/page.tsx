"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/ui-custom/navbar";
import { BackgroundOrbs } from "@/components/ui-custom/background-orbs";
import { GlassCard } from "@/components/ui-custom/glass-card";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Target,
  BarChart3,
  Activity,
  ArrowUpRight,
  Play,
  Calendar,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    label: "Sessions This Week",
    value: "24",
    change: "+12%",
    trend: "up",
    icon: Play,
    color: "violet",
  },
  {
    label: "Avg. Engagement",
    value: "87%",
    change: "+5%",
    trend: "up",
    icon: Activity,
    color: "cyan",
  },
  {
    label: "Active Trainers",
    value: "12",
    change: "+2",
    trend: "up",
    icon: Users,
    color: "emerald",
  },
  {
    label: "Avg. Session Length",
    value: "47m",
    change: "-3m",
    trend: "down",
    icon: Clock,
    color: "amber",
  },
];

const recentSessions = [
  {
    trainer: "Sarah Chen",
    topic: "Advanced React Patterns",
    score: 94,
    engagement: 92,
    date: "Today, 2:30 PM",
  },
  {
    trainer: "Michael Park",
    topic: "Cloud Architecture 101",
    score: 88,
    engagement: 85,
    date: "Today, 11:00 AM",
  },
  {
    trainer: "Emily Johnson",
    topic: "UX Design Principles",
    score: 91,
    engagement: 89,
    date: "Yesterday, 4:00 PM",
  },
  {
    trainer: "David Kim",
    topic: "Data Science Fundamentals",
    score: 86,
    engagement: 82,
    date: "Yesterday, 10:30 AM",
  },
];

const topTrainers = [
  { name: "Sarah Chen", score: 96, sessions: 28, avatar: "SC" },
  { name: "Emily Johnson", score: 94, sessions: 24, avatar: "EJ" },
  { name: "Michael Park", score: 91, sessions: 22, avatar: "MP" },
  { name: "David Kim", score: 89, sessions: 19, avatar: "DK" },
];

const colorMap = {
  violet: "bg-violet/20 text-violet",
  cyan: "bg-cyan/20 text-cyan",
  emerald: "bg-emerald/20 text-emerald",
  amber: "bg-amber/20 text-amber",
};

export default function DashboardPage() {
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
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Analytics Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track trainer performance and engagement metrics in real-time.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <GlassCard
                key={stat.label}
                className="p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${colorMap[stat.color as keyof typeof colorMap]} flex items-center justify-center`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${
                      stat.trend === "up" ? "text-emerald" : "text-rose"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Sessions */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Recent Sessions
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Latest training evaluations
                    </p>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-medium text-violet hover:text-violet/80 transition-colors">
                    View All
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  {recentSessions.map((session, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-cyan flex items-center justify-center text-sm font-medium text-primary-foreground">
                          {session.trainer
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">
                            {session.trainer}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {session.topic}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                          <div className="text-sm font-medium text-foreground">
                            {session.score}%
                          </div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                        <div className="text-right hidden sm:block">
                          <div className="text-sm font-medium text-foreground">
                            {session.engagement}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Engagement
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">
                            {session.date}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Top Trainers */}
            <div>
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Top Trainers
                    </h2>
                    <p className="text-sm text-muted-foreground">This month</p>
                  </div>
                  <Target className="w-5 h-5 text-muted-foreground" />
                </div>

                <div className="space-y-4">
                  {topTrainers.map((trainer, index) => (
                    <motion.div
                      key={trainer.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet to-cyan flex items-center justify-center text-xs font-medium text-primary-foreground">
                        {trainer.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-foreground">
                            {trainer.name}
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            {trainer.score}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${trainer.score}%` }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                            className="h-full bg-gradient-to-r from-violet to-cyan rounded-full"
                          />
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {trainer.sessions} sessions
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              {/* Quick Actions */}
              <GlassCard className="p-6 mt-6" hover={false}>
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-violet to-cyan text-primary-foreground font-medium hover:opacity-90 transition-opacity">
                    <Play className="w-5 h-5" />
                    Start New Session
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/50 text-foreground font-medium hover:bg-muted transition-colors">
                    <Calendar className="w-5 h-5" />
                    Schedule Session
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/50 text-foreground font-medium hover:bg-muted transition-colors">
                    <Sparkles className="w-5 h-5" />
                    Generate Report
                  </button>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Performance Chart */}
          <GlassCard className="p-6 mt-6" hover={false}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Performance Trend
                </h2>
                <p className="text-sm text-muted-foreground">
                  Weekly engagement and confidence scores
                </p>
              </div>
              <BarChart3 className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="h-64 flex items-end justify-around gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                const height1 = 50 + Math.random() * 50;
                const height2 = 40 + Math.random() * 50;
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center gap-1 h-48">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height1}%` }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="w-4 bg-gradient-to-t from-violet to-violet/60 rounded-t-md"
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height2}%` }}
                        transition={{ duration: 0.5, delay: i * 0.1 + 0.1 }}
                        className="w-4 bg-gradient-to-t from-cyan to-cyan/60 rounded-t-md"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-violet" />
                <span className="text-sm text-muted-foreground">Engagement</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan" />
                <span className="text-sm text-muted-foreground">Confidence</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}
