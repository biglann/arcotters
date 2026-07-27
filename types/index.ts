// Shared domain types for ArcOtters.
//
// These are intentionally defined ahead of the features that will use them
// (mint, marketplace, dashboards) so that wiring up real data later is a
// matter of fetching into these shapes rather than restructuring components.

export type Rarity = "Common" | "Uncommon" | "Rare" | "Legendary";

export interface Otter {
  id: number;
  name: string;
  image: string;
  rarity: Rarity;
  traits: string[];
}

export interface RoadmapMilestone {
  phase: string;
  title: string;
  description: string;
  status: "complete" | "current" | "upcoming";
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureHighlight {
  title: string;
  description: string;
}

export interface MarketplaceListing {
  id: number;
  name: string;
  image: string;
  rarity: Rarity;
  priceLabel: string;
}

export interface WhitelistApplication {
  xUsername: string;
  discordUsername: string;
  walletAddress: string;
  motivation: string;
}

// Placeholder shapes for features that will land after the frontend ships.
// Keeping them here means the UI can be built against a stable contract
// before a wallet provider, contract, or backend exists.

export interface WalletConnection {
  address: string | null;
  chain: "arc" | null;
  connected: boolean;
}

export interface MintStatus {
  supply: number;
  minted: number;
  priceLabel: string;
  dateLabel: string;
  network: string;
  isLive: boolean;
}

export interface UserDashboardData {
  wallet: string;
  ownedOtters: Otter[];
  whitelistStatus: "not-applied" | "pending" | "approved" | "rejected";
}

export interface AdminDashboardStats {
  totalApplications: number;
  approvedApplications: number;
  totalMinted: number;
  totalHolders: number;
}
