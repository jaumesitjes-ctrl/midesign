import { notFound } from "next/navigation";
import { LOCALE_META, isValidLocale } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";
import { StudioApp } from "@/components/StudioApp";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <StudioApp
      locale={locale}
      dict={DICTIONARIES[locale]}
      initialGeo={LOCALE_META[locale].defaultGeo}
      initialChannel="direct"
    />
  );
}
