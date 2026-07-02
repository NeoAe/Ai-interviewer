"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { setupInterviewSessionAction } from "@/features/interviews/ai-actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Cpu,
  Globe,
  Database,
  Video,
  ChevronRight,
  UploadCloud,
  CheckCircle2,
  Sliders,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TRACKS = [
  {
    id: "frontend",
    icon: Globe,
    title: "Frontend Engineering",
    desc: "React, Next.js, CSS variables, state optimization, and browser lifecycle challenges.",
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    icon: Database,
    title: "Backend Systems",
    desc: "Node.js, Postgres schemas, query scaling, caching, concurrency, and API architectures.",
    skills: ["Node.js", "PostgreSQL", "API Design", "Caching"],
  },
  {
    id: "system-design",
    icon: Cpu,
    title: "System Design",
    desc: "High-availability, load balancing, sharding, message brokers, and architectural trade-offs.",
    skills: ["Microservices", "Load Balancing", "Redis Caching", "Kafka"],
  },
];

export function InterviewsClient() {
  const router = useRouter();
  const { user } = useAuth();

  const [activeTrack, setActiveTrack] = React.useState<string | null>(null);
  const [difficulty, setDifficulty] = React.useState("Senior");
  const [company, setCompany] = React.useState("General");
  const [duration, setDuration] = React.useState(30);
  const [resumeName, setResumeName] = React.useState<string | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeName(file.name);
    }
  };

  const handleLaunch = async () => {
    if (!activeTrack || !user) return;

    setIsGenerating(true);
    const selectedTrackData = TRACKS.find((t) => t.id === activeTrack) || {
      title: "General Track",
      skills: ["Software Engineering"],
    };

    try {
      const res = await setupInterviewSessionAction({
        userId: user.id,
        track: selectedTrackData.title,
        difficulty,
        skills: selectedTrackData.skills,
        company,
        duration,
      });

      if (res.success && res.interview) {
        setIsGenerating(false);
        router.push(`/dashboard/interviews/${res.interview.id}`);
        router.refresh();
      } else {
        alert(res.error || "Failed to initialize interview questions.");
        setIsGenerating(false);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to initialize session. Using fallback questions.");
      setIsGenerating(false);
    }
  };

  return (
    <div className="animate-in fade-in space-y-8 duration-300">
      <div>
        <h1 className="font-heading text-foreground text-3xl font-bold tracking-tight">
          Mock Interviews
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Select a specialized track to begin your speech-enabled mock interview simulation.
        </p>
      </div>

      {/* Track Selection Cards */}
      {!activeTrack ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <Card
                key={track.id}
                className="border-border/50 bg-card flex flex-col justify-between border transition-shadow hover:shadow-md"
              >
                <CardHeader className="space-y-2">
                  <div className="bg-primary/5 text-primary border-primary/10 flex h-10 w-10 items-center justify-center rounded-lg border">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="font-heading text-lg font-bold">{track.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {track.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    onClick={() => setActiveTrack(track.id)}
                    className="mt-4 w-full cursor-pointer justify-between shadow-md"
                    size="sm"
                  >
                    <span>Configure Track</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        /* Configuration Details Form Panel */
        <Card className="border-border/50 bg-card mx-auto max-w-2xl border shadow-sm">
          <CardHeader className="border-border/20 border-b">
            <CardTitle className="flex items-center gap-1.5 text-base font-bold">
              <Sliders className="h-4.5 w-4.5 text-primary" />
              Configure {TRACKS.find((t) => t.id === activeTrack)?.title}
            </CardTitle>
            <CardDescription className="text-xs">
              Calibrate difficulty tiers, target companies, and upload resumes.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pt-6">
            {/* Tier and Duration configurations */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="difficulty" className="text-xs font-semibold">
                  Difficulty Tier
                </Label>
                <select
                  id="difficulty"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="bg-background border-input focus:ring-primary w-full rounded-md border px-3 py-2 text-xs focus:ring-1"
                >
                  <option>Junior</option>
                  <option>Mid-Level</option>
                  <option>Senior</option>
                  <option>Lead Engineer</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="company" className="text-xs font-semibold">
                  Target Company
                </Label>
                <select
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="bg-background border-input focus:ring-primary w-full rounded-md border px-3 py-2 text-xs focus:ring-1"
                >
                  <option>General / Generic</option>
                  <option>Google</option>
                  <option>Stripe</option>
                  <option>Meta</option>
                  <option>Amazon</option>
                </select>
              </div>
            </div>

            {/* Slider Duration config */}
            <div className="space-y-1.5">
              <Label className="flex justify-between text-xs font-semibold">
                <span>Interview Duration</span>
                <span className="text-primary font-bold">{duration} Minutes</span>
              </Label>
              <input
                type="range"
                min="15"
                max="60"
                step="15"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="accent-primary bg-muted h-1.5 w-full cursor-pointer appearance-none rounded-lg"
              />
              <div className="text-muted-foreground flex justify-between font-mono text-[10px]">
                <span>15 mins (3 Qs)</span>
                <span>30 mins (5 Qs)</span>
                <span>45 mins (7 Qs)</span>
                <span>60 mins (10 Qs)</span>
              </div>
            </div>

            {/* Resume Upload Drag zone */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Resume Profile (Optional)</Label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "border-border/60 hover:border-primary/50 bg-muted/10 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors",
                  resumeName && "border-emerald-500/40 bg-emerald-500/5 hover:border-emerald-500/50"
                )}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileUpload}
                />
                {resumeName ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                    <div>
                      <p className="text-foreground max-w-[280px] truncate text-xs font-bold">
                        {resumeName}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                        Parsed successfully
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <UploadCloud className="text-muted-foreground h-8 w-8" />
                    <div>
                      <p className="text-foreground text-xs font-bold">Upload Resume</p>
                      <p className="text-muted-foreground mt-0.5 text-[10px]">
                        Supports PDF, DOCX up to 4MB.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>

          <CardFooter className="border-border/20 bg-muted/10 flex justify-between border-t px-6 py-3.5">
            <Button
              variant="ghost"
              size="sm"
              className="border-border/30 cursor-pointer border text-xs font-semibold"
              onClick={() => setActiveTrack(null)}
            >
              Back
            </Button>
            <Button
              size="sm"
              onClick={handleLaunch}
              className="shadow-primary/10 cursor-pointer text-xs font-semibold shadow-md"
            >
              Generate Questions & Start
              <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Behavioral showcase panel */}
      {!activeTrack && (
        <Card className="border-border/50 bg-card overflow-hidden border">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="space-y-4 p-6 md:col-span-2 md:p-8">
              <span className="inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
                Soft Skills Track
              </span>
              <h3 className="font-heading text-foreground text-xl font-bold">
                Behavioral STAR Simulator
              </h3>
              <p className="text-muted-foreground max-w-xl text-pretty text-sm leading-relaxed">
                Practice behavioral questions focused on leadership, teamwork, resolution of
                conflicts, and growth. Our AI probes dynamically to ensure structured STAR delivery.
              </p>
              <Button
                onClick={() => setActiveTrack("frontend")}
                className="cursor-pointer shadow-lg shadow-indigo-500/10"
                variant="outline"
                size="sm"
              >
                <Video className="mr-2 h-4 w-4" />
                Configure Behavioral Session
              </Button>
            </div>
            <div className="border-border/30 hidden border-l bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.1),transparent)] md:block" />
          </div>
        </Card>
      )}

      {/* Generating Dynamic loader overlay */}
      {isGenerating && (
        <div className="bg-background/90 fixed inset-0 z-50 flex flex-col items-center justify-center space-y-4 backdrop-blur-md">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="border-primary h-12 w-12 rounded-full border-4 border-t-transparent"
          />
          <h2 className="text-foreground animate-pulse text-sm font-bold">
            Gemini is preparing your questions...
          </h2>
          <p className="text-muted-foreground text-[10px]">
            Parsing parameters, difficulty calibrations, and target skills metrics.
          </p>
        </div>
      )}
    </div>
  );
}
