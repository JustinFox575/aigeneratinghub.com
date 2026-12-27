import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategories,
  getTool,
  getTools,
  getUseCases,
  localizedName,
  toolSummary,
} from "@/lib/content";
import { isLocale, localePath, pricingLabel, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return getTools().flatMap((tool) =>
    (["en", "ja"] as const).map((locale) => ({ locale, slug: tool.slug })),
  );
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const tool = getTool(slug);
  if (!tool) notFound();

  const categories = getCategories().filter((c) => tool.categories.includes(c.slug));
  const useCases = getUseCases().filter((u) => tool.useCases.includes(u.slug));

  return (
    <article className="space-y-8">
      <div>
        <Link href={localePath(locale, "/tools")} className="text-sm text-brand hover:underline">
          ← {t(locale, "common.back")}
        </Link>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{tool.name}</h1>
        <p className="mt-2 text-zinc-500">
          {t(locale, "tools.vendor")}: {tool.vendor}
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="text-lg leading-8 text-zinc-700">{toolSummary(tool, locale)}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-zinc-100 px-3 py-1">
            {t(locale, "tools.pricing")}: {pricingLabel(locale, tool.pricing)}
          </span>
          <a
            href={tool.website}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-brand px-3 py-1 text-white hover:bg-brand-hover"
          >
            {t(locale, "tools.website")}
          </a>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold">{t(locale, "tools.relatedCategories")}</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={localePath(locale, `/categories/${c.slug}`)}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm"
              >
                {localizedName(c, locale)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">{t(locale, "tools.relatedUseCases")}</h2>
          <div className="flex flex-wrap gap-2">
            {useCases.length === 0 ? (
              <span className="text-sm text-zinc-500">—</span>
            ) : (
              useCases.map((u) => (
                <Link
                  key={u.slug}
                  href={localePath(locale, `/use-cases/${u.slug}`)}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm hover:border-brand"
                >
                  {localizedName(u, locale)}
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
