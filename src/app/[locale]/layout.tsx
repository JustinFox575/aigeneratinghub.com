import { notFound } from "next/navigation";
import { HtmlLang } from "@/components/HtmlLang";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HtmlLang locale={locale} />
      <SiteHeader locale={locale} />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
