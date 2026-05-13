"use client";

import { useEffect, useState, type ComponentType } from "react";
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

type DashboardCard = {
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down'
  icon: ComponentType<{ className?: string }>
  color: string
}

type RecentSession = {
  id: string
  trainerName: string
  title: string
  score: number
  engagement: number
  updatedAt: string
  status: string
}

type TopTrainer = {
  name: string
  score: number
  sessions: number
  initials: string
}

const colorMap = {
  violet: 'bg-violet/20 text-violet',
  cyan: 'bg-cyan/20 text-cyan',
  emerald: 'bg-emerald/20 text-emerald',
  amber: 'bg-amber/20 text-amber',
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardCard[]>([])
  const [recentSessions, setRecentSessions] = useState<RecentSession[]>([])
  const [topTrainers, setTopTrainers] = useState<TopTrainer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true)

      try {
        const response = await fetch('/api/dashboard/overview')
        if (!response.ok) {
          throw new Error('Failed to load dashboard overview')
        }

        const data = await response.json()

        setStats([
          {
            label: 'Sessions This Week',
            value: String(data.overview.sessionsThisWeek ?? 0),
            icon: Play,
            color: 'violet',
          },
          {
            label: 'Avg. Engagement',
            value: `${Math.round(data.overview.averageEngagement ?? 0)}%`,
            icon: Activity,
            color: 'cyan',
          },
          {
            label: 'Active Trainers',
            value: String(data.overview.activeTrainers ?? 0),
            icon: Users,
            color: 'emerald',
          },
          {
            label: 'Avg. Session Length',
            value: data.overview.avgSessionLength ?? '0m',
            icon: Clock,
            color: 'amber',
          },
        ])

        setRecentSessions(
          (data.recentSessions || []).map((session: any) => ({
            id: session.id,
            trainerName: session.trainerName || 'Unknown Trainer',
            title: session.title || 'Untitled Session',
            score: session.score ?? 0,
            engagement: session.engagement ?? 0,
            updatedAt: session.updatedAt ? new Date(session.updatedAt).toLocaleString() : 'Unknown',
            status: session.status || 'scheduled',
          }))
        )

        setTopTrainers(
          (data.topTrainers || []).map((trainer: any) => ({
            name: trainer.name || 'Unknown Trainer',
            score: trainer.overallScore ?? 0,
            sessions: trainer.sessions ?? 0,
            initials:
              trainer.initials ||
              trainer.name
                ?.split(' ')
                .map((part: string) => part[0])
                .join('') ||
              'TR',
          }))
        )
      } catch (err) {
        console.error(err)
        setError('Unable to load dashboard data. Please sign in and try again.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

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

          {error && (
            <div className="mb-6 rounded-2xl border border-rose/30 bg-rose/10 px-6 py-4 text-sm text-rose">
              {error}
            </div>
          )}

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
                <div className="flex items-center mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${colorMap[stat.color as keyof typeof colorMap]} flex items-center justify-center`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </GlassCard>
            ))}
            {!loading && stats.length === 0 && (
              <GlassCard className="p-6 col-span-full text-center text-sm text-muted-foreground">
                No dashboard metrics available yet.
              </GlassCard>
            )}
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
                  {recentSessions.length > 0 ? (
                    recentSessions.map((session, index) => (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-cyan flex items-center justify-center text-sm font-medium text-primary-foreground">
                            {session.trainerName
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{session.title}</div>
                            <div className="text-sm text-muted-foreground">{session.trainerName}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right hidden sm:block">
                            <div className="text-sm font-medium text-foreground">{session.score}%</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                          <div className="text-right hidden sm:block">
                            <div className="text-sm font-medium text-foreground">{session.engagement}%</div>
                            <div className="text-xs text-muted-foreground">Engagement</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-muted-foreground">{session.updatedAt}</div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      No sessions have been completed yet. Start a session to populate recent activity.
                    </div>
                  )}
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
                        {trainer.initials}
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

            <div className="rounded-3xl border border-dashed border-muted/40 bg-muted/10 p-12 text-center text-sm text-muted-foreground">
              Performance trend data is generated after training sessions complete. Start a session and return to see timeline analytics here.
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}
