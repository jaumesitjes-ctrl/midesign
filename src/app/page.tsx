"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/i18n/config";

function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const lang of langs) {
    const code = lang.toLowerCase().split("-")[0];
    if ((LOCALES as readonly string[]).includes(code)) {
      return code as Locale;
    }
  }
  return "en";
}

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const locale = detectBrowserLocale();
    const search = typeof window !== "undefined" ? window.location.search : "";
    router.replace(`/${locale}/${search}`);
  }, [router]);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex items-center justify-center text-xs font-mono">
      STUDIO FORMA…
    </main>
  );
}
