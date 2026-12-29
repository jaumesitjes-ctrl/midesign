import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LOCALES, type Locale } from "@/i18n/config";

export const instant = false;

function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "en";
  const parts = acceptLanguage.toLowerCase().split(",");
  for (const part of parts) {
    const code = part.trim().split(";")[0].split("-")[0];
    if ((LOCALES as readonly string[]).includes(code)) {
      return code as Locale;
    }
  }
  return "en";
}

export default async function RootPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const hdrs = await headers();
  const locale = detectLocale(hdrs.get("accept-language"));

  const sp = await searchParams;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string") qs.set(k, v);
  }
  const query = qs.toString();

  redirect(query ? `/${locale}?${query}` : `/${locale}`);
}
