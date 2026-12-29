import type { ChannelId, Discipline, GeoId, Locale, StyleId } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";

export interface GeoProfile {
  id: GeoId;
  label: string;
  preferredStyles: [StyleId, StyleId];
  unit: "metric" | "imperial";
  currency: "EUR" | "USD" | "RUB" | "CNY";
  routingLead: string;
}

export const GEO_PROFILES: Record<GeoId, GeoProfile> = {
  es_med: {
    id: "es_med",
    label: "Madrid / Barcelona (ES)",
    preferredStyles: ["warm_med", "luxury"],
    unit: "metric",
    currency: "EUR",
    routingLead: "Iberia & LatAm Lead",
  },
  de_bau: {
    id: "de_bau",
    label: "Berlin / Munich (DE)",
    preferredStyles: ["bauhaus", "swiss"],
    unit: "metric",
    currency: "EUR",
    routingLead: "DACH Creative Director",
  },
  fr_par: {
    id: "fr_par",
    label: "Paris / Lyon (FR)",
    preferredStyles: ["luxury", "warm_med"],
    unit: "metric",
    currency: "EUR",
    routingLead: "Paris Hospitality & Brand Lead",
  },
  ru_msc: {
    id: "ru_msc",
    label: "Moscow / St. Petersburg (RU)",
    preferredStyles: ["luxury", "brutalist"],
    unit: "metric",
    currency: "RUB",
    routingLead: "Eurasia Spatial & Identity Lead",
  },
  zh_sha: {
    id: "zh_sha",
    label: "Shanghai / Beijing (ZH)",
    preferredStyles: ["japandi", "warm_med"],
    unit: "metric",
    currency: "CNY",
    routingLead: "APAC Creative Partner",
  },
  en_nyc: {
    id: "en_nyc",
    label: "New York / London (EN)",
    preferredStyles: ["swiss", "brutalist"],
    unit: "imperial",
    currency: "USD",
    routingLead: "UK / US Brand & Spatial Lead",
  },
};

export interface ChannelProfile {
  id: ChannelId;
  inferredDiscipline: Discipline;
  hintStyle: StyleId;
  signalStrength: number; // 0 to 25
}

export const CHANNEL_PROFILES: Record<ChannelId, ChannelProfile> = {
  pinterest: { id: "pinterest", inferredDiscipline: "interior", hintStyle: "warm_med", signalStrength: 24 },
  instagram: { id: "instagram", inferredDiscipline: "integrated", hintStyle: "luxury", signalStrength: 20 },
  linkedin: { id: "linkedin", inferredDiscipline: "graphic", hintStyle: "swiss", signalStrength: 22 },
  google: { id: "google", inferredDiscipline: "interior", hintStyle: "bauhaus", signalStrength: 16 },
  direct: { id: "direct", inferredDiscipline: "integrated", hintStyle: "japandi", signalStrength: 4 },
};

export const STYLE_SWATCHES: Record<StyleId, [string, string, string]> = {
  warm_med: ["#E6DCD1", "#A88B73", "#3D352E"],
  swiss: ["#F4F4F2", "#1A1A1A", "#D9381E"],
  japandi: ["#ECEAE4", "#7C8071", "#2B2D2A"],
  bauhaus: ["#F2EFE9", "#24478F", "#E0A82E"],
  luxury: ["#DFD9CE", "#8C7A5B", "#1E1D1B"],
  brutalist: ["#D6D6D4", "#555759", "#111111"],
};

export function getLocalizedScopes(locale: Locale, unit: "metric" | "imperial"): string[] {
  if (unit === "imperial") {
    return [
      "< 1,000 sq ft / Brand Identity",
      "1,000 – 3,000 sq ft / Full Rebrand",
      "3,000+ sq ft / 360° Flagship",
    ];
  }
  const byLocale: Record<Locale, string[]> = {
    en: ["< 100 m² / Brand Identity", "100 – 300 m² / Full Rebrand", "300+ m² / 360° Flagship"],
    es: ["< 100 m² / Identidad de Marca", "100 – 300 m² / Rebranding Completo", "300+ m² / Proyecto Integral 360°"],
    fr: ["< 100 m² / Identité de Marque", "100 – 300 m² / Refonte Complète", "300+ m² / Projet 360°"],
    de: ["< 100 m² / Markenidentität", "100 – 300 m² / Komplett-Rebranding", "300+ m² / 360° Flagship"],
    ru: ["< 100 м² / Айдентика бренда", "100 – 300 м² / Полный ребрендинг", "300+ м² / Флагман 360°"],
    zh: ["< 100 m² / 品牌视觉识别", "100 – 300 m² / 全案品牌升级", "300+ m² / 360° 旗舰空间"],
  };
  return byLocale[locale];
}

