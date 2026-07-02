"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mic, Volume2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarVisualizerProps {
  state?: "listening" | "speaking" | "thinking";
  className?: string;
}

export function AvatarVisualizer({ state = "listening", className }: AvatarVisualizerProps) {
  const getVisuals = () => {
    switch (state) {
      case "speaking":
        return {
          icon: Volume2,
          color: "text-violet-500 border-violet-500/30 bg-violet-500/10",
          ringColor: "bg-violet-500/5",
          pulseDuration: 1.2,
          pulseScale: 1.35,
          text: "AI Speaking",
        };
      case "thinking":
        return {
          icon: Cpu,
          color: "text-blue-500 border-blue-500/30 bg-blue-500/10",
          ringColor: "bg-blue-500/5",
          pulseDuration: 2.0,
          pulseScale: 1.2,
          text: "AI Thinking",
        };
      default:
        return {
          icon: Mic,
          color: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
          ringColor: "bg-emerald-500/5",
          pulseDuration: 1.6,
          pulseScale: 1.4,
          text: "Listening",
        };
    }
  };

  const current = getVisuals();
  const Icon = current.icon;

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-4", className)}>
      <div className="relative flex h-40 w-40 items-center justify-center">
        {/* Pulsing wave ring 1 */}
        <motion.div
          key={`${state}-ring1`}
          initial={{ scale: 0.9, opacity: 0.5 }}
          animate={{ scale: current.pulseScale, opacity: 0 }}
          transition={{
            repeat: Infinity,
            duration: current.pulseDuration,
            ease: "easeOut",
          }}
          className={cn(
            "border-primary/20 absolute inset-0 rounded-full border",
            current.ringColor
          )}
        />

        {/* Pulsing wave ring 2 */}
        <motion.div
          key={`${state}-ring2`}
          initial={{ scale: 0.9, opacity: 0.7 }}
          animate={{ scale: current.pulseScale * 1.15, opacity: 0 }}
          transition={{
            repeat: Infinity,
            duration: current.pulseDuration,
            delay: current.pulseDuration / 2,
            ease: "easeOut",
          }}
          className={cn(
            "border-primary/10 absolute inset-0 rounded-full border",
            current.ringColor
          )}
        />

        {/* Central visual core node */}
        <motion.div
          animate={state === "thinking" ? { rotate: 360 } : {}}
          transition={state === "thinking" ? { repeat: Infinity, duration: 8, ease: "linear" } : {}}
          className={cn(
            "relative z-10 flex h-24 w-24 items-center justify-center rounded-full border shadow-inner backdrop-blur-sm",
            current.color
          )}
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Icon className="h-10 w-10 shrink-0" />
          </motion.div>
        </motion.div>
      </div>

      {/* State Badge */}
      <span
        className={cn(
          "rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest",
          state === "speaking" &&
            "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400",
          state === "thinking" &&
            "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400",
          state === "listening" &&
            "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        )}
      >
        {current.text}
      </span>
    </div>
  );
}
