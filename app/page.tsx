"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundOrbs } from "@/components/ui-custom/background-orbs";
import {
  Brain,
  Sparkles,
  BarChart3,
  Video,
  Dna,
  ArrowRight,
  CheckCircle2,
  Play,
  Users,
  TrendingUp,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Live AI Evaluation",
    description: "Real-time analysis of trainer sessions with instant feedback on engagement, clarity, and delivery.",
  },
  {
    icon: Dna,
    title: "Trainer DNA Analytics",
    description: "Deep behavioral profiling that maps unique teaching patterns and identifies growth opportunities.",
  },
  {
    icon: BarChart3,
    title: "Intelligent Reports",
    description: "AI-generated insights and actionable recommendations to elevate training effectiveness.",
  },
  {
    icon: Sparkles,
    title: "Emotion Detection",
    description: "Advanced sentiment analysis that captures audience engagement and emotional response.",
  },
];

const stats = [
  { value: "98%", label: "Accuracy Rate" },
  { value: "10K+", label: "Sessions Analyzed" },
  { value: "500+", label: "Trainers Empowered" },
  { value: "45%", label: "Performance Boost" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg text-foreground">Lumina AI</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </Link>
              <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className="px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-violet to-cyan text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <Sparkles className="w-4 h-4 text-violet" />
              <span className="text-sm font-medium text-foreground">Next-Gen AI Training Intelligence</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-balance mb-6"
            >
              Unlock the Power of{" "}
              <span className="text-gradient">AI-Driven</span>{" "}
              Trainer Evaluation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty"
            >
              Transform how you assess and develop trainers with real-time AI analysis, 
              deep behavioral insights, and actionable recommendations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium bg-gradient-to-r from-violet to-cyan text-primary-foreground rounded-2xl hover:opacity-90 transition-opacity shadow-lg glow-violet"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium glass rounded-2xl hover:bg-card transition-colors">
                <Play className="w-5 h-5 text-violet" />
                Watch Demo
              </button>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-20 relative"
          >
            <div className="glass-strong rounded-3xl p-2 max-w-5xl mx-auto overflow-hidden">
              <div className="bg-gradient-to-br from-muted/50 to-muted rounded-2xl aspect-video flex items-center justify-center relative overflow-hidden">
                {/* Mock dashboard preview */}
                <div className="absolute inset-4 grid grid-cols-3 gap-4 opacity-80">
                  <div className="col-span-2 glass rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 rounded-full bg-emerald live-pulse" />
                      <span className="text-sm font-medium text-foreground">Live Session</span>
                    </div>
                    <div className="h-32 bg-gradient-to-r from-violet/20 to-cyan/20 rounded-lg flex items-end justify-around p-4">
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="w-2 bg-gradient-to-t from-violet to-cyan rounded-full wave-bar"
                          style={{
                            height: `${30 + Math.random() * 70}%`,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="glass rounded-xl p-4 h-24">
                      <div className="text-xs text-muted-foreground mb-2">Confidence</div>
                      <div className="text-2xl font-bold text-gradient">94%</div>
                    </div>
                    <div className="glass rounded-xl p-4 h-24">
                      <div className="text-xs text-muted-foreground mb-2">Engagement</div>
                      <div className="text-2xl font-bold text-gradient">87%</div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </div>
            
            {/* Floating badges */}
            <motion.div
              className="absolute -left-4 top-1/3 glass-strong rounded-2xl px-4 py-3 hidden lg:flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">+45%</div>
                <div className="text-xs text-muted-foreground">Performance</div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-4 top-1/4 glass-strong rounded-2xl px-4 py-3 hidden lg:flex items-center gap-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <div className="w-10 h-10 rounded-xl bg-violet/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-violet" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">10K+</div>
                <div className="text-xs text-muted-foreground">Sessions</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4 text-foreground"
            >
              Intelligent Features for{" "}
              <span className="text-gradient">Modern Training</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Leverage cutting-edge AI to transform trainer development and create exceptional learning experiences.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-strong rounded-3xl p-8 hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet/20 to-cyan/20 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-violet" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet via-cyan to-emerald" />
            
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Ready to Transform Your Training?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Join hundreds of organizations already using Lumina AI to elevate their training programs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium bg-gradient-to-r from-violet to-cyan text-primary-foreground rounded-2xl hover:opacity-90 transition-opacity"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald" />
                14-day free trial
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-medium text-foreground">Lumina AI</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Built with AI for the future of education
          </div>
        </div>
      </footer>
    </div>
  );
}
