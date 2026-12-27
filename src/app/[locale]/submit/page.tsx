import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function SubmitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">{t(locale, "submit.title")}</h1>
      <p className="text-zinc-600">{t(locale, "submit.subtitle")}</p>
      <form className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <label className="block text-sm">
          <span className="mb-1 block text-zinc-600">Tool name</span>
          <input className="w-full rounded-xl border border-zinc-300 px-3 py-2" name="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-zinc-600">Website</span>
          <input className="w-full rounded-xl border border-zinc-300 px-3 py-2" name="website" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-zinc-600">Notes</span>
          <textarea className="min-h-28 w-full rounded-xl border border-zinc-300 px-3 py-2" name="notes" />
        </label>
        <button
          type="button"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover"
        >
          {t(locale, "nav.submit")}
        </button>
      </form>
    </div>
  );
}
