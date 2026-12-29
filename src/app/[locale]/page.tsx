import { Suspense } from "react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import {
  LOCALE_META,
  isValidLocale,
  type ChannelId,
  type Locale,
  type StyleId,
} from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";
import { countryCodeToGeo } from "@/lib/style-engine";
import { StudioApp } from "@/components/StudioApp";

const VALID_CHANNELS: ChannelId[] = ["pinterest", "instagram", "linkedin", "google", "direct"];
const VALID_STYLES: StyleId[] = ["warm_med", "swiss", "japandi", "bauhaus", "luxury", "brutalist"];

async function StudioOriginLoader({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const hdrs = await headers();
  const country = hdrs.get("x-vercel-ip-country") || hdrs.get("cf-ipcountry");
  const initialGeo = countryCodeToGeo(country) ?? LOCALE_META[locale].defaultGeo;

  const utmSource = typeof sp.utm_source === "string" ? sp.utm_source.toLowerCase() : "";
  const initialChannel: ChannelId = (VALID_CHANNELS as string[]).includes(utmSource)
    ? (utmSource as ChannelId)
    : "direct";

  const utmStyle = typeof sp.utm_style === "string" ? sp.utm_style.toLowerCase() : "";
  const initialStyle: StyleId | undefined = (VALID_STYLES as string[]).includes(utmStyle)
    ? (utmStyle as StyleId)
    : undefined;

  return (
    <StudioApp
      locale={locale}
      dict={DICTIONARIES[locale]}
      initialGeo={initialGeo}
      initialChannel={initialChannel}
      initialStyle={initialStyle}
    />
  );
}

export default async function LocalePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--background)]" />}>
      <StudioOriginLoader locale={locale} searchParams={searchParams} />
    </Suspense>
  );
}
