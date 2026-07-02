"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 } as const}
      className="w-full"
    >
      <Card className="border-border/50 bg-card relative overflow-hidden border shadow-sm transition-shadow hover:shadow-md">
        {/* Glow decoration */}
        <div className="bg-primary/5 pointer-events-none absolute right-0 top-0 -mr-4 -mt-4 h-16 w-16 rounded-full blur-xl" />

        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
            {title}
          </CardTitle>
          <div className="bg-primary/5 text-primary border-primary/10 rounded-lg border p-2">
            <Icon className="h-4 w-4" />
          </div>
        </CardHeader>

        <CardContent className="space-y-1">
          <div className="font-heading text-foreground text-2xl font-bold tracking-tight">
            {value}
          </div>

          <div className="flex items-center space-x-1.5">
            {trend && (
              <span
                className={cn(
                  "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-wide",
                  trend.isPositive
                    ? "border border-emerald-500/15 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-destructive/10 text-destructive border-destructive/15 border"
                )}
              >
                {trend.value}
              </span>
            )}
            <p className="text-muted-foreground truncate text-[11px]">{description}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
