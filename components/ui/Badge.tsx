import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Badge({
  children,
  className,
  pulse = false,
}: {
  children: ReactNode;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-sand/15 bg-sand/5 px-4 py-1.5",
        "font-mono text-xs uppercase tracking-[0.18em] text-sand/80",
        className
      )}
    >
      <span
        className={cn("waypoint", pulse && "animate-pulse-glow waypoint-glow")}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
