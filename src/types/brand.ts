export type MenuCategoryId =
  | "all"
  | "drinks"
  | "desserts"
  | "rolls"
  | "sandwiches"
  | "snacks"
  | "waffles"
  | "pancakes"
  | "crepes";

export type DietaryType = "veg" | "egg" | "non-veg";

export type AssetSource = "client-verified" | "owner-google" | "partner-official" | "customer-maps" | "concept-render";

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
  dietary?: DietaryType;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, "all">;
  subCategory?: string;
  description: string;
  image: string | null;
  assetSource: AssetSource;
  tag?: string;
  dietary: DietaryType;
  isSpicy?: boolean;
  reviewMentions?: number;
  priceInr: number;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  credit: string;
  status: "owner" | "partner" | "customer";
  aspect: "wide" | "tall" | "square";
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
