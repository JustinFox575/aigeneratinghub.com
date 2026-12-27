export type Locale = "en" | "ja";

export type LocalizedString = Record<Locale, string>;

export type PricingModel = "free" | "freemium" | "paid" | "enterprise" | "unknown";

export interface TaxonomyItem {
  slug: string;
  name: LocalizedString;
}

export interface Tool {
  slug: string;
  sourceSlug?: string;
  name: string;
  vendor: string;
  categories: string[];
  useCases: string[];
  tags?: string[];
  features?: string[];
  pricing: PricingModel;
  website: string;
  summary: LocalizedString;
  featured?: boolean;
}

export interface SiteConfig {
  name: LocalizedString;
  tagline: LocalizedString;
  locales: Locale[];
  defaultLocale: Locale;
}

export interface SeedData {
  site: SiteConfig;
  taxonomy: {
    categories: TaxonomyItem[];
    useCases: TaxonomyItem[];
    tags: TaxonomyItem[];
    features: TaxonomyItem[];
  };
  tools: Tool[];
  stats?: Record<string, number>;
}
