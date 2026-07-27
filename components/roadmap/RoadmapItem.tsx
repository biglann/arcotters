import { RoadmapMilestone } from "@/types";
import { cn } from "@/lib/utils";

export default function RoadmapItem({
  milestone,
  isLast,
}: {
  milestone: RoadmapMilestone;
  isLast: boolean;
}) {
  const isCurrent = milestone.status === "current";
  const isComplete = milestone.status === "complete";

  return (
    <div className="relative flex gap-6 pb-14 last:pb-0">
      {!isLast && (
        <span
          className="absolute left-[15px] top-8 h-full w-px bg-gradient-to-b from-sand/20 to-transparent"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
        <span
          className={cn(
            "waypoint",
            isCurrent && "waypoint-glow animate-pulse-glow",
            isComplete && "bg-moss-light",
            !isCurrent && !isComplete && "bg-sand/25"
          )}
        />
      </div>

      <div className="glass pixel-notch-sm w-full p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-sand/40">
            {milestone.phase}
          </span>
          {isCurrent && (
            <span className="rounded-full border border-amber/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
              In progress
            </span>
          )}
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold text-sand">{milestone.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-sand/65">{milestone.description}</p>
      </div>
    </div>
  );
}
