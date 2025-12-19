import { Loader2 } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <Loader2 className="h-8 w-8 text-primary animate-spin-slow relative z-10" />
      </div>
      <p className="text-sm text-muted-foreground animate-pulse-soft">
        AskEase is thinking...
      </p>
    </div>
  );
}
