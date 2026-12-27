import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getToolsByCategory, localizedName } from "@/lib/content";
import { isLocale, localePath, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const categories = getCategories();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "categories.title")}</h1>
        <p className="mt-2 text-zinc-600">{t(locale, "categories.subtitle")}</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const count = getToolsByCategory(c.slug).length;
          return (
            <Link
              key={c.slug}
              href={localePath(locale, `/categories/${c.slug}`)}
              className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-brand"
            >
              <div className="font-medium text-zinc-900">{localizedName(c, locale)}</div>
              <div className="mt-1 text-sm text-zinc-500">{count} tools</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
