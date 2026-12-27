import seed from "@/data/seed.json";
import type { Locale, SeedData, TaxonomyItem, Tool } from "./types";

const data = seed as SeedData;

export function getSite() {
  return data.site;
}

export function getStats() {
  return data.stats ?? {};
}

export function getTools(): Tool[] {
  return data.tools;
}

export function getFeaturedTools(): Tool[] {
  return data.tools.filter((t) => t.featured);
}

export function getTool(slug: string): Tool | undefined {
  return data.tools.find((t) => t.slug === slug);
}

export function getCategories(): TaxonomyItem[] {
  return data.taxonomy.categories;
}

export function getCategory(slug: string): TaxonomyItem | undefined {
  return data.taxonomy.categories.find((c) => c.slug === slug);
}

export function getUseCases(): TaxonomyItem[] {
  return data.taxonomy.useCases;
}

export function getUseCase(slug: string): TaxonomyItem | undefined {
  return data.taxonomy.useCases.find((u) => u.slug === slug);
}

export function getTags(): TaxonomyItem[] {
  return data.taxonomy.tags;
}

export function getFeatures(): TaxonomyItem[] {
  return data.taxonomy.features;
}

export function getToolsByCategory(slug: string): Tool[] {
  return data.tools.filter((t) => t.categories.includes(slug));
}

export function getToolsByUseCase(slug: string): Tool[] {
  return data.tools.filter((t) => t.useCases.includes(slug));
}

export function localizedName(
  item: { name: Record<Locale, string> } | TaxonomyItem,
  locale: Locale,
): string {
  return item.name[locale] || item.name.en;
}

export function toolSummary(tool: Tool, locale: Locale): string {
  return tool.summary[locale] || tool.summary.en;
}

/** Example compare pairs for architecture shell */
export function getComparePairs(): Array<[string, string]> {
  return [
    ["chatgpt", "claude"],
    ["cursor", "github-copilot"],
    ["runway", "heygen"],
  ];
}