export function getLocalizedBudgets(currency: GeoProfile["currency"]): string[] {
  const map: Record<GeoProfile["currency"], string[]> = {
    EUR: ["€10k – €25k", "€25k – €60k", "€60k+"],
    USD: ["$12k – $30k", "$30k – $75k", "$75k+"],
    CNY: ["¥80k – ¥200k", "¥200k – ¥500k", "¥500k+"],
    RUB: ["1M – 2.5M ₽", "2.5M – 6M ₽", "6M+ ₽"],
  };
  return map[currency];
}

export function formatArea(sqm: number | null, unit: "metric" | "imperial", locale: Locale): string {
  if (!sqm) return "";
  if (unit === "imperial") {
    return `${Math.round(sqm * 10.764).toLocaleString("en-US")} sq ft`;
  }
  const unitSymbol = locale === "ru" ? "м²" : "m²";
  return `${sqm} ${unitSymbol}`;
}

export interface StyleInferenceResult {
  profileTitle: string;
  tags: string[];
  confidenceScore: number;
  confidenceLevel: "low" | "medium" | "high";
  routingSummary: string;
  weakSignalWarning: boolean;
}

export function inferStyleProfile(params: {
  locale: Locale;
  geoId: GeoId;
  channelId: ChannelId;
  selectedStyles: StyleId[];
  uploadedImagesCount: number;
  notesLength: number;
}): StyleInferenceResult {
  const dict = DICTIONARIES[params.locale];
  const geo = GEO_PROFILES[params.geoId];
  const channel = CHANNEL_PROFILES[params.channelId];

  const chosen = params.selectedStyles.length > 0 ? params.selectedStyles : [geo.preferredStyles[0]];
  const profileTitle = chosen.map((id) => dict.styles[id].name).join(" + ");
  const tags = Array.from(new Set(chosen.flatMap((id) => dict.styles[id].tags)));

  // Realistic confidence scoring (avoid fake high confidence on direct/empty visits)
  let score = 38;
  score += channel.signalStrength; // +4 for direct, up to +24 for pinterest
  score += Math.min(18, params.selectedStyles.length * 6);
  score += Math.min(15, params.uploadedImagesCount * 7);
  score += params.notesLength > 20 ? 5 : 0;
  if (geo.preferredStyles.includes(chosen[0])) score += 4;
  score = Math.min(97, score);

  const confidenceLevel: "low" | "medium" | "high" =
    score >= 78 ? "high" : score >= 58 ? "medium" : "low";

  const weakSignalWarning = params.channelId === "direct" && params.uploadedImagesCount === 0 && params.notesLength < 10;

  return {
    profileTitle,
    tags,
    confidenceScore: score,
    confidenceLevel,
    routingSummary: `${geo.routingLead} · ${geo.currency} / ${geo.unit}`,
    weakSignalWarning,
  };
}

export function countryCodeToGeo(countryCode?: string | null): GeoId | null {
  if (!countryCode) return null;
  const cc = countryCode.toUpperCase();
  if (["ES", "PT", "IT", "MX", "AR", "CO"].includes(cc)) return "es_med";
  if (["DE", "AT", "CH"].includes(cc)) return "de_bau";
  if (["FR", "BE", "LU"].includes(cc)) return "fr_par";
  if (["RU", "BY", "KZ"].includes(cc)) return "ru_msc";
  if (["CN", "HK", "TW", "SG"].includes(cc)) return "zh_sha";
  if (["US", "GB", "CA", "AU"].includes(cc)) return "en_nyc";
  return null;
}

export function timezoneToGeo(tz?: string | null): GeoId | null {
  if (!tz) return null;
  if (tz.startsWith("Europe/Madrid") || tz.startsWith("Europe/Lisbon") || tz.startsWith("Europe/Rome") || tz.startsWith("America/Mexico")) return "es_med";
  if (tz.startsWith("Europe/Berlin") || tz.startsWith("Europe/Vienna") || tz.startsWith("Europe/Zurich")) return "de_bau";
  if (tz.startsWith("Europe/Paris") || tz.startsWith("Europe/Brussels")) return "fr_par";
  if (tz.startsWith("Europe/Moscow") || tz.startsWith("Asia/Yekaterinburg") || tz.startsWith("Europe/Samara")) return "ru_msc";
  if (tz.startsWith("Asia/Shanghai") || tz.startsWith("Asia/Hong_Kong") || tz.startsWith("Asia/Taipei") || tz.startsWith("Asia/Singapore")) return "zh_sha";
  if (tz.startsWith("America/New_York") || tz.startsWith("America/Los_Angeles") || tz.startsWith("Europe/London")) return "en_nyc";
  return null;
}
