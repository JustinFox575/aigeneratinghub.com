import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import {
  getCategories,
  getCategory,
  getToolsByCategory,
  localizedName,
} from "@/lib/content";
import { isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return getCategories().flatMap((c) =>
    (["en", "ja"] as const).map((locale) => ({ locale, slug: c.slug })),
  );
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const category = getCategory(slug);
  if (!category) notFound();
  const tools = getToolsByCategory(slug);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          {localizedName(category, locale)}
        </h1>
        <p className="mt-2 text-zinc-600">{t(locale, "categories.subtitle")}</p>
      </header>
      {tools.length === 0 ? (
        <p className="text-zinc-500">—</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
