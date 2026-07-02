"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Code2, MessageSquare, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Suggestion {
  id: string;
  category: "coding" | "communication" | "general";
  title: string;
  content: string;
}

const DEFAULT_SUGGESTIONS: Suggestion[] = [
  {
    id: "1",
    category: "coding",
    title: "Optimize Time Complexity",
    content:
      "In your last Senior Frontend mock, nested array traversals reduced performance. Prefer hash map lookups to keep execution at O(N).",
  },
  {
    id: "2",
    category: "communication",
    title: "Structure via STAR Method",
    content:
      "When answering behavioral questions, make sure to detail the specific 'Result' and business metrics achieved. You currently spend too much time describing the 'Task'.",
  },
  {
    id: "3",
    category: "general",
    title: "Maintain Moderate Pacing",
    content:
      "Your speaking velocity during technical design questions averages 165 words per minute. Aiming for 140 WPM improves clarity and communication.",
  },
];

interface SuggestionsListProps {
  suggestions?: Suggestion[];
}

export function SuggestionsList({ suggestions = DEFAULT_SUGGESTIONS }: SuggestionsListProps) {
  const getCategoryMeta = (category: string) => {
    switch (category) {
      case "coding":
        return {
          icon: Code2,
          color: "text-blue-500 bg-blue-500/10 border-blue-500/15",
        };
      case "communication":
        return {
          icon: MessageSquare,
          color: "text-amber-500 bg-amber-500/10 border-amber-500/15",
        };
      default:
        return {
          icon: AlertCircle,
          color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/15",
        };
    }
  };

  return (
    <Card className="border-border/50 bg-card/60 flex h-full flex-col justify-between border shadow-sm backdrop-blur-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-foreground flex items-center space-x-2 text-sm font-semibold tracking-tight">
          <Sparkles className="text-primary h-4 w-4 shrink-0" />
          <span>AI Preparation Feedback</span>
        </CardTitle>
        <CardDescription className="text-xs">
          Tailored suggestions computed from recent mock interviews
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-2">
        {suggestions.map((item) => {
          const meta = getCategoryMeta(item.category);
          const Icon = meta.icon;

          return (
            <div
              key={item.id}
              className="border-border/40 hover:bg-muted/10 flex items-start space-x-3 rounded-xl border p-2.5 transition-colors"
            >
              <div className={cn("mt-0.5 shrink-0 rounded-lg border p-1.5", meta.color)}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1 overflow-hidden">
                <h4 className="text-foreground text-[11px] font-bold leading-none tracking-tight">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-pretty text-[11.5px] leading-relaxed">
                  {item.content}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
