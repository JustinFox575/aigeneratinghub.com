import Link from "next/link";
import { notFound } from "next/navigation";
import { getComparePairs, getTool, toolSummary } from "@/lib/content";
import { isLocale, localePath, pricingLabel, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return getComparePairs().flatMap(([a, b]) =>
    (["en", "ja"] as const).map((locale) => ({
      locale,
      slug: `${a}-vs-${b}`,
    })),
  );
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const match = slug.match(/^([a-z0-9-]+)-vs-([a-z0-9-]+)$/);
  if (!match) notFound();
  const left = getTool(match[1]);
  const right = getTool(match[2]);
  if (!left || !right) notFound();

  const rows = [
    { label: t(locale, "tools.vendor"), a: left.vendor, b: right.vendor },
    {
      label: t(locale, "tools.pricing"),
      a: pricingLabel(locale, left.pricing),
      b: pricingLabel(locale, right.pricing),
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Link href={localePath(locale, "/compare")} className="text-sm text-brand hover:underline">
          ← {t(locale, "common.back")}
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          {left.name} <span className="text-zinc-400">{t(locale, "compare.vs")}</span> {right.name}
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[left, right].map((tool) => (
          <div key={tool.slug} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">{tool.name}</h2>
            <p className="mt-3 text-zinc-600">{toolSummary(tool, locale)}</p>
            <Link
              href={localePath(locale, `/tools/${tool.slug}`)}
              className="mt-4 inline-block text-sm text-brand hover:underline"
            >
              {tool.name}
            </Link>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-zinc-500">
            <tr>
              <th className="px-4 py-3 font-medium" />
              <th className="px-4 py-3 font-medium">{left.name}</th>
              <th className="px-4 py-3 font-medium">{right.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-zinc-100">
                <td className="px-4 py-3 text-zinc-500">{row.label}</td>
                <td className="px-4 py-3">{row.a}</td>
                <td className="px-4 py-3">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
