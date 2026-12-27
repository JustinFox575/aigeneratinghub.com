import Link from "next/link";
import { notFound } from "next/navigation";
import { getToolsByUseCase, getUseCases, localizedName } from "@/lib/content";
import { isLocale, localePath, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function UseCasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const useCases = getUseCases();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "useCases.title")}</h1>
        <p className="mt-2 text-zinc-600">{t(locale, "useCases.subtitle")}</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((u) => (
          <Link
            key={u.slug}
            href={localePath(locale, `/use-cases/${u.slug}`)}
            className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-brand"
          >
            <div className="font-medium text-zinc-900">{localizedName(u, locale)}</div>
            <div className="mt-1 text-sm text-zinc-500">
              {getToolsByUseCase(u.slug).length} tools
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
