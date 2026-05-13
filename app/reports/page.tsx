"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/ui-custom/navbar";
import { BackgroundOrbs } from "@/components/ui-custom/background-orbs";
import { GlassCard } from "@/components/ui-custom/glass-card";
import {
  FileText,
  Download,
  Share2,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  Star,
  Sparkles,
  ChevronRight,
  Filter,
  Search,
  BarChart3,
  PieChart,
  Target,
  Award,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

type ReportItem = {
  id: number;
  title: string;
  type: string;
  date: string;
  trainer: string;
  score: number;
  trend: "up" | "down";
  status: string;
};

const defaultReports: ReportItem[] = [
  {
    id: 1,
    title: "Weekly Performance Summary",
    type: "Performance",
    date: "May 5, 2026",
    trainer: "Sarah Chen",
    score: 94,
    trend: "up",
    status: "completed",
  },
  {
    id: 2,
    title: "Engagement Deep Dive",
    type: "Analytics",
    date: "May 3, 2026",
    trainer: "Team Overview",
    score: 87,
    trend: "up",
    status: "completed",
  },
  {
    id: 3,
    title: "Monthly Trainer Comparison",
    type: "Comparison",
    date: "May 1, 2026",
    trainer: "All Trainers",
    score: 89,
    trend: "up",
    status: "completed",
  },
  {
    id: 4,
    title: "Session Quality Analysis",
    type: "Quality",
    date: "Apr 28, 2026",
    trainer: "Michael Park",
    score: 91,
    trend: "down",
    status: "completed",
  },
];

const reportInsights = [
  {
    icon: TrendingUp,
    title: "Engagement Up 12%",
    description: "Average engagement scores have increased significantly this month.",
    color: "emerald",
  },
  {
    icon: Star,
    title: "Top Performer",
    description: "Sarah Chen achieved highest scores across all metrics this week.",
    color: "amber",
  },
  {
    icon: Target,
    title: "Goal Achievement",
    description: "85% of trainers met or exceeded their monthly targets.",
    color: "violet",
  },
  {
    icon: Lightbulb,
    title: "Key Insight",
    description: "Interactive sessions show 23% higher retention rates.",
    color: "cyan",
  },
];

const recommendations = [
  {
    priority: "High",
    title: "Implement Visual Learning Aids",
    impact: "+15% engagement",
    description: "Adding diagrams and animations can significantly boost audience retention.",
  },
  {
    priority: "Medium",
    title: "Increase Q&A Sessions",
    impact: "+8% satisfaction",
    description: "Dedicated Q&A time correlates with higher satisfaction scores.",
  },
  {
    priority: "Medium",
    title: "Optimize Session Length",
    impact: "+12% completion",
    description: "45-minute sessions show optimal completion and attention rates.",
  },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [reports, setReports] = useState<ReportItem[]>(defaultReports);

  useEffect(() => {
    async function loadReports() {
      try {
        const response = await fetch("/api/reports");
        if (!response.ok) {
          throw new Error("Failed to load reports");
        }
        const data = await response.json();
        if (Array.isArray(data.reports)) {
          setReports(
            data.reports.map((report: any, index: number) => ({
              id: report.id ?? index + 1,
              title: report.title ?? "Report",
              type: report.type ?? "Analytics",
              date: report.date ?? new Date(report.createdAt ?? Date.now()).toLocaleDateString(),
              trainer: report.trainer ?? report.author ?? "Team Overview",
              score: report.overallScore ?? report.score ?? 0,
              trend: report.trend === "down" ? "down" : "up",
              status: report.status ?? "completed",
            }))
          );
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadReports();
  }, []);

  const filteredReports = reports.filter(
    (report) =>
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.trainer.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-3xl font-bold text-foreground">AI Reports</h1>
              </div>
              <p className="text-muted-foreground">
                AI-generated insights and actionable recommendations
              </p>
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet to-cyan text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              <Sparkles className="w-5 h-5" />
              Generate New Report
            </button>
          </motion.div>

          {/* AI Insights Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {reportInsights.map((insight, index) => {
              const colorMap: Record<string, string> = {
                emerald: "bg-emerald/20 text-emerald",
                amber: "bg-amber/20 text-amber",
                violet: "bg-violet/20 text-violet",
                cyan: "bg-cyan/20 text-cyan",
              };
              const Icon = insight.icon;
              return (
                <GlassCard
                  key={insight.title}
                  className="p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={`w-10 h-10 rounded-xl ${colorMap[insight.color]} flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </GlassCard>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Reports List */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-foreground">
                    Recent Reports
                  </h2>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search reports..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet/50 w-48"
                      />
                    </div>
                    <button className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredReports.map((report, index) => (
                    <motion.div
                      key={report.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      onClick={() => setSelectedReport(selectedReport === report.id ? null : report.id)}
                      className={`p-4 rounded-xl cursor-pointer transition-all ${
                        selectedReport === report.id
                          ? "bg-violet/10 border border-violet/30"
                          : "bg-muted/30 hover:bg-muted/50 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet/20 to-cyan/20 flex items-center justify-center">
                            {report.type === "Performance" && <BarChart3 className="w-6 h-6 text-violet" />}
                            {report.type === "Analytics" && <PieChart className="w-6 h-6 text-cyan" />}
                            {report.type === "Comparison" && <Target className="w-6 h-6 text-emerald" />}
                            {report.type === "Quality" && <Award className="w-6 h-6 text-amber" />}
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{report.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>{report.trainer}</span>
                              <span>-</span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {report.date}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className={`flex items-center gap-1 font-semibold ${
                              report.trend === "up" ? "text-emerald" : "text-rose"
                            }`}>
                              {report.trend === "up" ? (
                                <TrendingUp className="w-4 h-4" />
                              ) : (
                                <TrendingDown className="w-4 h-4" />
                              )}
                              {report.score}%
                            </div>
                            <span className="text-xs text-muted-foreground">Score</span>
                          </div>
                          <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${
                            selectedReport === report.id ? "rotate-90" : ""
                          }`} />
                        </div>
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {selectedReport === report.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="mt-4 pt-4 border-t border-border"
                          >
                            <div className="grid sm:grid-cols-3 gap-4 mb-4">
                              <div className="p-3 rounded-lg bg-muted/50">
                                <div className="text-xs text-muted-foreground mb-1">Engagement</div>
                                <div className="text-lg font-semibold text-foreground">87%</div>
                              </div>
                              <div className="p-3 rounded-lg bg-muted/50">
                                <div className="text-xs text-muted-foreground mb-1">Clarity</div>
                                <div className="text-lg font-semibold text-foreground">92%</div>
                              </div>
                              <div className="p-3 rounded-lg bg-muted/50">
                                <div className="text-xs text-muted-foreground mb-1">Confidence</div>
                                <div className="text-lg font-semibold text-foreground">89%</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet text-primary-foreground text-sm font-medium hover:bg-violet/90 transition-colors">
                                <FileText className="w-4 h-4" />
                                View Full Report
                              </button>
                              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 text-foreground text-sm font-medium hover:bg-muted transition-colors">
                                <Download className="w-4 h-4" />
                                Download
                              </button>
                              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 text-foreground text-sm font-medium hover:bg-muted transition-colors">
                                <Share2 className="w-4 h-4" />
                                Share
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* AI Recommendations */}
            <div>
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-violet" />
                  <h2 className="text-lg font-semibold text-foreground">
                    AI Recommendations
                  </h2>
                </div>

                <div className="space-y-4">
                  {recommendations.map((rec, index) => (
                    <motion.div
                      key={rec.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          rec.priority === "High"
                            ? "bg-rose/20 text-rose"
                            : "bg-amber/20 text-amber"
                        }`}>
                          {rec.priority}
                        </span>
                        <span className="text-xs font-medium text-emerald">
                          {rec.impact}
                        </span>
                      </div>
                      <h3 className="font-medium text-foreground mb-1">{rec.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {rec.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <button className="w-full mt-4 p-3 rounded-xl border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-violet/50 transition-colors">
                  View All Recommendations
                </button>
              </GlassCard>

              {/* Quick Stats */}
              <GlassCard className="p-6 mt-6" hover={false}>
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  This Month
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Reports Generated</span>
                    <span className="font-semibold text-foreground">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Sessions Analyzed</span>
                    <span className="font-semibold text-foreground">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Insights Delivered</span>
                    <span className="font-semibold text-foreground">89</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Goals Achieved</span>
                    <span className="font-semibold text-emerald flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      85%
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
