"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Calendar } from "lucide-react";

interface DataPoint {
  label: string;
  score: number;
}

interface ProgressChartProps {
  data?: DataPoint[];
  title?: string;
  description?: string;
}

const DEFAULT_DATA: DataPoint[] = [
  { label: "Mon", score: 65 },
  { label: "Tue", score: 70 },
  { label: "Wed", score: 68 },
  { label: "Thu", score: 78 },
  { label: "Fri", score: 82 },
  { label: "Sat", score: 80 },
  { label: "Sun", score: 88 },
];

export function ProgressChart({
  data = DEFAULT_DATA,
  title = "Accuracy Over Time",
  description = "Detailed progress analytics from your daily mock interviews",
}: ProgressChartProps) {
  const [activePoint, setActivePoint] = React.useState<number | null>(null);

  // SVG grid settings
  const width = 500;
  const height = 200;
  const paddingX = 40;
  const paddingY = 25;

  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Compute coordinate mappings
  const points = data.map((d, index) => {
    const x = paddingX + (index * chartWidth) / (data.length - 1);
    const y = height - paddingY - (d.score / 100) * chartHeight;
    return { x, y, score: d.score, label: d.label };
  });

  // Construct path strings
  const linePath = points.reduce((path, p, index) => {
    return path + `${index === 0 ? "M" : "L"} ${p.x} ${p.y}`;
  }, "");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`
      : "";

  return (
    <Card className="border-border/50 bg-card/60 flex h-full flex-col justify-between border shadow-sm backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-foreground flex items-center space-x-2 text-sm font-semibold tracking-tight">
            <LineChart className="text-primary h-4 w-4 shrink-0" />
            <span>{title}</span>
          </CardTitle>
          <CardDescription className="text-xs">{description}</CardDescription>
        </div>

        <div className="text-muted-foreground bg-muted/40 border-border/30 flex items-center space-x-1 rounded-full border px-2.5 py-1 text-xs">
          <Calendar className="h-3 w-3 shrink-0" />
          <span>Last 7 Days</span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-end pb-4">
        {/* SVG Drawing Layer */}
        <div className="relative h-48 w-full select-none">
          <svg className="h-full w-full overflow-visible" viewBox={`0 0 ${width} ${height}`}>
            <defs>
              {/* Glow filter */}
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>

              {/* Gradient fill */}
              <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-primary, hsl(262.1 83.3% 57.8%))"
                  stopOpacity="0.25"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-primary, hsl(262.1 83.3% 57.8%))"
                  stopOpacity="0.00"
                />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            {[0, 25, 50, 75, 100].map((level, i) => {
              const y = height - paddingY - (level / 100) * chartHeight;
              return (
                <g key={i} className="opacity-45 dark:opacity-25">
                  <line
                    x1={paddingX}
                    y1={y}
                    x2={width - paddingX}
                    y2={y}
                    className="stroke-border"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingX - 10}
                    y={y + 3}
                    className="fill-muted-foreground text-right text-[9px] font-medium"
                    textAnchor="end"
                  >
                    {level}%
                  </text>
                </g>
              );
            })}

            {/* Area Path representation */}
            {areaPath && <path d={areaPath} fill="url(#area-gradient)" />}

            {/* Line Path representation with Framer Motion draw */}
            {linePath && (
              <motion.path
                d={linePath}
                className="stroke-primary fill-none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                filter="url(#glow)"
              />
            )}

            {/* Interactive Data Node Points */}
            {points.map((p, index) => (
              <g
                key={index}
                className="cursor-pointer"
                onMouseEnter={() => setActivePoint(index)}
                onMouseLeave={() => setActivePoint(null)}
              >
                {/* Bigger transparent hover trigger */}
                <circle cx={p.x} cy={p.y} r="12" className="fill-transparent" />

                {/* Node stroke ring */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="5"
                  className="fill-background stroke-primary"
                  strokeWidth="2.5"
                />

                {/* Animated active focus ring */}
                {activePoint === index && (
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="8"
                    className="fill-primary/20 stroke-primary/30"
                    strokeWidth="1.5"
                    layoutId="activeCircle"
                  />
                )}
              </g>
            ))}

            {/* X-axis labels */}
            {points.map((p, index) => (
              <text
                key={index}
                x={p.x}
                y={height - paddingY + 18}
                className="fill-muted-foreground text-center text-[10px] font-semibold"
                textAnchor="middle"
              >
                {p.label}
              </text>
            ))}
          </svg>

          {/* Absolute interactive floating HTML Tooltip */}
          {activePoint !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="bg-popover text-popover-foreground border-border pointer-events-none absolute rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold shadow-lg"
              style={{
                left: `${(points[activePoint].x / width) * 100}%`,
                top: `${(points[activePoint].y / height) * 100 - 24}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="flex items-center space-x-1.5">
                <span className="text-muted-foreground">{points[activePoint].label}:</span>
                <span className="text-primary font-bold">
                  {points[activePoint].score}% Accuracy
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
