export const LOCALES = ["en", "es", "fr", "de", "ru", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export interface LocaleMeta {
  code: Locale;
  label: string;
  nativeName: string;
  hreflang: string;
  defaultGeo: GeoId;
}

export type GeoId = "es_med" | "de_bau" | "fr_par" | "ru_msc" | "zh_sha" | "en_nyc";
export type ChannelId = "pinterest" | "instagram" | "linkedin" | "google" | "direct";
export type Discipline = "graphic" | "interior" | "integrated";
export type StyleId = "warm_med" | "swiss" | "japandi" | "bauhaus" | "luxury" | "brutalist";

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { code: "en", label: "EN", nativeName: "English", hreflang: "en", defaultGeo: "en_nyc" },
  es: { code: "es", label: "ES", nativeName: "Español", hreflang: "es", defaultGeo: "es_med" },
  fr: { code: "fr", label: "FR", nativeName: "Français", hreflang: "fr", defaultGeo: "fr_par" },
  de: { code: "de", label: "DE", nativeName: "Deutsch", hreflang: "de", defaultGeo: "de_bau" },
  ru: { code: "ru", label: "RU", nativeName: "Русский", hreflang: "ru", defaultGeo: "ru_msc" },
  zh: { code: "zh", label: "ZH", nativeName: "中文", hreflang: "zh-Hans", defaultGeo: "zh_sha" },
};
