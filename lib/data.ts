import {
  FAQItem,
  FeatureHighlight,
  MarketplaceListing,
  MintStatus,
  Otter,
  RoadmapMilestone,
} from "@/types";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collection", href: "#collection" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export const SOCIAL_LINKS = {
  x: "https://x.com/OttersOnArc",
  discord: "https://discord.gg/arcotters",
  github: "https://github.com/arcotters",
};

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    title: "Pixel-crafted Collection",
    description:
      "Every otter is composed from a hand-built trait system — fur, expression, gear, and a handful of true rarities — so no two riverbanks look the same.",
  },
  {
    title: "Built on Arc",
    description:
      "ArcOtters is native to Arc from day one: custom mint experience, on-chain provenance, and a marketplace that never asks you to bridge or wrap.",
  },
  {
    title: "Community First",
    description:
      "Whitelist, roadmap, and utilities are shaped with the people holding the otters — not decided in a vacuum and announced after the fact.",
  },
];

// Placeholder collection preview — swap `image` for real metadata-driven
// URLs once the mint contract and metadata service exist.
export const OTTER_PREVIEW: Otter[] = [
  { id: 3, name: "ArcOtter #0003", image: "/images/otters/otter-0003.jpg", rarity: "Common", traits: ["Sleeping (Zzz)"] },
  { id: 6, name: "ArcOtter #0006", image: "/images/otters/otter-0006.jpg", rarity: "Rare", traits: ["Crown", "Tabby Stripes"] },
  { id: 12, name: "ArcOtter #0012", image: "/images/otters/otter-0012.jpg", rarity: "Uncommon", traits: ["Beanie"] },
  { id: 45, name: "ArcOtter #0045", image: "/images/otters/otter-0045.jpg", rarity: "Common", traits: ["Neutral Blink"] },
  { id: 89, name: "ArcOtter #0089", image: "/images/otters/otter-0089.jpg", rarity: "Uncommon", traits: ["Bandana"] },
  { id: 117, name: "ArcOtter #0117", image: "/images/otters/otter-0117.jpg", rarity: "Uncommon", traits: ["Baseball Cap", "Star-Struck"] },
  { id: 200, name: "ArcOtter #0200", image: "/images/otters/otter-0200.jpg", rarity: "Common", traits: ["Bow Tie"] },
  { id: 337, name: "ArcOtter #0337", image: "/images/otters/otter-0337.jpg", rarity: "Legendary", traits: ["Full Gold Otter"] },
];

export const MARKETPLACE_PREVIEW: MarketplaceListing[] = [
  { id: 550, name: "ArcOtter #0550", image: "/images/otters/otter-0550.jpg", rarity: "Common", priceLabel: "TBA" },
  { id: 900, name: "ArcOtter #0900", image: "/images/otters/otter-0900.jpg", rarity: "Uncommon", priceLabel: "TBA" },
  { id: 1200, name: "ArcOtter #1200", image: "/images/otters/otter-1200.jpg", rarity: "Rare", priceLabel: "TBA" },
  { id: 1800, name: "ArcOtter #1800", image: "/images/otters/otter-1800.jpg", rarity: "Common", priceLabel: "TBA" },
];

export const MARKETPLACE_FILTERS = ["All", "Common", "Uncommon", "Rare", "Legendary"];

export const MINT_STATUS: MintStatus = {
  supply: 4444,
  minted: 0,
  priceLabel: "TBA",
  dateLabel: "TBA",
  network: "Arc",
  isLive: false,
};

export const ROADMAP: RoadmapMilestone[] = [
  {
    phase: "Phase 01",
    title: "Whitelist",
    description:
      "Open applications for early access, build the first wave of the ArcOtters community, and confirm the traits and rarity distribution with feedback from the riverbank.",
    status: "current",
  },
  {
    phase: "Phase 02",
    title: "Mint",
    description:
      "4,444 ArcOtters go live on Arc through a custom mint experience built specifically for this collection — no template mint page, no generic flow.",
    status: "upcoming",
  },
  {
    phase: "Phase 03",
    title: "Marketplace",
    description:
      "A native marketplace for trading ArcOtters directly on Arc, with rarity-aware search, floor tracking, and no bridging required.",
    status: "upcoming",
  },
  {
    phase: "Phase 04",
    title: "Community Expansion",
    description:
      "Holder-only spaces, collaborative events, and partnerships with other builders on Arc who share the same long-term approach.",
    status: "upcoming",
  },
  {
    phase: "Phase 05",
    title: "Future Utilities",
    description:
      "Utility layers for holders — staking, companion drops, and access rights — shaped by the community rather than announced top-down.",
    status: "upcoming",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is ArcOtters?",
    answer:
      "ArcOtters is a collection of 4,444 unique pixel-art otters living on the Arc blockchain. Each otter is generated from a real trait system — fur, expression, accessories, and rarity — rather than a handful of repeated templates.",
  },
  {
    question: "When is mint?",
    answer:
      "Mint date, price, and mechanics are still being finalized. Whitelist members will be the first to know the moment a date is locked in — that's what the whitelist is for.",
  },
  {
    question: "What blockchain is ArcOtters built on?",
    answer:
      "ArcOtters is built natively on Arc. The mint, provenance, and eventual marketplace all live on Arc — no bridging or wrapping needed.",
  },
  {
    question: "How do I join the whitelist?",
    answer:
      "Follow @OttersOnArc on X, retweet the pinned announcement, then submit your X username, Discord username, and wallet address in the whitelist section above.",
  },
  {
    question: "Will there be a public mint as well as whitelist?",
    answer:
      "Details on public mint allocation will be shared as the mint date approaches. Whitelist spots are limited and confirmed first.",
  },
];
