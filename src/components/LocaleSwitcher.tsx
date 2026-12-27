"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

function swapLocale(pathname: string, next: Locale): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && locales.includes(parts[1] as Locale)) {
    parts[1] = next;
    return parts.join("/") || `/${next}`;
  }
  return `/${next}`;
}

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;

  return (
    <div className="flex items-center gap-2 text-sm">
      {locales.map((l) => (
        <Link
          key={l}
          href={swapLocale(pathname, l)}
          hrefLang={l}
          className={`rounded-full px-2.5 py-1 ${
            l === locale
              ? "bg-brand text-white"
              : "border border-zinc-200 bg-white text-zinc-600 hover:border-brand-muted"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
