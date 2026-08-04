import type { Content } from "@/content/de";
import type { Locale } from "@/lib/site-config";

const dictionaries = {
  de: () => import("@/content/de").then((module) => module.de),
  en: () => import("@/content/en").then((module) => module.en),
} satisfies Record<Locale, () => Promise<Content>>;

export function hasLocale(locale: string): locale is Locale {
  return locale in dictionaries;
}

export function getDictionary(locale: Locale): Promise<Content> {
  return dictionaries[locale]();
}
