import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Play,
  ArrowRight,
  Brain,
  LineChart,
  Mic,
  Shield,
  Zap,
  Users,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BackgroundOrbs } from '@/components/ui-custom/background-orbs'

const features = [
  {
    icon: Brain,
    title: 'AI Evaluation Engine',
    description: 'Combines speech, NLP, voice tone, emotion, and engagement signals into one trainer performance profile.',
  },
  {
    icon: Mic,
    title: 'Speech & Voice Analytics',
    description: 'Tracks clarity, filler words, speaking speed, pause patterns, confidence, and energy throughout a session.',
  },
  {
    icon: LineChart,
    title: 'Trainer DNA',
    description: 'Visualizes confidence, clarity, empathy, interaction, adaptability, technical depth, and classroom energy.',
  },
  {
    icon: Zap,
    title: 'Live AI Recommendations',
    description: 'Surfaces coaching suggestions while the session is happening, from pacing changes to interaction prompts.',
  },
  {
    icon: Shield,
    title: 'Bias-Resistant Reporting',
    description: 'Moves beyond manual forms with consistent scoring, clear evidence, and downloadable performance reports.',
  },
  {
    icon: Users,
    title: 'Education & Corporate Ready',
    description: 'Built for colleges, coaching institutes, HR teams, EdTech platforms, and enterprise training programs.',
  },
]

const stats = [
  { value: '8', label: 'DNA Traits' },
  { value: '6', label: 'AI Signals' },
  { value: 'Live', label: 'Insight Mode' },
  { value: 'PDF', label: 'Reports' },
]

const testimonials = [
  {
    quote: "The AI report gave our trainers specific coaching points instead of another vague feedback form.",
    author: 'Sarah Chen',
    role: 'Head of L&D, TechCorp',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    quote: "Trainer DNA made strengths and weak spots instantly visible for every instructor review.",
    author: 'Michael Park',
    role: 'Training Director, EduFirst',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    quote: "The live transcript, confidence score, and engagement stream make classroom observation much sharper.",
    author: 'Emily Rodriguez',
    role: 'CEO, LearnPro',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
]

const demoFlow = [
  'Open the trainer evaluation workspace',
  'Upload or start a live session',
  'AI reads speech, tone, emotion, and engagement signals',
  'Trainer DNA and recommendations are generated',
  'Download the performance report',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <BackgroundOrbs />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
            <img src="/visionix-logo.png" alt="Visionix" className="w-10 h-10" />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">Features</a>
              <a href="#demo-flow" className="text-sm text-muted-foreground hover:text-foreground transition">Demo Flow</a>
              <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition">Testimonials</a>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-gradient-to-r from-primary to-accent">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Trainer Evaluation Engine
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              <span className="text-balance">Evaluate Trainers With AI Intelligence.</span>
              <br />
              <span className="text-gradient">Turn Every Session Into a Growth Roadmap.</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
              A futuristic analysis platform for educators, mentors, and corporate instructors.
              Measure communication, confidence, engagement, teaching style, and classroom interaction from one intelligent dashboard.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent glow-violet text-lg px-8">
                  Launch Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative"
          >
            <div className="glass-strong rounded-3xl p-2 shadow-2xl max-w-5xl mx-auto">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-secondary/50 to-muted/30 flex items-center justify-center overflow-hidden relative">
                {/* Mock Dashboard Preview */}
                <div className="absolute inset-4 grid grid-cols-3 gap-4">
                  {/* Left Panel */}
                  <div className="col-span-2 glass rounded-xl p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-accent/30" />
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-foreground/10 rounded" />
                        <div className="h-3 w-24 bg-foreground/5 rounded" />
                      </div>
                    </div>
                    {/* Waveform */}
                    <div className="h-20 flex items-end justify-center gap-1">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 bg-gradient-to-t from-primary to-accent rounded-full"
                          animate={{
                            height: [20, 40 + Math.random() * 40, 20],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.02,
                          }}
                          style={{ height: 20 + Math.random() * 40 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right Panel */}
                  <div className="space-y-4">
                    <div className="glass rounded-xl p-4 space-y-2">
                      <div className="text-xs text-muted-foreground">Confidence</div>
                      <div className="text-2xl font-bold text-gradient">94%</div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          animate={{ width: ['0%', '94%'] }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                    </div>
                    <div className="glass rounded-xl p-4 space-y-2">
                      <div className="text-xs text-muted-foreground">Engagement</div>
                      <div className="text-2xl font-bold text-cyan">87%</div>
                    </div>
                    <div className="glass rounded-xl p-4 space-y-2">
                      <div className="text-xs text-muted-foreground">AI Insight</div>
                      <div className="text-sm text-foreground/80">Increase learner questions...</div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  className="absolute -top-4 -right-4 glass-strong rounded-xl px-4 py-2 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                    <span className="text-sm font-medium">Live Analysis</span>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 glass-strong rounded-xl px-4 py-2 shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">AI Processing</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Features</Badge>
              <h2 className="text-4xl font-bold mb-4">Complete AI Evaluation Modules</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
              Speech recognition, voice analysis, facial confidence cues, engagement monitoring,
              AI recommendations, and report generation in one cohesive experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="demo-flow" className="py-20 px-4 bg-gradient-to-b from-transparent to-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Demo Flow</Badge>
            <h2 className="text-4xl font-bold mb-4">From Session To Smart Report</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A clear end-to-end path for hackathon demos, product walkthroughs, and stakeholder reviews.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {demoFlow.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 relative"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold mb-4">
                  {i + 1}
                </div>
                <p className="font-medium leading-snug">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-emerald/10 text-emerald border-emerald/20">Use Cases</Badge>
            <h2 className="text-4xl font-bold mb-4">Built For Real Training Environments</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber text-amber" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6">{`"${testimonial.quote}"`}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-10 h-10 rounded-full bg-secondary"
                  />
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">Ready To Analyze A Trainer Session?</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Open the dashboard, start an evaluation, watch live AI signals appear, and generate a trainer growth report.
              </p>
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent glow-violet">
                  Start Evaluation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">Visionix Evaluator</span>
          </div>
          <div className="text-sm text-muted-foreground">
            2026 AI-Powered Trainer Evaluation Engine. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
