"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BackgroundOrbs } from "@/components/ui-custom/background-orbs";
import { GlassCard } from "@/components/ui-custom/glass-card";
import {
  Brain,
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  Phone,
  MessageSquare,
  Users,
  Settings,
  Maximize2,
  MoreVertical,
  Sparkles,
  Activity,
  Heart,
  Zap,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

// Simulated real-time data
const useRealtimeMetrics = () => {
  const [metrics, setMetrics] = useState({
    confidence: 87,
    engagement: 82,
    clarity: 91,
    pace: 78,
    emotion: "Enthusiastic",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        confidence: Math.max(60, Math.min(100, prev.confidence + (Math.random() - 0.5) * 8)),
        engagement: Math.max(60, Math.min(100, prev.engagement + (Math.random() - 0.5) * 6)),
        clarity: Math.max(60, Math.min(100, prev.clarity + (Math.random() - 0.5) * 4)),
        pace: Math.max(50, Math.min(100, prev.pace + (Math.random() - 0.5) * 10)),
        emotion: ["Enthusiastic", "Calm", "Engaging", "Focused"][Math.floor(Math.random() * 4)],
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return metrics;
};

const transcriptLines = [
  { time: "0:42", text: "So when we talk about state management in React..." },
  { time: "0:38", text: "...the key principle is to lift state up to the nearest common ancestor." },
  { time: "0:35", text: "This helps us avoid prop drilling and keeps our code maintainable." },
  { time: "0:30", text: "Let me show you an example of how this works in practice." },
  { time: "0:25", text: "Notice how the parent component holds the state..." },
];

export default function EvaluationPage() {
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [duration, setDuration] = useState(0);
  const [showOverlays, setShowOverlays] = useState(true);
  const metrics = useRealtimeMetrics();

  useEffect(() => {
    const timer = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald";
    if (score >= 70) return "text-amber";
    return "text-rose";
  };

  return (
    <div className="min-h-screen relative bg-foreground/[0.02]">
      <BackgroundOrbs />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
      >
        <div className="max-w-[1800px] mx-auto">
          <div className="glass-strong rounded-2xl px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground hidden sm:block">Lumina AI</span>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose live-pulse" />
                <span className="text-sm font-medium text-foreground">Live Session</span>
                <span className="text-sm text-muted-foreground">
                  {formatTime(duration)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowOverlays(!showOverlays)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showOverlays
                    ? "bg-violet/20 text-violet"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                AI Overlays
              </button>
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                <Users className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="pt-20 pb-24 px-4 min-h-screen flex items-center">
        <div className="max-w-[1800px] mx-auto w-full grid lg:grid-cols-4 gap-4">
          {/* Video Area */}
          <div className="lg:col-span-3 relative">
            <GlassCard className="aspect-video relative overflow-hidden" hover={false}>
              {/* Video placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center">
                {videoOn ? (
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet to-cyan mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary-foreground">SC</span>
                    </div>
                    <p className="text-lg font-medium text-foreground">Sarah Chen</p>
                    <p className="text-sm text-muted-foreground">Advanced React Patterns</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <VideoOff className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Camera is off</p>
                  </div>
                )}
              </div>

              {/* AI Overlays */}
              <AnimatePresence>
                {showOverlays && (
                  <>
                    {/* Top-left: Speech Analysis */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="absolute top-4 left-4 glass rounded-xl p-3 max-w-[200px]"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-cyan" />
                        <span className="text-xs font-medium text-foreground">Speech Analysis</span>
                      </div>
                      <div className="flex items-end gap-1 h-8">
                        {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-2 bg-gradient-to-t from-cyan to-cyan/60 rounded-full wave-bar"
                            style={{
                              animationDelay: `${i * 0.08}s`,
                              height: "100%",
                            }}
                          />
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>Clarity: {Math.round(metrics.clarity)}%</span>
                        <span>Pace: {Math.round(metrics.pace)}%</span>
                      </div>
                    </motion.div>

                    {/* Top-right: Confidence */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="absolute top-4 right-4 glass rounded-xl p-3"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-violet" />
                        <span className="text-xs font-medium text-foreground">Confidence</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="relative w-16 h-16">
                          <svg className="w-full h-full -rotate-90">
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="4"
                              className="text-muted/30"
                            />
                            <motion.circle
                              cx="32"
                              cy="32"
                              r="28"
                              fill="none"
                              stroke="url(#confidence-gradient)"
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeDasharray={176}
                              initial={{ strokeDashoffset: 176 }}
                              animate={{ strokeDashoffset: 176 - (metrics.confidence / 100) * 176 }}
                              transition={{ duration: 0.5 }}
                            />
                            <defs>
                              <linearGradient id="confidence-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="oklch(0.55 0.25 270)" />
                                <stop offset="100%" stopColor="oklch(0.7 0.15 200)" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className={`text-lg font-bold ${getScoreColor(metrics.confidence)}`}>
                              {Math.round(metrics.confidence)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Bottom-left: Emotion */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="absolute bottom-4 left-4 glass rounded-xl p-3"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Heart className="w-4 h-4 text-rose" />
                        <span className="text-xs font-medium text-foreground">Emotion</span>
                      </div>
                      <p className="text-lg font-semibold text-foreground">{metrics.emotion}</p>
                    </motion.div>

                    {/* Bottom-right: Engagement */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="absolute bottom-4 right-4 glass rounded-xl p-3"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-emerald" />
                        <span className="text-xs font-medium text-foreground">Engagement</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 rounded-full bg-muted/50 overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-emerald to-cyan rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${metrics.engagement}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                        <span className={`text-sm font-bold ${getScoreColor(metrics.engagement)}`}>
                          {Math.round(metrics.engagement)}%
                        </span>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* Fullscreen button */}
              <button className="absolute top-4 right-4 p-2 rounded-lg glass opacity-0 hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-foreground" />
              </button>
            </GlassCard>

            {/* Self video (small) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute bottom-4 right-4 w-40 aspect-video glass rounded-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-foreground/10 flex items-center justify-center">
                <span className="text-sm font-medium text-muted-foreground">You</span>
              </div>
            </motion.div>
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            {/* AI Insights */}
            <GlassCard className="p-4" hover={false}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-violet" />
                <span className="text-sm font-semibold text-foreground">AI Insights</span>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-emerald/10 border border-emerald/20">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-emerald">Great Pace</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Speaking pace is optimal for comprehension
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-amber/10 border border-amber/20">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-amber">Suggestion</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Add more visual examples to increase engagement
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Live Transcript */}
            <GlassCard className="p-4" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan" />
                  <span className="text-sm font-semibold text-foreground">Live Transcript</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald live-pulse" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </div>
              <div className="space-y-3 max-h-[200px] overflow-y-auto">
                {transcriptLines.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-xs"
                  >
                    <span className="text-muted-foreground font-mono">{line.time}</span>
                    <p className="text-foreground mt-0.5 leading-relaxed">{line.text}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Session Info */}
            <GlassCard className="p-4" hover={false}>
              <div className="text-xs text-muted-foreground mb-2">Session ID</div>
              <div className="font-mono text-sm text-foreground mb-3">LUM-2024-0842</div>
              <div className="text-xs text-muted-foreground mb-2">Topic</div>
              <div className="text-sm font-medium text-foreground">Advanced React Patterns</div>
            </GlassCard>
          </div>
        </div>
      </main>

      {/* Control Bar */}
      <motion.footer
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 px-4 py-4"
      >
        <div className="max-w-2xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-4 flex items-center justify-center gap-3">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`p-4 rounded-xl transition-colors ${
                micOn
                  ? "bg-muted/50 text-foreground hover:bg-muted"
                  : "bg-rose/20 text-rose hover:bg-rose/30"
              }`}
            >
              {micOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
            </button>
            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`p-4 rounded-xl transition-colors ${
                videoOn
                  ? "bg-muted/50 text-foreground hover:bg-muted"
                  : "bg-rose/20 text-rose hover:bg-rose/30"
              }`}
            >
              {videoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </button>
            <button className="p-4 rounded-xl bg-muted/50 text-foreground hover:bg-muted transition-colors">
              <MonitorUp className="w-6 h-6" />
            </button>
            <button className="p-4 rounded-xl bg-muted/50 text-foreground hover:bg-muted transition-colors">
              <MoreVertical className="w-6 h-6" />
            </button>
            <div className="w-px h-8 bg-border mx-2" />
            <Link
              href="/dashboard"
              className="px-6 py-4 rounded-xl bg-rose text-primary-foreground font-medium hover:bg-rose/90 transition-colors flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              End Session
            </Link>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
