import type { Locale } from "./types";

export const locales: Locale[] = ["en", "ja"];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localePath(locale: Locale, path = ""): string {
  const cleaned = path.startsWith("/") ? path : `/${path}`;
  if (cleaned === "/") return `/${locale}`;
  return `/${locale}${cleaned}`;
}

type Dict = Record<string, string>;

const en: Dict = {
  "nav.tools": "Tools",
  "nav.categories": "Categories",
  "nav.useCases": "Use cases",
  "nav.compare": "Compare",
  "nav.articles": "Articles",
  "nav.rankings": "Rankings",
  "nav.submit": "Submit",
  "nav.about": "About",
  "home.heroTitle": "Find the right generative AI tool",
  "home.heroSubtitle":
    "Browse AI tools by category, job-to-be-done, and feature — then compare before you buy.",
  "home.featured": "Today's picks",
  "home.searchPlaceholder": "Search AI tools, categories, or tasks",
  "home.search": "Search",
  "home.badge": "Open for listings",
  "home.browseCategories": "Browse by category",
  "home.browseUseCases": "Start from what you want to do",
  "home.statsTools": "Seed tools",
  "home.statsCategories": "Categories",
  "home.statsUseCases": "Use cases",
  "home.statsObserved": "Tools observed in research crawl",
  "tools.title": "AI tools directory",
  "tools.subtitle": "Explore generative AI products with bilingual summaries.",
  "tools.pricing": "Pricing",
  "tools.vendor": "Vendor",
  "tools.website": "Visit website",
  "tools.relatedCategories": "Categories",
  "tools.relatedUseCases": "Use cases",
  "tools.notFound": "Tool not found",
  "categories.title": "Categories",
  "categories.subtitle": "Browse tools by product category.",
  "useCases.title": "Use cases",
  "useCases.subtitle": "Find tools from the job you need done.",
  "compare.title": "Compare tools",
  "compare.subtitle": "Side-by-side comparison shell — wire more pairs as content grows.",
  "compare.vs": "vs",
  "articles.title": "Articles",
  "articles.subtitle": "Guides and explainers (content pipeline coming next).",
  "articles.empty": "No articles published yet.",
  "rankings.title": "Rankings",
  "rankings.subtitle": "Editorial ranking pages will live here.",
  "submit.title": "Submit a tool",
  "submit.subtitle": "Tell us about an AI product we should review.",
  "about.title": "About AI Generating Hub",
  "about.body":
    "AI Generating Hub is a bilingual (English / Japanese) directory for generative AI tools. Information architecture is inspired by leading JP AI directories, with original EN/JA content and a clean compare-first UX.",
  "footer.tagline": "Generative AI tools, clarified.",
  "footer.rights": "All rights reserved.",
  "common.viewAll": "View all",
  "common.back": "Back",
  "lang.en": "English",
  "lang.ja": "日本語",
};

const ja: Dict = {
  "nav.tools": "ツール",
  "nav.categories": "カテゴリ",
  "nav.useCases": "用途から探す",
  "nav.compare": "比較",
  "nav.articles": "記事",
  "nav.rankings": "ランキング",
  "nav.submit": "掲載申請",
  "nav.about": "について",
  "home.heroTitle": "ぴったりの生成AIツールを見つけよう",
  "home.heroSubtitle":
    "カテゴリ・やりたいこと・機能から探して、導入前に比較できます。",
  "home.featured": "今日の注目",
  "home.searchPlaceholder": "AIツール・カテゴリ・やりたいことを検索",
  "home.search": "検索",
  "home.badge": "掲載受付中",
  "home.browseCategories": "カテゴリから探す",
  "home.browseUseCases": "やりたいことから探す",
  "home.statsTools": "シードツール",
  "home.statsCategories": "カテゴリ",
  "home.statsUseCases": "用途",
  "home.statsObserved": "調査クロールで観測したツール数",
  "tools.title": "AIツール一覧",
  "tools.subtitle": "生成AIプロダクトを日英サマリーで横断比較。",
  "tools.pricing": "料金形態",
  "tools.vendor": "提供元",
  "tools.website": "公式サイト",
  "tools.relatedCategories": "カテゴリ",
  "tools.relatedUseCases": "用途",
  "tools.notFound": "ツールが見つかりません",
  "categories.title": "カテゴリ",
  "categories.subtitle": "プロダクトカテゴリからツールを探す。",
  "useCases.title": "用途から探す",
  "useCases.subtitle": "やりたいことから最適なツールを見つける。",
  "compare.title": "ツール比較",
  "compare.subtitle": "比較ページの骨格です。コンテンツ拡充とともにペアを追加します。",
  "compare.vs": "対",
  "articles.title": "記事",
  "articles.subtitle": "ガイド・解説（コンテンツパイプライン準備中）。",
  "articles.empty": "まだ公開記事はありません。",
  "rankings.title": "ランキング",
  "rankings.subtitle": "編集部ランキングページをここに配置します。",
  "submit.title": "ツール掲載申請",
  "submit.subtitle": "レビューしてほしいAIプロダクトを教えてください。",
  "about.title": "AI Generating Hub について",
  "about.body":
    "AI Generating Hub は、生成AIツールの日英バイリンガルディレクトリです。日本の主要AIまとめサイトの情報設計を参考にしつつ、オリジナルの EN/JA コンテンツと比較しやすいUXを目指しています。",
  "footer.tagline": "生成AIツールを、わかりやすく。",
  "footer.rights": "All rights reserved.",
  "common.viewAll": "すべて見る",
  "common.back": "戻る",
  "lang.en": "English",
  "lang.ja": "日本語",
};

const dictionaries: Record<Locale, Dict> = { en, ja };

export function t(locale: Locale, key: string): string {
  return dictionaries[locale][key] ?? dictionaries.en[key] ?? key;
}

export function pricingLabel(locale: Locale, pricing: string): string {
  const map: Record<string, LocalizedPair> = {
    free: { en: "Free", ja: "無料" },
    freemium: { en: "Freemium", ja: "フリーミアム" },
    paid: { en: "Paid", ja: "有料" },
    enterprise: { en: "Enterprise", ja: "エンタープライズ" },
    unknown: { en: "Unknown", ja: "不明" },
  };
  return (map[pricing] ?? map.unknown)[locale];
}

type LocalizedPair = { en: string; ja: string };
