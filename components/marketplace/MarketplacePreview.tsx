"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import MarketplaceCard from "@/components/cards/MarketplaceCard";
import { MARKETPLACE_FILTERS, MARKETPLACE_PREVIEW } from "@/lib/data";
import { cn } from "@/lib/utils";

// Search + filters are wired to local state only for now. Once the
// marketplace has real listings, this becomes the entry point for a
// query against the indexing service — the UI shape stays the same.
export default function MarketplacePreview() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const listings = MARKETPLACE_PREVIEW.filter((listing) => {
    const matchesFilter = activeFilter === "All" || listing.rarity === activeFilter;
    const matchesQuery = listing.name.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <section id="marketplace" className="py-28 sm:py-36">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="Marketplace"
            title="Trade natively on Arc"
            description="A preview of what the ArcOtters marketplace will look like — search, filter by rarity, and browse what's trending, all without leaving Arc."
          />
          <Badge>Trending: ArcOtters</Badge>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {MARKETPLACE_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
                  activeFilter === filter
                    ? "border-amber/50 bg-amber/10 text-amber"
                    : "border-sand/15 text-sand/60 hover:border-sand/30 hover:text-sand"
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by token name…"
            className="w-full max-w-xs rounded-full border border-sand/15 bg-ink-800/60 px-4 py-2 text-sm text-sand placeholder:text-sand/30 outline-none focus:border-amber/50 focus:ring-2 focus:ring-amber/20"
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {listings.length > 0 ? (
            listings.map((listing) => <MarketplaceCard key={listing.id} listing={listing} />)
          ) : (
            <p className="col-span-full py-12 text-center text-sm text-sand/40">
              No listings match that search yet.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
