import Link from "next/link";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { getSite } from "@/lib/content";
import { localePath, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const nav = [
  { key: "nav.tools", href: "/tools" },
  { key: "nav.categories", href: "/categories" },
  { key: "nav.useCases", href: "/use-cases" },
  { key: "nav.compare", href: "/compare" },
  { key: "nav.articles", href: "/articles" },
  { key: "nav.rankings", href: "/rankings" },
] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const site = getSite();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={localePath(locale)} className="font-semibold tracking-tight text-foreground">
          {site.name[locale]}
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-zinc-600 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className="hover:text-foreground"
            >
              {t(locale, item.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={localePath(locale, "/submit")}
            className="hidden rounded-lg bg-brand px-3.5 py-1.5 text-sm font-medium text-white hover:bg-brand-hover sm:inline-flex"
          >
            {t(locale, "nav.submit")}
          </Link>
          <LocaleSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
