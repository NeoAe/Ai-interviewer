"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Video, Clock, ChevronRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface Session {
  id: string;
  role: string;
  date: string;
  duration: string;
  score: string;
  status: string;
  color: string;
}

const DEFAULT_SESSIONS: Session[] = [
  {
    id: "1",
    role: "Senior Frontend Engineer",
    date: "July 01, 2026",
    duration: "45 mins",
    score: "88/100",
    status: "Excellent",
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    id: "2",
    role: "Backend Node.js Developer",
    date: "June 28, 2026",
    duration: "30 mins",
    score: "76/100",
    status: "Good",
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    id: "3",
    role: "Fullstack React/Rails Engineer",
    date: "June 22, 2026",
    duration: "50 mins",
    score: "82/100",
    status: "Excellent",
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
];

interface RecentInterviewsProps {
  sessions?: Session[];
}

export function RecentInterviews({ sessions = DEFAULT_SESSIONS }: RecentInterviewsProps) {
  return (
    <Card className="border-border/50 bg-card/60 border shadow-sm backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-foreground flex items-center space-x-2 text-sm font-semibold tracking-tight">
            <Video className="text-primary h-4 w-4 shrink-0" />
            <span>Recent Interview Sessions</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Your completed mock practice histories
          </CardDescription>
        </div>

        <Link
          href="/dashboard/history"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "hover:bg-accent border-border/40 shrink-0 border px-3 text-xs"
          )}
        >
          View all sessions
        </Link>
      </CardHeader>

      <CardContent className="divide-border/30 divide-y">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="hover:bg-muted/5 group flex flex-col justify-between gap-4 rounded-lg px-2 py-4 transition-colors first:pt-2 last:pb-2 sm:flex-row sm:items-center"
          >
            {/* Left: Role and Metadata */}
            <div className="space-y-1">
              <h4 className="text-foreground group-hover:text-primary text-sm font-bold leading-none tracking-tight transition-colors">
                {session.role}
              </h4>

              <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium">
                <span className="flex items-center">
                  <Calendar className="text-muted-foreground/60 mr-1 h-3.5 w-3.5 shrink-0" />
                  {session.date}
                </span>
                <span className="flex items-center">
                  <Clock className="text-muted-foreground/60 mr-1 h-3.5 w-3.5 shrink-0" />
                  {session.duration}
                </span>
              </div>
            </div>

            {/* Right: Score, status, and view action */}
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <div className="flex items-center space-x-2.5">
                {/* Score */}
                <div className="text-right">
                  <span className="text-foreground text-sm font-extrabold">{session.score}</span>
                  <p className="text-muted-foreground text-[10px] font-semibold leading-none">
                    Score
                  </p>
                </div>

                {/* Status tag */}
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                    session.color
                  )}
                >
                  {session.status}
                </span>
              </div>

              {/* View Action Link */}
              <Link
                href={`/dashboard/interviews/${session.id}`}
                className="hover:bg-primary/10 hover:text-primary text-muted-foreground rounded-lg p-1.5 transition-colors"
              >
                <ChevronRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
