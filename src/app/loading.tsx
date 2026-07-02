import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-1 flex-col items-center justify-center space-y-4 p-6">
      {/* Dynamic Animated Spinner */}
      <div className="relative flex items-center justify-center">
        <Loader2 className="text-primary h-10 w-10 animate-spin" />
        <div className="border-primary/10 absolute inset-0 h-10 w-10 rounded-full border-4" />
      </div>

      {/* Skeletons Loader text */}
      <div className="max-w-[250px] space-y-2 text-center">
        <p className="text-foreground text-sm font-semibold tracking-tight">
          Loading Interviews AI
        </p>
        <p className="text-muted-foreground text-xs">Preparing your workspace...</p>
      </div>
    </div>
  );
}
