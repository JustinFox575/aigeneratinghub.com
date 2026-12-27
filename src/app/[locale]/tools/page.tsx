import { notFound } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import { getTools } from "@/lib/content";
import { isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const tools = getTools();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "tools.title")}</h1>
        <p className="mt-2 text-zinc-600">{t(locale, "tools.subtitle")}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} locale={locale} />
        ))}
      </div>
    </div>
  );
}
