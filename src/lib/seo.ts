import type { Metadata } from "next";
import { locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function localeAlternates(path = ""): Metadata["alternates"] {
  const cleaned = path.startsWith("/") ? path : path ? `/${path}` : "";
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = `/${locale}${cleaned}`;
  }
  return {
    canonical: `/en${cleaned}`,
    languages,
  };
}

export function pageTitle(locale: Locale, title: string): string {
  return title;
}
