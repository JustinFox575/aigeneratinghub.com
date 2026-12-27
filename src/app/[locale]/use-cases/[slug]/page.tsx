import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import {
  getToolsByUseCase,
  getUseCase,
  getUseCases,
  localizedName,
} from "@/lib/content";
import { isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return getUseCases().flatMap((u) =>
    (["en", "ja"] as const).map((locale) => ({ locale, slug: u.slug })),
  );
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();
  const tools = getToolsByUseCase(slug);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          {localizedName(useCase, locale)}
        </h1>
        <p className="mt-2 text-zinc-600">{t(locale, "useCases.subtitle")}</p>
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
