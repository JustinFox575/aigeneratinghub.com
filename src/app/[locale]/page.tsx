import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import {
  getCategories,
  getFeaturedTools,
  getSite,
  getStats,
  getTools,
  getUseCases,
  localizedName,
} from "@/lib/content";
import { isLocale, localePath, t } from "@/lib/i18n";
import { localeAlternates } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const site = getSite();
  return {
    title: site.name[locale],
    description: site.tagline[locale],
    alternates: localeAlternates(""),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const site = getSite();
  const featured = getFeaturedTools();
  const categories = getCategories().slice(0, 12);
  const useCases = getUseCases();
  const stats = getStats();
  const toolsCount = getTools().length;

  return (
    <div className="space-y-12">
      <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="pt-2">
          <span className="inline-flex rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-zinc-900">
            {t(locale, "home.badge")}
          </span>
          <p className="mt-4 text-sm font-medium text-brand">{site.name[locale]}</p>
          <h1 className="mt-2 max-w-xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t(locale, "home.heroTitle")}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600">
            {t(locale, "home.heroSubtitle")}
          </p>
          <form action={localePath(locale, "/tools")} className="mt-6 flex max-w-xl overflow-hidden rounded-xl bg-white shadow-sm">
            <input
              name="q"
              placeholder={t(locale, "home.searchPlaceholder")}
              className="min-w-0 flex-1 bg-white px-4 py-3.5 text-sm text-foreground outline-none placeholder:text-zinc-400"
            />
            <button
              type="submit"
              className="shrink-0 bg-brand px-6 text-sm font-medium text-white hover:bg-brand-hover"
            >
              {t(locale, "home.search")}
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={localePath(locale, "/compare")}
              className="rounded-lg bg-brand-muted px-4 py-2 text-sm font-medium text-white hover:brightness-95"
            >
              {t(locale, "nav.compare")}
            </Link>
            <Link
              href={localePath(locale, "/tools")}
              className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
            >
              {t(locale, "nav.tools")}
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {useCases.slice(0, 6).map((u) => (
              <Link
                key={u.slug}
                href={localePath(locale, `/use-cases/${u.slug}`)}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-foreground hover:border-brand"
              >
                {localizedName(u, locale)}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-lg font-semibold">{t(locale, "home.featured")}</h2>
            <Link href={localePath(locale, "/tools")} className="text-sm text-brand hover:underline">
              {t(locale, "common.viewAll")}
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {featured.slice(0, 6).map((tool, index) => (
              <ToolCard key={tool.slug} tool={tool} locale={locale} jewelIndex={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          [t(locale, "home.statsTools"), toolsCount],
          [t(locale, "home.statsCategories"), getCategories().length],
          [t(locale, "home.statsUseCases"), useCases.length],
          [t(locale, "home.statsObserved"), stats.sourceToolsObserved ?? "—"],
        ].map(([label, value]) => (
            <div key={String(label)} className="rounded-xl bg-white px-4 py-4">
            <div className="text-2xl font-semibold text-brand">{value}</div>
            <div className="mt-1 text-xs text-zinc-500">{label}</div>
          </div>
        ))}
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold">{t(locale, "home.browseCategories")}</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={localePath(locale, `/categories/${c.slug}`)}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-foreground hover:border-brand"
              >
                {localizedName(c, locale)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold">{t(locale, "home.browseUseCases")}</h2>
          <div className="flex flex-wrap gap-2">
            {useCases.map((u) => (
              <Link
                key={u.slug}
                href={localePath(locale, `/use-cases/${u.slug}`)}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-foreground hover:border-brand"
              >
                {localizedName(u, locale)}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
