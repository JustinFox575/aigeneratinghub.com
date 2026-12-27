import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "articles.title")}</h1>
      <p className="text-zinc-600">{t(locale, "articles.subtitle")}</p>
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-8 text-zinc-500">
        {t(locale, "articles.empty")}
      </div>
    </div>
  );
}
