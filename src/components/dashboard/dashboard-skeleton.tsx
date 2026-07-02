import * as React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* Welcome Banner Skeleton */}
      <div className="space-y-2">
        <div className="bg-muted/60 h-9 w-64 rounded" />
        <div className="bg-muted/40 h-4 w-96 rounded" />
      </div>

      {/* Stats Cards Skeleton Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-border/40 bg-card/60 border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="bg-muted/60 h-4 w-24 rounded" />
              <div className="bg-muted/60 h-4 w-4 rounded-full" />
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="bg-muted/60 h-8 w-16 rounded" />
              <div className="bg-muted/40 h-3 w-32 rounded" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Progress Chart Skeleton */}
        <Card className="border-border/40 bg-card/60 border lg:col-span-2">
          <CardHeader className="space-y-1">
            <div className="bg-muted/60 h-5 w-40 rounded" />
            <div className="bg-muted/40 h-3 w-60 rounded" />
          </CardHeader>
          <CardContent className="flex h-80 items-end justify-between gap-4 pt-4">
            {[40, 75, 55, 90, 60, 80, 45].map((height, i) => (
              <div
                key={i}
                className="bg-muted/30 w-full rounded-t"
                style={{
                  height: `${height}%`,
                }}
              />
            ))}
          </CardContent>
        </Card>

        {/* Right Column: Score Meter & Suggestions Skeleton */}
        <div className="space-y-6">
          {/* Average Score Meter Skeleton */}
          <Card className="border-border/40 bg-card/60 border">
            <CardHeader className="pb-2">
              <div className="bg-muted/60 h-5 w-32 rounded" />
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 py-6">
              <div className="border-muted/50 bg-muted/10 relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-dashed" />
              <div className="bg-muted/60 h-4 w-40 rounded" />
            </CardContent>
          </Card>

          {/* AI Suggestions Skeleton */}
          <Card className="border-border/40 bg-card/60 border">
            <CardHeader className="pb-2">
              <div className="bg-muted/60 h-5 w-32 rounded" />
            </CardHeader>
            <CardContent className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="border-border/30 flex items-start gap-3 border-b p-2">
                  <div className="bg-muted/60 mt-0.5 h-4 w-4 shrink-0 rounded-full" />
                  <div className="w-full space-y-1.5">
                    <div className="bg-muted/60 h-3.5 w-1/3 rounded" />
                    <div className="bg-muted/40 h-3 w-5/6 rounded" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Table: Recent Sessions Skeleton */}
      <Card className="border-border/40 bg-card/60 border">
        <CardHeader className="pb-2">
          <div className="bg-muted/60 h-5 w-44 rounded" />
        </CardHeader>
        <CardContent className="space-y-3 py-4">
          <div className="bg-muted/50 h-4 w-full rounded" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="border-border/25 flex items-center justify-between border-t py-3"
            >
              <div className="space-y-1">
                <div className="bg-muted/60 h-4 w-48 rounded" />
                <div className="bg-muted/45 h-3 w-24 rounded" />
              </div>
              <div className="flex gap-4">
                <div className="bg-muted/55 h-4 w-12 rounded" />
                <div className="bg-muted/60 h-4 w-16 rounded" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
