export type MenuCategoryId =
  | "all"
  | "coolers"
  | "shakes"
  | "desserts"
  | "bites";

export type AssetSource = "client-verified" | "concept-render" | "pending-client";

export interface SignatureProduct {
  id: string;
  name: string;
  shortLabel: string;
  watermark: string;
  category: Exclude<MenuCategoryId, "all">;
  description: string;
  image: string | null;
  assetSource: AssetSource;
  accentHex: string;
  glowHex: string;
  badge?: string;
  reviewMentions?: number;
  priceInr: number | null;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, "all">;
  description: string;
  image: string | null;
  assetSource: AssetSource;
  tag?: string;
  reviewMentions?: number;
  priceInr: number | null;
  sourceNote: string;
}

export interface GallerySlot {
  id: string;
  title: string;
  subtitle: string;
  aspect: "wide" | "tall" | "square";
  status: "placeholder" | "verified";
  assetNote: string;
  image?: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  note?: string;
}

export interface ReviewSnippet {
  id: string;
  author: string;
  quote: string;
  context: string;
  rating: number;
}
