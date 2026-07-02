"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, TrendingUp } from "lucide-react";

interface ScoreMeterProps {
  score: number;
  label?: string;
  subtitle?: string;
}

export function ScoreMeter({
  score,
  label = "Average Score",
  subtitle = "Ready for target roles",
}: ScoreMeterProps) {
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="border-border/50 bg-card/60 relative flex h-full flex-col justify-between overflow-hidden border shadow-sm backdrop-blur-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-foreground flex items-center space-x-2 text-sm font-semibold tracking-tight">
          <Award className="text-primary h-4 w-4 shrink-0" />
          <span>{label}</span>
        </CardTitle>
        <CardDescription className="text-xs">{subtitle}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-center space-y-4 py-6">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* Radial Track SVG */}
          <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 120 120">
            {/* Background ring */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-border/40 fill-none"
              strokeWidth={strokeWidth}
            />
            {/* Animated foreground ring */}
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-primary fill-none"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>

          {/* Absolute Central Score Indicator */}
          <div className="absolute flex flex-col items-center justify-center">
            <span className="font-heading text-foreground text-3xl font-extrabold tracking-tight">
              {score}
            </span>
            <span className="text-muted-foreground mt-0.5 text-[10px] font-bold uppercase tracking-wider">
              out of 100
            </span>
          </div>
        </div>

        {/* Footer dynamic trend info */}
        <div className="flex items-center space-x-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>+4.2% improvement this week</span>
        </div>
      </CardContent>
    </Card>
  );
}
