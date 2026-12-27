import Link from "next/link";
import { localePath, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-foreground">{t(locale, "footer.tagline")}</p>
          <p className="mt-1">© {new Date().getFullYear()} AI Generating Hub. {t(locale, "footer.rights")}</p>
        </div>
        <div className="flex gap-4">
          <Link href={localePath(locale, "/about")} className="hover:text-brand">
            {t(locale, "nav.about")}
          </Link>
          <Link href={localePath(locale, "/submit")} className="hover:text-brand">
            {t(locale, "nav.submit")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
