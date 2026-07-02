import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Video, Code2, BrainCircuit, Clock } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ScoreMeter } from "@/components/dashboard/score-meter";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { SuggestionsList } from "@/components/dashboard/suggestions-list";
import { RecentInterviews } from "@/components/dashboard/recent-interviews";
import type { ReactNode } from "react";

export default async function DashboardOverviewPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const fullName = user.user_metadata?.full_name ?? "User";

  const stats: Array<{
    title: string;
    value: string;
    description: string;
    icon: ReactNode;
    trend: { value: string; isPositive: boolean };
  }> = [
    {
      title: "Total Interviews",
      value: "12",
      description: "Completed practice sessions",
      icon: <Video className="h-4 w-4" />,
      trend: { value: "+2", isPositive: true },
    },
    {
      title: "Coding Accuracy",
      value: "84%",
      description: "Syntax and complexity score",
      icon: <Code2 className="h-4 w-4" />,
      trend: { value: "+4.2%", isPositive: true },
    },
    {
      title: "Communication",
      value: "78%",
      description: "Behavioral structure index",
      icon: <BrainCircuit className="h-4 w-4" />,
      trend: { value: "+1.5%", isPositive: true },
    },
    {
      title: "Practice Time",
      value: "18.5h",
      description: "Total duration in simulator",
      icon: <Clock className="h-4 w-4" />,
      trend: { value: "+3h", isPositive: true },
    },
  ];

  return (
    <div className="animate-in fade-in space-y-8 duration-500">
      {/* Welcome Banner / Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="space-y-1">
          <h1 className="font-heading text-foreground text-3xl font-bold tracking-tight">
            Welcome back, {fullName}!
          </h1>
          <p className="text-muted-foreground text-sm">
            Here is an overview of your interview preparation analytics and recent sessions.
          </p>
        </div>

        <Link
          href="/dashboard/interviews"
          className={cn(
            buttonVariants({ size: "sm" }),
            "shadow-primary/10 flex w-full cursor-pointer items-center justify-center shadow-lg md:w-auto"
          )}
        >
          <Video className="mr-2 h-4 w-4" />
          Start Mock Interview
        </Link>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatsCard
            key={i}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Progress SVG Line Chart (Left Column) */}
        <div className="lg:col-span-2">
          <ProgressChart />
        </div>

        {/* Score circular meter & AI Suggestions list (Right Column) */}
        <div className="flex flex-col gap-6">
          <div className="flex-1">
            <ScoreMeter score={80} />
          </div>
          <div className="flex-1">
            <SuggestionsList />
          </div>
        </div>
      </div>

      {/* Bottom Layout: Recent Interview Lists */}
      <RecentInterviews />
    </div>
  );
}
