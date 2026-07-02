"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Settings,
  Flame,
  Award,
  Sparkles,
  ShieldCheck,
  Moon,
  Sun,
  Laptop,
  CheckCircle,
} from "lucide-react";

interface SettingsClientProps {
  initialProfile: {
    fullName: string;
    email: string;
    track: string;
    difficulty: string;
  };
}

export function SettingsClient({ initialProfile }: SettingsClientProps) {
  const { theme, setTheme } = useTheme();
  const [profile, setProfile] = React.useState(initialProfile);
  const [isSaved, setIsSaved] = React.useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="animate-in fade-in mx-auto max-w-4xl space-y-8 px-1 duration-300">
      {/* Top Banner Details */}
      <div className="bg-card border-border/50 flex flex-col justify-between gap-4 rounded-xl border p-6 shadow-sm md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Settings className="text-primary h-5 w-5" />
            <h1 className="text-foreground text-xl font-extrabold tracking-tight">
              Account & Profile Settings
            </h1>
          </div>
          <p className="text-muted-foreground text-xs">
            Manage your personal credentials, target interview paths, and display achievements.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Side: Gamification Streak, Badges & Certificates */}
        <div className="space-y-6 lg:col-span-1">
          {/* Interview Streak */}
          <Card className="border-border/50 bg-card overflow-hidden border shadow-sm">
            <CardHeader className="border-border/10 border-b bg-amber-500/5 pb-3">
              <CardTitle className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Flame className="h-4.5 w-4.5 fill-amber-500 stroke-amber-600" />
                Active Streak
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 text-center">
              <div className="text-foreground text-4xl font-black">5 Days</div>
              <p className="text-muted-foreground mt-1 text-[10px]">
                Keep practicing daily to build your interview momentum.
              </p>
            </CardContent>
          </Card>

          {/* Badges unlocked */}
          <Card className="border-border/50 bg-card border shadow-sm">
            <CardHeader className="border-border/10 border-b pb-3">
              <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <Award className="h-4.5 w-4.5 text-primary" />
                Unlocked Badges
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex items-center space-x-3">
                <div className="rounded border border-emerald-500/20 bg-emerald-500/10 p-1.5 text-emerald-600">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-foreground text-xs font-bold">Star Speaker</h4>
                  <p className="text-muted-foreground text-[9px]">
                    Excellent communication scores.
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="rounded border border-blue-500/20 bg-blue-500/10 p-1.5 text-blue-600">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-foreground text-xs font-bold">React Specialist</h4>
                  <p className="text-muted-foreground text-[9px]">
                    Perfect scores on state questions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Profile settings, theme & controls */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile Form */}
          <Card className="border-border/50 bg-card border shadow-sm">
            <CardHeader className="border-border/20 border-b pb-3">
              <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <User className="text-primary h-4 w-4" />
                Personal Profile Details
              </CardTitle>
            </CardHeader>
            <form onSubmit={handleSave}>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <Label htmlFor="fullName" className="text-xs font-semibold">
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="focus:ring-primary text-xs focus:ring-1"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-xs font-semibold">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      disabled
                      value={profile.email}
                      className="bg-muted/30 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <Label htmlFor="track" className="text-xs font-semibold">
                      Target Engineering Path
                    </Label>
                    <Input
                      id="track"
                      value={profile.track}
                      onChange={(e) => setProfile({ ...profile, track: e.target.value })}
                      className="focus:ring-primary text-xs focus:ring-1"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="difficulty" className="text-xs font-semibold">
                      Difficulty Tier
                    </Label>
                    <Input
                      id="difficulty"
                      value={profile.difficulty}
                      onChange={(e) => setProfile({ ...profile, difficulty: e.target.value })}
                      className="focus:ring-primary text-xs focus:ring-1"
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-border/20 bg-muted/10 flex items-center justify-between border-t px-6 py-3">
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {isSaved && (
                    <>
                      <CheckCircle className="h-3.5 w-3.5" />
                      Settings successfully updated
                    </>
                  )}
                </span>
                <Button
                  type="submit"
                  size="sm"
                  className="shadow-primary/10 text-xs font-semibold shadow-md"
                >
                  Save Changes
                </Button>
              </CardFooter>
            </form>
          </Card>

          {/* Theme custom settings */}
          <Card className="border-border/50 bg-card border shadow-sm">
            <CardHeader className="border-border/20 border-b pb-3">
              <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <Moon className="text-primary h-4 w-4" />
                Display & Theme Mode
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <h4 className="text-foreground font-bold">Select System Theme</h4>
                  <p className="text-muted-foreground text-[10px]">
                    Toggle light and dark mode preferences.
                  </p>
                </div>
                <div className="border-border/50 bg-muted/40 flex space-x-1 rounded-lg border p-0.5">
                  <Button
                    variant={theme === "light" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setTheme("light")}
                    className="h-8 w-8 cursor-pointer"
                    aria-label="Light Mode"
                  >
                    <Sun className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={theme === "dark" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setTheme("dark")}
                    className="h-8 w-8 cursor-pointer"
                    aria-label="Dark Mode"
                  >
                    <Moon className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={theme === "system" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setTheme("system")}
                    className="h-8 w-8 cursor-pointer"
                    aria-label="System Mode"
                  >
                    <Laptop className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
