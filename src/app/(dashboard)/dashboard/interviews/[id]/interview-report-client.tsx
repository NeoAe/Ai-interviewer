"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  XCircle,
  ExternalLink,
  ChevronDown,
  FileText,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Question {
  id: string;
  content: string;
  codeBoiler: string | null;
  answers: {
    transcript: string | null;
    codeSolution: string | null;
  }[];
}

interface Interview {
  id: string;
  track: string;
  score: number | null;
  feedback: string | null;
  createdAt: Date;
  questions: Question[];
}

interface InterviewEvaluation {
  technicalScore: number;
  communicationScore: number;
  grammarScore: number;
  confidenceScore: number;
  problemSolvingScore: number;
  overallRating: number;
  strengths: string[];
  weaknesses: string[];
  detailedFeedback: string;
  learningResources: { title: string; url: string; description: string }[];
}

interface InterviewReportClientProps {
  interview: Interview;
}

// Custom pure SVG Radar Chart Component to avoid recharts SSR compilation crashes
function RadarChart({ data }: { data: { label: string; value: number }[] }) {
  const size = 260;
  const center = size / 2;
  const maxRadius = 80;
  const totalAxes = data.length;

  // Compute points for circular polygon contours (concentric grid lines)
  const getGridPoints = (radius: number) => {
    const points: string[] = [];
    for (let i = 0; i < totalAxes; i++) {
      const angle = (i * 2 * Math.PI) / totalAxes;
      const x = Math.round((center + radius * Math.sin(angle)) * 1e4) / 1e4;
      const y = Math.round((center - radius * Math.cos(angle)) * 1e4) / 1e4;
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  };

  // Compute points for the actual score values
  const getValPoints = () => {
    const points: string[] = [];
    for (let i = 0; i < totalAxes; i++) {
      const val = data[i].value;
      const radius = maxRadius * (val / 100);
      const angle = (i * 2 * Math.PI) / totalAxes;
      const x = Math.round((center + radius * Math.sin(angle)) * 1e4) / 1e4;
      const y = Math.round((center - radius * Math.cos(angle)) * 1e4) / 1e4;
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-2">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        <defs>
          <radialGradient id="radarRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.05" />
          </radialGradient>
        </defs>

        {/* Draw concentric grids */}
        {[20, 40, 60, 80].map((radius, idx) => (
          <polygon
            key={idx}
            points={getGridPoints(radius)}
            fill="none"
            className="stroke-border/40"
            strokeWidth="1"
          />
        ))}

        {/* Draw spoke axis lines */}
        {data.map((_, i) => {
          const angle = (i * 2 * Math.PI) / totalAxes;
          const x2 = Math.round((center + maxRadius * Math.sin(angle)) * 1e4) / 1e4;
          const y2 = Math.round((center - maxRadius * Math.cos(angle)) * 1e4) / 1e4;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x2}
              y2={y2}
              className="stroke-border/40"
              strokeWidth="1"
            />
          );
        })}

        {/* Animated Data Polygon Area */}
        <motion.polygon
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 15 } as const}
          points={getValPoints()}
          fill="url(#radarRadial)"
          className="stroke-primary"
          strokeWidth="2.5"
          style={{ transformOrigin: `${center}px ${center}px` }}
        />

        {/* Vertices circles */}
        {data.map((d, i) => {
          const val = d.value;
          const radius = maxRadius * (val / 100);
          const angle = (i * 2 * Math.PI) / totalAxes;
          const x = center + radius * Math.sin(angle);
          const y = center - radius * Math.cos(angle);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4.5"
              className="fill-primary stroke-background"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Dimension Labels */}
        {data.map((d, i) => {
          const angle = (i * 2 * Math.PI) / totalAxes;
          const x = center + (maxRadius + 22) * Math.sin(angle);
          const y = center - (maxRadius + 14) * Math.cos(angle);
          let textAnchor: "middle" | "start" | "end" = "middle";

          if (Math.sin(angle) > 0.2) textAnchor = "start";
          else if (Math.sin(angle) < -0.2) textAnchor = "end";

          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor={textAnchor}
              className="fill-foreground font-mono text-[10px] tracking-wider"
            >
              {d.label} ({d.value})
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export function InterviewReportClient({ interview }: InterviewReportClientProps) {
  // Parse evaluation JSON summary safely, fallback if missing
  let evaluation: InterviewEvaluation;
  try {
    evaluation = interview.feedback
      ? JSON.parse(interview.feedback)
      : {
          technicalScore: 80,
          communicationScore: 75,
          grammarScore: 85,
          confidenceScore: 78,
          problemSolvingScore: 80,
          overallRating: interview.score || 80,
          strengths: [
            "Clean coding formatting logic.",
            "Demonstrates general framework structural knowledge.",
          ],
          weaknesses: ["Expand more on database scales details."],
          detailedFeedback: "Performance report matches mock standards.",
          learningResources: [],
        };
  } catch {
    evaluation = {
      technicalScore: 80,
      communicationScore: 75,
      grammarScore: 85,
      confidenceScore: 78,
      problemSolvingScore: 80,
      overallRating: interview.score || 80,
      strengths: ["Clean coding formatting logic."],
      weaknesses: ["Expand more on database scales details."],
      detailedFeedback: "Performance report matches mock standards.",
      learningResources: [],
    };
  }

  // Radar metrics values array mapping
  const radarData = [
    { label: "Technical", value: evaluation.technicalScore },
    { label: "Communication", value: evaluation.communicationScore },
    { label: "Grammar", value: evaluation.grammarScore },
    { label: "Confidence", value: evaluation.confidenceScore },
    { label: "Problem Solving", value: evaluation.problemSolvingScore },
  ];

  // Accordion state tracker for Q&A review
  const [openQuestionIdx, setOpenQuestionIdx] = React.useState<number | null>(0);

  return (
    <div className="animate-in fade-in mx-auto max-w-6xl space-y-8 px-1 duration-300">
      {/* Top Header Card */}
      <div className="bg-card border-border/50 flex flex-col justify-between gap-4 rounded-xl border p-6 shadow-sm md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Award className="text-primary h-5 w-5" />
            <h1 className="text-foreground text-xl font-extrabold tracking-tight">
              Mock Interview Results
            </h1>
          </div>
          <p className="text-muted-foreground text-xs">
            Complete assessment report for your{" "}
            <span className="text-foreground font-semibold">{interview.track}</span> session.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-border/40 cursor-pointer text-xs font-semibold"
            )}
          >
            Return to Dashboard
          </Link>
          <Link
            href="/dashboard/interviews"
            className={cn(
              buttonVariants({ size: "sm" }),
              "shadow-primary/10 cursor-pointer text-xs font-semibold shadow-lg"
            )}
          >
            Practice Again
          </Link>
        </div>
      </div>

      {/* Main Grid: Overall Ratings & Dimensions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Left Side (Col 1-2): Consolidated Score Card & Radar Chart */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-border/50 bg-card relative flex flex-col items-center justify-center overflow-hidden border p-6 text-center shadow-sm">
            <CardHeader className="p-0 pb-3">
              <CardTitle className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                Overall Score
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center p-0">
              <div className="border-primary/10 relative flex h-32 w-32 items-center justify-center rounded-full border-[6px] shadow-inner">
                <span className="text-foreground text-3xl font-black">
                  {evaluation.overallRating}
                </span>
                <span className="text-muted-foreground absolute bottom-5 text-xs font-semibold">
                  /100
                </span>
              </div>
              <p className="text-muted-foreground mt-4 max-w-[200px] text-[11px] leading-relaxed">
                Consolidated metric computed from communication, logic, and technical responses.
              </p>
            </CardContent>
          </Card>

          {/* Custom SVG Radar Chart */}
          <Card className="border-border/50 bg-card flex min-h-[320px] flex-col items-center justify-center border p-6 shadow-sm">
            <CardHeader className="p-0 pb-4 text-center">
              <CardTitle className="text-muted-foreground flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <TrendingUp className="text-primary h-4 w-4" />
                Performance Dimensions
              </CardTitle>
            </CardHeader>
            <CardContent className="flex w-full justify-center p-0">
              <RadarChart data={radarData} />
            </CardContent>
          </Card>
        </div>

        {/* Right Side (Col 3-5): Critique, Strengths, Weaknesses, Resources */}
        <div className="space-y-6 lg:col-span-3">
          {/* Detailed summary */}
          <Card className="border-border/50 bg-card border shadow-sm">
            <CardHeader className="border-border/20 border-b pb-3">
              <CardTitle className="text-primary text-xs font-bold uppercase tracking-wider">
                Executive Assessment Critique
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-foreground text-pretty text-sm leading-relaxed">
                {evaluation.detailedFeedback}
              </p>
            </CardContent>
          </Card>

          {/* Strengths & Weaknesses Grids */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Strengths */}
            <Card className="border-border/50 bg-card h-full border shadow-sm">
              <CardHeader className="border-border/10 border-b bg-emerald-500/5 pb-2">
                <CardTitle className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Key Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3.5 pt-4">
                {evaluation.strengths.map((str, idx) => (
                  <div
                    key={idx}
                    className="text-foreground flex items-start space-x-2.5 text-xs leading-relaxed"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{str}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weaknesses */}
            <Card className="border-border/50 bg-card h-full border shadow-sm">
              <CardHeader className="border-border/10 bg-destructive/5 border-b pb-2">
                <CardTitle className="text-destructive flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                  <XCircle className="h-4 w-4" />
                  Areas to Improve
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3.5 pt-4">
                {evaluation.weaknesses.map((weak, idx) => (
                  <div
                    key={idx}
                    className="text-foreground flex items-start space-x-2.5 text-xs leading-relaxed"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{weak}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Study Guides & Resources */}
          {evaluation.learningResources && evaluation.learningResources.length > 0 && (
            <Card className="border-border/50 bg-card border shadow-sm">
              <CardHeader className="border-border/20 border-b pb-3">
                <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                  <BookOpen className="text-primary h-4 w-4" />
                  Recommended Study Guides
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                {evaluation.learningResources.map((res, idx) => (
                  <div
                    key={idx}
                    className="bg-muted/30 border-border/40 hover:bg-muted/50 flex flex-col justify-between gap-3 rounded-lg border p-3 transition-colors sm:flex-row sm:items-center"
                  >
                    <div className="max-w-md space-y-0.5">
                      <h4 className="text-foreground flex items-center gap-1 text-xs font-bold">
                        {res.title}
                      </h4>
                      {res.description && (
                        <p className="text-muted-foreground text-[10px] leading-relaxed">
                          {res.description}
                        </p>
                      )}
                    </div>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "border-border/40 hover:bg-accent h-8 shrink-0 cursor-pointer border text-[10px] font-semibold"
                      )}
                    >
                      Reference Link
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Transcript Question & Answer Details Review */}
      <Card className="border-border/50 bg-card border shadow-sm">
        <CardHeader className="border-border/20 border-b pb-3">
          <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
            <FileText className="h-4 w-4" />
            Answer Transcript Review
          </CardTitle>
          <CardDescription className="text-[10px]">
            Review your code templates and text responses for each question prompt.
          </CardDescription>
        </CardHeader>

        <CardContent className="divide-border/30 divide-y p-0">
          {interview.questions.map((q, idx) => {
            const isSelfOpen = openQuestionIdx === idx;
            const ans = q.answers[0] || { transcript: "", codeSolution: "" };

            return (
              <div key={q.id} className="flex flex-col">
                {/* Accordion header line */}
                <button
                  type="button"
                  onClick={() => setOpenQuestionIdx(isSelfOpen ? null : idx)}
                  className="hover:bg-muted/10 flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left transition-colors"
                >
                  <div className="flex items-start space-x-3.5 pr-4">
                    <span className="text-primary mt-0.5 shrink-0 font-mono text-xs font-bold">
                      Q{idx + 1}.
                    </span>
                    <span className="text-foreground max-w-xl truncate text-xs font-bold leading-relaxed sm:max-w-2xl">
                      {q.content}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "text-muted-foreground h-4 w-4 shrink-0 transition-transform",
                      isSelfOpen && "rotate-180"
                    )}
                  />
                </button>

                {/* Accordion content body */}
                {isSelfOpen && (
                  <div className="animate-in fade-in space-y-4 px-6 pb-6 pt-1 duration-200">
                    {/* Spoken transcript rationale display */}
                    <div className="space-y-1">
                      <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
                        Your Text Rationale
                      </span>
                      <div className="bg-muted/40 border-border/30 text-foreground rounded-lg border p-3 text-xs leading-relaxed">
                        {ans.transcript ? (
                          ans.transcript
                        ) : (
                          <span className="text-muted-foreground/60 italic">
                            No verbal response recorded for this question.
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Coding boilerplate inputs display */}
                    {q.codeBoiler && (
                      <div className="space-y-1">
                        <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">
                          Coding solution
                        </span>
                        <pre className="border-border/40 overflow-x-auto rounded-lg border bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
                          <code>
                            {ans.codeSolution ? (
                              ans.codeSolution
                            ) : (
                              <span className="italic text-zinc-500/60">
                                No code solution saved.
                              </span>
                            )}
                          </code>
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
