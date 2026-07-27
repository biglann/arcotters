import { cn } from "@/lib/utils";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-moss-light">
          <span className="waypoint" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-sand sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-sand/70">
          {description}
        </p>
      )}
    </div>
  );
}
