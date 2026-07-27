import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Card({
  children,
  className,
  hover = true,
  notch = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  notch?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass p-6 shadow-panel",
        notch && "pixel-notch-sm",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:border-sand/20 hover:shadow-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
