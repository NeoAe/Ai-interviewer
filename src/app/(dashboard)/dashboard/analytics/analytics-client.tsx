"use client";

import * as React from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  BarChart3,
  Calendar,
  Sparkles,
  Award,
  Zap,
  Target,
  ArrowUpRight,
} from "lucide-react";

// Mock datasets for analytics widgets
const PERFORMANCE_HISTORY = [
  { date: "May 10", score: 62, confidence: 55, grammar: 68, technical: 60 },
  { date: "May 24", score: 68, confidence: 60, grammar: 72, technical: 65 },
  { date: "Jun 08", score: 72, confidence: 70, grammar: 80, technical: 70 },
  { date: "Jun 22", score: 82, confidence: 78, grammar: 85, technical: 80 },
  { date: "Jun 28", score: 76, confidence: 72, grammar: 84, technical: 75 },
  { date: "Jul 01", score: 88, confidence: 80, grammar: 92, technical: 85 },
];

const WEEKLY_ACTIVITY = [
  { day: "Mon", count: 1 },
  { day: "Tue", count: 3 },
  { day: "Wed", count: 2 },
  { day: "Thu", count: 4 },
  { day: "Fri", count: 1 },
  { day: "Sat", count: 0 },
  { day: "Sun", count: 2 },
];

const MONTHLY_PROGRESS = [
  { month: "Jan", count: 2 },
  { month: "Feb", count: 4 },
  { month: "Mar", count: 3 },
  { month: "Apr", count: 7 },
  { month: "May", count: 9 },
  { month: "Jun", count: 12 },
];

const SKILL_GROWTH = [
  { subject: "Technical", value: 85, fullMark: 100 },
  { subject: "Communication", value: 80, fullMark: 100 },
  { subject: "Grammar", value: 92, fullMark: 100 },
  { subject: "Confidence", value: 78, fullMark: 100 },
  { subject: "Problem Solving", value: 84, fullMark: 100 },
];

const TOP_SKILLS = [
  { name: "React 19 / Hooks", score: 92, category: "Strong" },
  { name: "Next.js conventions", score: 88, category: "Strong" },
  { name: "TypeScript typings", score: 85, category: "Strong" },
  { name: "Database Normalization", score: 74, category: "Moderate" },
];

const WEAK_SKILLS = [
  { name: "Caching Layers", score: 55, category: "Weak" },
  { name: "System Design", score: 58, category: "Weak" },
  { name: "PostgreSQL Indexing", score: 68, category: "Weak" },
];

