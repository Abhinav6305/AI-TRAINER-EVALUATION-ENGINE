import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Video,
  Users,
  TrendingUp,
  Clock,
  ArrowRight,
  Play,
  Calendar,
  BarChart3,
  Star,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { useAuth } from '@/contexts/auth-context'

const stats = [
  {
    label: 'Total Sessions',
    value: '248',
    change: '+12%',
    trend: 'up',
    icon: Video,
    color: 'primary',
  },
  {
    label: 'Active Trainers',
    value: '32',
    change: '+3',
    trend: 'up',
    icon: Users,
    color: 'cyan',
  },
  {
    label: 'Avg. Score',
    value: '87.4',
    change: '+2.1',
    trend: 'up',
    icon: TrendingUp,
    color: 'emerald',
  },
  {
    label: 'Hours Analyzed',
    value: '1,847',
    change: '+156',
    trend: 'up',
    icon: Clock,
    color: 'amber',
  },
]

const recentSessions = [
  {
    id: '1',
    trainer: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    title: 'Product Training Q4',
    score: 94,
    duration: '45 min',
    date: '2 hours ago',
    status: 'completed',
  },
  {
    id: '2',
    trainer: 'Michael Park',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    title: 'Sales Methodology',
    score: 88,
    duration: '32 min',
    date: '5 hours ago',
    status: 'completed',
  },
  {
    id: '3',
    trainer: 'Emily Rodriguez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    title: 'Customer Service Excellence',
    score: 91,
    duration: '55 min',
    date: 'Yesterday',
    status: 'completed',
  },
  {
    id: '4',
    trainer: 'David Kim',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    title: 'Leadership Workshop',
    score: 0,
    duration: '1 hour',
    date: 'Tomorrow, 2:00 PM',
    status: 'scheduled',
  },
]

const topTrainers = [
  { name: 'Sarah Chen', score: 94, sessions: 28, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { name: 'Emily Rodriguez', score: 91, sessions: 24, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  { name: 'Michael Park', score: 88, sessions: 31, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { name: 'Lisa Wang', score: 87, sessions: 19, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  { name: 'James Taylor', score: 85, sessions: 22, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
]

const upcomingSessions = [
  { trainer: 'David Kim', time: '2:00 PM', title: 'Leadership Workshop' },
  { trainer: 'Anna Lee', time: '4:30 PM', title: 'Team Building' },
  { trainer: 'Robert Chen', time: 'Tomorrow, 10:00 AM', title: 'Tech Onboarding' },
]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-6 lg:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0] || 'there'}
            </h1>
            <p className="text-muted-foreground">
              {"Here's what's happening with your training program today."}
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/evaluation">
              <Button className="bg-gradient-to-r from-primary to-accent glow-violet">
                <Play className="w-4 h-4 mr-2" />
                Start Evaluation
              </Button>
            </Link>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 group hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${stat.color}/10`}
              >
                <stat.icon className={`w-6 h-6 text-${stat.color}`} />
              </div>
              <Badge
                variant="secondary"
                className={stat.trend === 'up' ? 'text-emerald' : 'text-rose'}
              >
                {stat.change}
              </Badge>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Sessions</h2>
            <Link to="/reports">
              <Button variant="ghost" size="sm">
                View all
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {recentSessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition group cursor-pointer"
              >
                <Avatar className="w-12 h-12 border-2 border-background">
                  <AvatarImage src={session.avatar} alt={session.trainer} />
                  <AvatarFallback>{session.trainer.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium truncate">{session.title}</h3>
                    {session.status === 'scheduled' && (
                      <Badge variant="outline" className="text-xs">
                        Scheduled
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {session.trainer} &bull; {session.duration}
                  </p>
                </div>

                <div className="text-right">
                  {session.status === 'completed' ? (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gradient">
                        {session.score}
                      </span>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground">
                      Join
                    </Button>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{session.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Top Trainers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Top Trainers</h2>
              <BarChart3 className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {topTrainers.map((trainer, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-5 text-sm text-muted-foreground font-medium">
                    {i + 1}
                  </span>
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={trainer.avatar} alt={trainer.name} />
                    <AvatarFallback>{trainer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{trainer.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {trainer.sessions} sessions
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber fill-amber" />
                    <span className="text-sm font-semibold">{trainer.score}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/trainer-dna">
              <Button variant="ghost" className="w-full mt-4">
                View Trainer DNA
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </motion.div>

          {/* Upcoming Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Upcoming</h2>
              <Calendar className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {upcomingSessions.map((session, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30"
                >
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{session.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {session.trainer}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {session.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link to="/evaluation" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Play className="w-4 h-4 mr-2" />
                  Start New Evaluation
                </Button>
              </Link>
              <Link to="/reports" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Add New Trainer
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Performance Overview</h2>
            <p className="text-sm text-muted-foreground">
              Average scores across all trainers this month
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="text-primary">
              Week
            </Button>
            <Button variant="ghost" size="sm">
              Month
            </Button>
            <Button variant="ghost" size="sm">
              Year
            </Button>
          </div>
        </div>

        {/* Simple chart visualization */}
        <div className="space-y-6">
          {[
            { label: 'Clarity', value: 87, color: 'primary' },
            { label: 'Engagement', value: 82, color: 'cyan' },
            { label: 'Confidence', value: 91, color: 'emerald' },
            { label: 'Pacing', value: 78, color: 'amber' },
            { label: 'Interaction', value: 85, color: 'rose' },
          ].map((metric, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{metric.label}</span>
                <span className="text-sm text-muted-foreground">{metric.value}%</span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
