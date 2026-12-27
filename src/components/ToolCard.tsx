import Link from "next/link";
import { localePath, pricingLabel, t } from "@/lib/i18n";
import { toolSummary } from "@/lib/content";
import type { Locale, Tool } from "@/lib/types";

const jewelTones = [
  "bg-[#3E5C76]",
  "bg-[#3B82F6]",
  "bg-[#3D633D]",
  "bg-[#51558E]",
  "bg-[#8B4450]",
  "bg-[#247881]",
];

export function ToolCard({
  tool,
  locale,
  jewelIndex,
}: {
  tool: Tool;
  locale: Locale;
  jewelIndex?: number;
}) {
  const jewel =
    jewelIndex !== undefined ? jewelTones[jewelIndex % jewelTones.length] : null;

  if (jewel) {
    return (
      <Link
        href={localePath(locale, `/tools/${tool.slug}`)}
        className={`group relative overflow-hidden rounded-xl ${jewel} p-5 text-white transition hover:brightness-110`}
      >
        <span className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-black/15" />
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{tool.name}</h3>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-800">
            {pricingLabel(locale, tool.pricing)}
          </span>
        </div>
        <p className="mt-1 text-sm text-white/80">{tool.vendor}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/90">
          {toolSummary(tool, locale)}
        </p>
      </Link>
    );
  }

  return (
    <Link
      href={localePath(locale, `/tools/${tool.slug}`)}
      className="group rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-brand-muted"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-brand">
            {tool.name}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            {t(locale, "tools.vendor")}: {tool.vendor}
          </p>
        </div>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700">
          {pricingLabel(locale, tool.pricing)}
        </span>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-600">
        {toolSummary(tool, locale)}
      </p>
    </Link>
  );
}
