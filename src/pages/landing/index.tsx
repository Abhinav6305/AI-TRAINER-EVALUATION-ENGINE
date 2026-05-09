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
  CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BackgroundOrbs } from '@/components/ui-custom/background-orbs'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Real-time speech analysis, emotion detection, and confidence scoring powered by advanced AI.',
  },
  {
    icon: Mic,
    title: 'Voice Analytics',
    description: 'Analyze speech patterns, pacing, clarity, and engagement through voice recognition.',
  },
  {
    icon: LineChart,
    title: 'Trainer DNA',
    description: 'Unique visualization of trainer competencies with actionable improvement insights.',
  },
  {
    icon: Zap,
    title: 'Real-time Feedback',
    description: 'Get instant insights during live sessions with WebSocket-powered updates.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 compliant with end-to-end encryption for all your evaluation data.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Share reports, track progress, and collaborate with your training team.',
  },
]

const stats = [
  { value: '10K+', label: 'Trainers Evaluated' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '50M+', label: 'Minutes Analyzed' },
  { value: '500+', label: 'Organizations' },
]

const testimonials = [
  {
    quote: "AURA transformed how we evaluate our trainers. The insights are incredibly actionable.",
    author: 'Sarah Chen',
    role: 'Head of L&D, TechCorp',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    quote: "The real-time feedback during sessions has helped our trainers improve 40% faster.",
    author: 'Michael Park',
    role: 'Training Director, EduFirst',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    quote: "Finally, a platform that understands the nuances of effective training delivery.",
    author: 'Emily Rodriguez',
    role: 'CEO, LearnPro',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'Perfect for individual trainers',
    features: ['5 evaluations/month', 'Basic analytics', 'Email support', 'Report exports'],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/month',
    description: 'For training teams',
    features: ['Unlimited evaluations', 'Advanced AI insights', 'Priority support', 'Team collaboration', 'Custom reports', 'API access'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations',
    features: ['Everything in Pro', 'SSO integration', 'Dedicated support', 'Custom AI models', 'On-premise option', 'SLA guarantee'],
    cta: 'Contact Sales',
    popular: false,
  },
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-violet">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gradient">AURA</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">Features</a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition">Pricing</a>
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
              Powered by Advanced AI
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              <span className="text-balance">AI That Understands Teaching.</span>
              <br />
              <span className="text-gradient">Every Trainer Leaves a Learning Signature.</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
              AURA analyzes trainers in real-time with actionable coaching intelligence
              to improve teaching effectiveness and learner engagement.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent glow-violet text-lg px-8">
                  Start Free Trial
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
                      <div className="text-sm text-foreground/80">Excellent pacing...</div>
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
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to evaluate, analyze, and improve your training programs.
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
      <section id="pricing" className="py-20 px-4 bg-gradient-to-b from-transparent to-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Pricing</Badge>
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start free and scale as you grow. No hidden fees.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-2xl p-8 relative ${plan.popular ? 'ring-2 ring-primary glow-violet' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                    Most Popular
                  </Badge>
                )}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.popular ? 'bg-gradient-to-r from-primary to-accent' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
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
            <Badge className="mb-4 bg-emerald/10 text-emerald border-emerald/20">Testimonials</Badge>
            <h2 className="text-4xl font-bold mb-4">Loved by Training Teams</h2>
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
              <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Training?</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join forward-looking organizations using AURA to improve trainer effectiveness.
              </p>
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent glow-violet">
                  Start Your Free Trial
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
            <span className="font-semibold">AURA</span>
          </div>
          <div className="text-sm text-muted-foreground">
            2026 AURA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
