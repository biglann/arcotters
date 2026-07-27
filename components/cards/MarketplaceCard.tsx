import Image from "next/image";
import { MarketplaceListing } from "@/types";
import { cn } from "@/lib/utils";

const rarityStyles: Record<MarketplaceListing["rarity"], string> = {
  Common: "text-sand/60 border-sand/15",
  Uncommon: "text-moss-light border-moss/40",
  Rare: "text-river border-river/40",
  Legendary: "text-amber border-amber/40",
};

export default function MarketplaceCard({ listing }: { listing: MarketplaceListing }) {
  return (
    <div className="glass pixel-notch-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={listing.image}
          alt={listing.name}
          fill
          className="object-cover"
          style={{ imageRendering: "pixelated" }}
        />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm",
            "bg-ink/50",
            rarityStyles[listing.rarity]
          )}
        >
          {listing.rarity}
        </span>
      </div>
      <div className="flex items-center justify-between p-4">
        <span className="font-mono text-xs text-sand/70">{listing.name}</span>
        <span className="font-display text-sm font-semibold text-sand/50">{listing.priceLabel}</span>
      </div>
    </div>
  );
}
