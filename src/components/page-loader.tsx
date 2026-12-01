import { Wrench } from "lucide-react";

export default function PageLoader({
  message = "Loading...",
}: {
  message?: string;
}) {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4"
      role="status"
      aria-live="polite"
    >
      <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-xl bg-[#111827] text-primary ring-1 ring-border">
        <Wrench className="h-7 w-7" />
      </span>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
}