export function AnalyticsClient() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const handle = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="bg-muted/40 h-10 w-48 animate-pulse rounded-lg" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-muted/20 h-32 animate-pulse rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="bg-muted/20 h-[350px] animate-pulse rounded-xl lg:col-span-2" />
          <div className="bg-muted/20 h-[350px] animate-pulse rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in space-y-8 duration-300">
      {/* Top Banner Details */}
      <div className="bg-card border-border/50 flex flex-col justify-between gap-4 rounded-xl border p-6 shadow-sm md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <BarChart3 className="text-primary h-5 w-5" />
            <h1 className="text-foreground text-xl font-extrabold tracking-tight">
              Performance Analytics
            </h1>
          </div>
          <p className="text-muted-foreground text-xs">
            Monitor mock score progress, vocal confidence logs, and key dimensional growth tracks.
          </p>
        </div>
      </div>

      {/* Grid 1: Analytics Dimensions Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Metric 1 */}
        <Card className="border-border/50 bg-card flex items-center space-x-4 border p-4 shadow-sm">
          <div className="bg-primary/10 text-primary rounded p-2.5">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
              Average score
            </div>
            <div className="text-foreground text-lg font-black">80.6 / 100</div>
          </div>
        </Card>

        {/* Metric 2 */}
        <Card className="border-border/50 bg-card flex items-center space-x-4 border p-4 shadow-sm">
          <div className="rounded bg-emerald-500/10 p-2.5 text-emerald-600 dark:text-emerald-400">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
              Sessions Done
            </div>
            <div className="text-foreground text-lg font-black">37 Practiced</div>
          </div>
        </Card>

        {/* Metric 3 */}
        <Card className="border-border/50 bg-card flex items-center space-x-4 border p-4 shadow-sm">
          <div className="rounded bg-violet-500/10 p-2.5 text-violet-600 dark:text-violet-400">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
              Primary Skill Focus
            </div>
            <div className="text-foreground text-lg font-black">Frontend TS</div>
          </div>
        </Card>

        {/* Metric 4 */}
        <Card className="border-border/50 bg-card flex items-center space-x-4 border p-4 shadow-sm">
          <div className="rounded bg-blue-500/10 p-2.5 text-blue-600 dark:text-blue-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
              Weekly Growth
            </div>
            <div className="text-foreground text-lg font-black">+12.4% Rate</div>
          </div>
        </Card>
      </div>

      {/* Grid 2: Core Performance History & Skill Area */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Performance & Confidence over Time (Col 1-2) */}
        <Card className="border-border/50 bg-card flex h-[380px] flex-col justify-between border shadow-sm lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="text-primary h-4 w-4" />
              Performance & Confidence Trend
            </CardTitle>
            <CardDescription className="text-[10px]">
              Vocal delivery vs technical answers rating scores.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[250px] w-full flex-1 p-4 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={PERFORMANCE_HISTORY}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="confidenceColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-emerald-500)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-emerald-500)" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
                <XAxis
                  dataKey="date"
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <YAxis
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border) / 0.5)",
                    borderRadius: "8px",
                    fontSize: "11px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Overall Grade"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#scoreColor)"
                />
                <Area
                  type="monotone"
                  dataKey="confidence"
                  name="Vocal Confidence"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#confidenceColor)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radar Skill Growth Dimension */}
        <Card className="border-border/50 bg-card flex h-[380px] flex-col justify-between border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <Target className="text-primary h-4 w-4" />
              Aggregate Skill Growth
            </CardTitle>
            <CardDescription className="text-[10px]">
              Average score ratings across standard assessment vectors.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-[250px] w-full flex-1 items-center justify-center p-2">
            <ResponsiveContainer width="100%" height="90%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_GROWTH}>
                <PolarGrid className="stroke-border/50" />
                <PolarAngleAxis dataKey="subject" className="font-mono text-[9px]" />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  className="font-mono text-[8px]"
                  strokeOpacity={0.2}
                />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Grid 3: Weekly Activity & Monthly progress */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Weekly Activity (Bar) */}
        <Card className="border-border/50 bg-card flex h-[340px] flex-col justify-between border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <Calendar className="text-primary h-4 w-4" />
              Weekly Session Frequency
            </CardTitle>
            <CardDescription className="text-[10px]">
              Mock interview session attempts per day of week.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[220px] w-full flex-1 p-4 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={WEEKLY_ACTIVITY}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
                <XAxis
                  dataKey="day"
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <YAxis
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border) / 0.5)",
                    borderRadius: "8px",
                    fontSize: "11px",
                  }}
                />
                <Bar dataKey="count" name="Sessions" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly progress */}
        <Card className="border-border/50 bg-card flex h-[340px] flex-col justify-between border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="text-primary h-4 w-4" />
              Monthly Progress Flow
            </CardTitle>
            <CardDescription className="text-[10px]">
              Total practice interviews completed per month.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[220px] w-full flex-1 p-4 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={MONTHLY_PROGRESS}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
                <XAxis
                  dataKey="month"
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <YAxis
                  className="font-mono text-[10px]"
                  stroke="currentColor"
                  strokeOpacity={0.3}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border) / 0.5)",
                    borderRadius: "8px",
                    fontSize: "11px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  name="Total Completed"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Grid 4: Weak vs Strong Skills list card */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Strong Skills */}
        <Card className="border-border/50 bg-card border shadow-sm">
          <CardHeader className="border-border/10 border-b bg-emerald-500/5 pb-2">
            <CardTitle className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-4 w-4" />
              Strong Skills Core
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {TOP_SKILLS.map((skill, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>{skill.name}</span>
                  <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                    {skill.score}%
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weak Skills */}
        <Card className="border-border/50 bg-card border shadow-sm">
          <CardHeader className="border-border/10 bg-destructive/5 border-b pb-2">
            <CardTitle className="text-destructive flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <Target className="h-4 w-4" />
              Skills Requiring Focus
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {WEAK_SKILLS.map((skill, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>{skill.name}</span>
                  <span className="text-destructive">{skill.score}%</span>
                </div>
                <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                  <div
                    className="h-full rounded-full bg-rose-500"
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
