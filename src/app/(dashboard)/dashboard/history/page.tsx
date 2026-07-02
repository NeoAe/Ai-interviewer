import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Calendar, Video } from "lucide-react";

const HISTORY_ITEMS = [
  {
    role: "Senior Frontend Engineer",
    date: "July 01, 2026",
    duration: "45 mins",
    score: "88/100",
    summary:
      "Excellent code structuring. Soft skills are concise, but could benefit from structured STAR metric summaries in conflict scenarios.",
  },
  {
    role: "Backend Node.js Developer",
    date: "June 28, 2026",
    duration: "30 mins",
    score: "76/100",
    summary:
      "Great Postgres index designs, but struggled with explain plans. Soft skills were clear but needed a brief summary.",
  },
  {
    role: "Fullstack React/Rails Engineer",
    date: "June 22, 2026",
    duration: "50 mins",
    score: "82/100",
    summary:
      "Strong state organization, backend rails setup was flawless. Minor typescript warnings detected in edge scenarios.",
  },
];

export default function HistoryPage() {
  return (
    <div className="animate-in fade-in space-y-8 duration-300">
      <div>
        <h1 className="font-heading text-foreground text-3xl font-bold tracking-tight">
          History & Feedback
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Review detailed diagnostic feedback, recordings, and code sandbox snapshots from past mock
          interviews.
        </p>
      </div>

      <div className="space-y-4">
        {HISTORY_ITEMS.map((item, idx) => (
          <Card
            key={idx}
            className="border-border/50 bg-card border transition-shadow hover:shadow-sm"
          >
            <CardContent className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center">
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-2.5">
                  <div className="bg-primary/5 text-primary border-primary/10 rounded border p-1.5">
                    <Video className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-foreground text-base font-bold">{item.role}</h3>
                </div>
                <div className="text-muted-foreground flex items-center space-x-4 text-xs">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                  <span>•</span>
                  <span>{item.duration}</span>
                </div>
                <p className="text-muted-foreground mt-2 max-w-2xl text-xs leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="border-border/40 flex shrink-0 items-center justify-between gap-6 border-t pt-4 md:justify-end md:border-t-0 md:pt-0">
                <div className="text-left md:text-right">
                  <div className="text-muted-foreground text-xs">Score</div>
                  <div className="text-foreground text-lg font-extrabold">{item.score}</div>
                </div>
                <Button size="xs" variant="outline" className="h-9 px-3">
                  <span>Diagnostic Report</span>
                  <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
