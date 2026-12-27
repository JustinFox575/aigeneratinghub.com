import Link from "next/link";
import { notFound } from "next/navigation";
import { getComparePairs, getTool } from "@/lib/content";
import { isLocale, localePath, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function CompareIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const pairs = getComparePairs();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "compare.title")}</h1>
        <p className="mt-2 text-zinc-600">{t(locale, "compare.subtitle")}</p>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {pairs.map(([a, b]) => {
          const left = getTool(a);
          const right = getTool(b);
          if (!left || !right) return null;
          return (
            <Link
              key={`${a}-vs-${b}`}
              href={localePath(locale, `/compare/${a}-vs-${b}`)}
              className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-brand"
            >
              <div className="text-lg font-medium">
                {left.name} <span className="text-zinc-400">{t(locale, "compare.vs")}</span>{" "}
                {right.name}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
