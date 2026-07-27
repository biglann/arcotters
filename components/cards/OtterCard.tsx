import Image from "next/image";
import { Otter } from "@/types";
import { cn } from "@/lib/utils";

const rarityStyles: Record<Otter["rarity"], string> = {
  Common: "text-sand/60 border-sand/15",
  Uncommon: "text-moss-light border-moss/40",
  Rare: "text-river border-river/40",
  Legendary: "text-amber border-amber/40",
};

export default function OtterCard({ otter }: { otter: Otter }) {
  return (
    <div className="group glass pixel-notch-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={otter.image}
          alt={otter.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
      <div className="flex items-center justify-between p-4">
        <span className="font-mono text-xs text-sand/70">{otter.name}</span>
        <span
          className={cn(
            "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
            rarityStyles[otter.rarity]
          )}
        >
          {otter.rarity}
        </span>
      </div>
    </div>
  );
}
