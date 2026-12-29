"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LOCALES,
  LOCALE_META,
  type ChannelId,
  type Discipline,
  type GeoId,
  type Locale,
  type StyleId,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  CHANNEL_PROFILES,
  GEO_PROFILES,
  STYLE_SWATCHES,
  formatArea,
  getLocalizedBudgets,
  getLocalizedScopes,
  inferStyleProfile,
  timezoneToGeo,
} from "@/lib/style-engine";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/portfolio-data";

interface StudioAppProps {
  locale: Locale;
  dict: Dictionary;
  initialGeo: GeoId;
  initialChannel: ChannelId;
  initialStyle?: StyleId;
}

const STYLE_IDS: StyleId[] = ["warm_med", "swiss", "japandi", "bauhaus", "luxury", "brutalist"];
const CHANNEL_IDS: ChannelId[] = ["pinterest", "instagram", "linkedin", "google", "direct"];

export function StudioApp({
  locale,
  dict,
  initialGeo,
  initialChannel,
  initialStyle,
}: StudioAppProps) {
  const router = useRouter();

  const [geoId, setGeoId] = useState<GeoId>(initialGeo);
  const [channelId, setChannelId] = useState<ChannelId>(initialChannel);
  const [portfolioFilter, setPortfolioFilter] = useState<"all" | Discipline>("all");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const [briefDiscipline, setBriefDiscipline] = useState<Discipline>(
    CHANNEL_PROFILES[initialChannel].inferredDiscipline
  );
  const [selectedStyles, setSelectedStyles] = useState<StyleId[]>(() => [
    initialStyle ?? GEO_PROFILES[initialGeo].preferredStyles[0],
  ]);

  const geo = GEO_PROFILES[geoId];
  const scopes = useMemo(() => getLocalizedScopes(locale, geo.unit), [locale, geo.unit]);
  const budgets = useMemo(() => getLocalizedBudgets(geo.currency), [geo.currency]);

  const [scope, setScope] = useState<string>(scopes[0]);
  const [budget, setBudget] = useState<string>(budgets[0]);
  const [notes, setNotes] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [gdprAccepted, setGdprAccepted] = useState<boolean>(false);
  const [honeypot, setHoneypot] = useState<string>("");
  const [uploadedImages, setUploadedImages] = useState<{ name: string; preview: string }[]>([]);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitMessage, setSubmitMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const intelligence = useMemo(
    () =>
      inferStyleProfile({
        locale,
        geoId,
        channelId,
        selectedStyles,
        uploadedImagesCount: uploadedImages.length,
        notesLength: notes.trim().length,
      }),
    [locale, geoId, channelId, selectedStyles, uploadedImages.length, notes]
  );

  const sortedProjects = useMemo(() => {
    const filtered = PORTFOLIO_PROJECTS.filter(
      (p) => portfolioFilter === "all" || p.type === portfolioFilter
    );
    return [...filtered].sort((a, b) => {
      const aMatch = geo.preferredStyles.includes(a.style) ? 1 : 0;
      const bMatch = geo.preferredStyles.includes(b.style) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [portfolioFilter, geo.preferredStyles]);

  function handleLocaleChange(nextLocale: Locale) {
    router.push(`/${nextLocale}`);
  }

  function handleGeoChange(nextGeo: GeoId) {
    setGeoId(nextGeo);
    const nextProfile = GEO_PROFILES[nextGeo];
    setScope(getLocalizedScopes(locale, nextProfile.unit)[0]);
    setBudget(getLocalizedBudgets(nextProfile.currency)[0]);
  }

  function handleChannelChange(nextChannel: ChannelId) {
    setChannelId(nextChannel);
    setBriefDiscipline(CHANNEL_PROFILES[nextChannel].inferredDiscipline);
  }

  function toggleStyle(styleId: StyleId) {
    setSelectedStyles((prev) => {
      if (prev.includes(styleId)) {
        return prev.length > 1 ? prev.filter((s) => s !== styleId) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), styleId];
      }
      return [...prev, styleId];
    });
  }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, 3 - uploadedImages.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploadedImages((prev) =>
            prev.length < 3 ? [...prev, { name: file.name, preview: reader.result as string }] : prev
          );
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function selectDisciplineAndScroll(disc: Discipline) {
    setBriefDiscipline(disc);
    setPortfolioFilter(disc);
    document.getElementById("request-flow")?.scrollIntoView({ behavior: "smooth" });
  }

  function adoptProjectStyle(project: PortfolioProject) {
    setBriefDiscipline(project.type);
    setSelectedStyles((prev) =>
      prev.includes(project.style) ? prev : [project.style, ...prev].slice(0, 3)
    );
    setActiveProject(null);
    document.getElementById("request-flow")?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source")?.toLowerCase() as ChannelId | undefined;
    if (utmSource && CHANNEL_IDS.includes(utmSource)) {
      setChannelId(utmSource);
      setBriefDiscipline(CHANNEL_PROFILES[utmSource].inferredDiscipline);
    }
    const utmStyle = params.get("utm_style")?.toLowerCase() as StyleId | undefined;
    if (utmStyle && STYLE_IDS.includes(utmStyle)) {
      setSelectedStyles([utmStyle]);
    }
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const detectedGeo = timezoneToGeo(tz);
    if (detectedGeo) {
      setGeoId(detectedGeo);
      const nextProfile = GEO_PROFILES[detectedGeo];
      setScope(getLocalizedScopes(locale, nextProfile.unit)[0]);
      setBudget(getLocalizedBudgets(nextProfile.currency)[0]);
    }
  }, [locale]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    if (!gdprAccepted) {
      setSubmitMessage({ ok: false, text: dict.brief.gdprRequired });
      return;
    }
    setSubmitting(true);
    setSubmitMessage(null);

    try {
      const crmRecord = {
        id: `brief_${Date.now()}`,
        receivedAt: new Date().toISOString(),
        client: { name: name.trim(), email: email.trim(), locale },
        origin: { geoId, channelId },
        project: {
          discipline: briefDiscipline,
          scope,
          budget,
          notes: notes.trim(),
          attachedReferences: uploadedImages.map((img) => img.name),
        },
        intelligence,
      };

      const webhookUrl = process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL;
      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(crmRecord),
        });
        if (!res.ok) throw new Error("Webhook error");
      }

      setSubmitMessage({ ok: true, text: dict.brief.submitSuccess });
    } catch {
      setSubmitMessage({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  const confidenceBadgeClass =
    intelligence.confidenceLevel === "high"
      ? "text-[var(--success)] border-[var(--success)]"
      : intelligence.confidenceLevel === "medium"
      ? "text-[var(--accent)] border-[var(--accent)]"
      : "text-[var(--warning)] border-[var(--warning)]";

  return (
    <div lang={LOCALE_META[locale].hreflang} className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Context & VPN Override Bar */}
      <div className="sticky top-0 z-40 bg-[var(--muted)] border-b border-[var(--card-border)] px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded font-mono bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0">
              {dict.contextBar.badge}
            </span>
            <span className="text-[var(--muted-foreground)] truncate hidden md:inline">
              {dict.contextBar.vpnHint}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <label className="flex items-center gap-1.5 text-[var(--muted-foreground)]">
              <span>{dict.contextBar.lblLang}</span>
              <select
                value={locale}
                onChange={(e) => handleLocaleChange(e.target.value as Locale)}
                className="bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-2 py-1 text-xs"
              >
                {LOCALES.map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCALE_META[loc].label} · {LOCALE_META[loc].nativeName}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-1.5 text-[var(--muted-foreground)]">
              <span>{dict.contextBar.lblGeo}</span>
              <select
                value={geoId}
                onChange={(e) => handleGeoChange(e.target.value as GeoId)}
                className="bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-2 py-1 text-xs"
              >
                {(Object.keys(GEO_PROFILES) as GeoId[]).map((g) => (
                  <option key={g} value={g}>
                    {GEO_PROFILES[g].label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-1.5 text-[var(--muted-foreground)]">
              <span>{dict.contextBar.lblChannel}</span>
              <select
                value={channelId}
                onChange={(e) => handleChannelChange(e.target.value as ChannelId)}
                className="bg-[var(--card)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-2 py-1 text-xs"
              >
                {CHANNEL_IDS.map((c) => (
                  <option key={c} value={c}>
                    {dict.channels[c]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Studio Header */}
      <header className="border-b border-[var(--card-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-mono text-sm font-bold">
              SF
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide uppercase">STUDIO FORMA</div>
              <div className="text-xs text-[var(--muted-foreground)]">{dict.nav.tagline}</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[var(--muted-foreground)]">
            <a href="#disciplines" className="hover:text-[var(--foreground)] transition-colors">
              {dict.nav.disciplines}
            </a>
            <a href="#portfolio" className="hover:text-[var(--foreground)] transition-colors">
              {dict.nav.portfolio}
            </a>
            <a href="#request-flow" className="hover:text-[var(--foreground)] transition-colors">
              {dict.nav.brief}
            </a>
          </nav>

          <a
            href="#request-flow"
            className="px-3.5 py-2 rounded bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            {dict.nav.cta}
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
        {/* Hero & Dual Discipline Entry */}
        <section id="disciplines" className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono text-[var(--muted-foreground)] uppercase tracking-wider">
              {dict.hero.tailoredFor} {geo.label} · {dict.channels[channelId]}
            </div>
            <h1 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight">
              {dict.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed max-w-2xl">
              {dict.hero.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => selectDisciplineAndScroll("graphic")}
              className="text-left group p-6 rounded-lg bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--accent)] transition-all flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                    {dict.hero.graphicTag}
                  </span>
                  <h2 className="text-xl font-medium">{dict.hero.graphicTitle}</h2>
                </div>
                <svg className="w-10 h-10 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] transition-colors shrink-0" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <rect x="6" y="6" width="18" height="28" rx="1" />
                  <circle cx="26" cy="24" r="9" />
                  <line x1="10" y1="13" x2="20" y2="13" />
                  <line x1="10" y1="18" x2="17" y2="18" />
                </svg>
              </div>
              <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                {dict.hero.graphicDesc}
              </p>
              <div className="pt-3 border-t border-[var(--card-border)] text-xs font-medium text-[var(--accent)]">
                {dict.hero.graphicCta}
              </div>
            </button>

            <button
              type="button"
              onClick={() => selectDisciplineAndScroll("interior")}
              className="text-left group p-6 rounded-lg bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--accent)] transition-all flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                    {dict.hero.interiorTag}
                  </span>
                  <h2 className="text-xl font-medium">{dict.hero.interiorTitle}</h2>
                </div>
                <svg className="w-10 h-10 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] transition-colors shrink-0" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <path d="M6 34V12L20 5L34 12V34H6Z" />
                  <path d="M15 34V21H25V34" />
                  <line x1="20" y1="5" x2="20" y2="16" />
                </svg>
              </div>
              <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                {dict.hero.interiorDesc}
              </p>
              <div className="pt-3 border-t border-[var(--card-border)] text-xs font-medium text-[var(--accent)]">
                {dict.hero.interiorCta}
              </div>
            </button>
          </div>
        </section>

        {/* Context-Aware Portfolio Grid */}
        <section id="portfolio" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--card-border)] pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-light tracking-tight">{dict.portfolio.title}</h2>
              <p className="text-xs text-[var(--muted-foreground)]">{dict.portfolio.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "graphic", "interior", "integrated"] as const).map((key) => {
                const active = portfolioFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPortfolioFilter(key)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--card-border)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {dict.portfolio.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedProjects.map((project) => {
              const isRec = geo.preferredStyles.includes(project.style);
              const styleName = dict.styles[project.style].name;
              const metricText = project.sqm
                ? formatArea(project.sqm, geo.unit, locale)
                : project.timeline[locale];

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="cursor-pointer group rounded-lg bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--accent)] overflow-hidden flex flex-col transition-all"
                >
                  <div
                    className="h-36 relative flex items-center justify-center p-4"
                    style={{
                      background: `linear-gradient(135deg, ${project.colors[0]} 0%, ${project.colors[1]} 100%)`,
                    }}
                  >
                    <svg className="w-20 h-20 opacity-85" viewBox="0 0 80 80" fill="none">
                      <rect x="12" y="14" width="32" height="52" stroke={project.colors[2]} strokeWidth="1.5" />
                      <circle cx="50" cy="46" r="18" stroke={project.colors[2]} strokeWidth="1.5" />
                      <line x1="20" y1="26" x2="36" y2="26" stroke={project.colors[2]} strokeWidth="1.5" />
                    </svg>
                    {isRec && (
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-xs font-medium bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)]">
                        {dict.portfolio.recommendedBadge}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)] font-mono">
                        <span>{dict.portfolio.filters[project.type]}</span>
                        <span>{project.location}</span>
                      </div>
                      <h3 className="text-base font-medium mt-1 group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-[var(--card-border)] text-xs">
                      <span className="text-[var(--muted-foreground)]">{styleName}</span>
                      <span className="font-mono">{metricText}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Guided Style & Request Flow + Live Studio Intelligence */}
        <section id="request-flow" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-light tracking-tight">{dict.brief.title}</h2>
            <p className="text-xs text-[var(--muted-foreground)]">{dict.brief.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Guided Brief Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-5 sm:p-6 space-y-6"
            >
              {/* Anti-spam honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Step 1: Discipline */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                    {dict.brief.step1}
                  </label>
                  <span className="text-xs font-mono text-[var(--accent)]">
                    {dict.brief.autoPreselected}: {dict.channels[channelId]}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["graphic", "interior", "integrated"] as Discipline[]).map((d) => {
                    const active = briefDiscipline === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setBriefDiscipline(d)}
                        className={`px-3 py-2.5 rounded border text-xs font-medium text-center transition-all ${
                          active
                            ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : "border-[var(--card-border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {dict.brief.disciplines[d]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Visual Style Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                    {dict.brief.step2}
                  </label>
                  <span className="text-xs font-mono text-[var(--muted-foreground)]">
                    {selectedStyles.length} / 3
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {STYLE_IDS.map((styleId) => {
                    const selected = selectedStyles.includes(styleId);
                    const swatches = STYLE_SWATCHES[styleId];
                    return (
                      <button
                        key={styleId}
                        type="button"
                        onClick={() => toggleStyle(styleId)}
                        className={`p-3 rounded border text-left transition-all flex flex-col gap-2 ${
                          selected
                            ? "border-[var(--accent)] bg-[var(--background)] ring-1 ring-[var(--accent)]"
                            : "border-[var(--card-border)] bg-[var(--background)] opacity-80 hover:opacity-100"
                        }`}
                      >
                        <div className="flex gap-1">
                          {swatches.map((hex) => (
                            <span
                              key={hex}
                              className="w-4 h-4 rounded-sm border border-[var(--card-border)]"
                              style={{ background: hex }}
                            />
                          ))}
                        </div>
                        <div className="text-xs font-medium leading-snug">
                          {dict.styles[styleId].name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Scope, Budget, Image Upload & GDPR */}
              <div className="space-y-4 pt-3 border-t border-[var(--card-border)]">
                <label className="block text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                  {dict.brief.step3}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <span className="text-xs text-[var(--muted-foreground)]">{dict.brief.lblScope}</span>
                    <select
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="w-full bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-3 py-2 text-xs"
                    >
                      {scopes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-[var(--muted-foreground)]">{dict.brief.lblBudget}</span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-3 py-2 text-xs"
                    >
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Multimodal Inspiration Upload */}
                <div className="space-y-2">
                  <span className="text-xs text-[var(--muted-foreground)]">{dict.brief.lblUpload}</span>
                  <label className="block border border-dashed border-[var(--card-border)] hover:border-[var(--accent)] rounded p-3 text-center cursor-pointer transition-colors bg-[var(--background)]">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={uploadedImages.length >= 3}
                    />
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {dict.brief.uploadHint} ({uploadedImages.length}/3 {dict.brief.uploadMax})
                    </span>
                  </label>
                  {uploadedImages.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {uploadedImages.map((img, i) => (
                        <div
                          key={`${img.name}-${i}`}
                          className="relative w-16 h-16 rounded border border-[var(--card-border)] overflow-hidden"
                        >
                          <img src={img.preview} alt={img.name} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setUploadedImages((prev) => prev.filter((_, idx) => idx !== i))
                            }
                            className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] text-[10px] leading-none flex items-center justify-center"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-[var(--muted-foreground)]">{dict.brief.lblNotes}</span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={dict.brief.phNotes}
                    className="w-full bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-3 py-2 text-xs resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.brief.phName}
                    className="w-full bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-3 py-2 text-xs"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.brief.phEmail}
                    className="w-full bg-[var(--background)] text-[var(--foreground)] border border-[var(--card-border)] rounded px-3 py-2 text-xs"
                  />
                </div>

                <label className="flex items-start gap-2 text-xs text-[var(--muted-foreground)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 accent-[var(--primary)]"
                  />
                  <span>{dict.brief.gdprConsent}</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 rounded bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {submitting ? dict.brief.submitting : dict.brief.btnSubmit}
                </button>

                {submitMessage && (
                  <div
                    className={`p-3 rounded border text-xs ${
                      submitMessage.ok
                        ? "border-[var(--success)] text-[var(--success)] bg-[var(--background)]"
                        : "border-[var(--warning)] text-[var(--warning)] bg-[var(--background)]"
                    }`}
                  >
                    {submitMessage.text}
                  </div>
                )}
              </div>
            </form>

            {/* Live Studio Intelligence Panel */}
            <aside className="lg:col-span-5 bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--card-border)] pb-3">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                    {dict.intel.badge}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)]">{dict.intel.subtitle}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-mono border shrink-0 ${confidenceBadgeClass}`}>
                  {intelligence.confidenceScore}% · {dict.intel.confidenceLabel[intelligence.confidenceLevel]}
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted-foreground)]">{dict.intel.kLang}</span>
                  <span className="font-mono font-medium">
                    {LOCALE_META[locale].label} · {LOCALE_META[locale].nativeName}
                  </span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted-foreground)]">{dict.intel.kGeo}</span>
                  <span className="font-mono font-medium">{geo.label}</span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted-foreground)]">{dict.intel.kChannel}</span>
                  <span className="font-mono font-medium">{dict.channels[channelId]}</span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted-foreground)]">{dict.intel.kDisc}</span>
                  <span className="font-mono font-medium">{dict.brief.disciplines[briefDiscipline]}</span>
                </div>
                <div className="flex justify-between gap-2 py-1.5 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted-foreground)]">{dict.intel.kVisualRefs}</span>
                  <span className="font-mono font-medium">{uploadedImages.length} / 3</span>
                </div>
              </div>

              <div className="p-4 rounded bg-[var(--background)] border border-[var(--card-border)] space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                  {dict.intel.profileLabel}
                </div>
                <div className="text-sm font-semibold">{intelligence.profileTitle}</div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {intelligence.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted-foreground)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {intelligence.weakSignalWarning && (
                  <p className="text-xs text-[var(--warning)] pt-1">{dict.intel.noSignalNote}</p>
                )}
              </div>

              <div className="text-xs text-[var(--muted-foreground)] flex items-start gap-2">
                <span className="text-[var(--accent)] font-mono">→</span>
                <span>{intelligence.routingSummary}</span>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-w-lg w-full bg-[var(--card)] border border-[var(--card-border)] rounded-lg overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-32 p-4 flex items-end justify-between"
              style={{
                background: `linear-gradient(135deg, ${activeProject.colors[0]} 0%, ${activeProject.colors[1]} 100%)`,
              }}
            >
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--background)] text-[var(--foreground)]">
                {dict.styles[activeProject.style].name}
              </span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-2.5 py-1 rounded text-xs bg-[var(--background)] text-[var(--foreground)]"
              >
                {dict.portfolio.modal.close}
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div>
                <h3 className="text-lg font-medium">{activeProject.title}</h3>
                <p className="text-[var(--muted-foreground)] font-mono">
                  {activeProject.location} · {dict.portfolio.filters[activeProject.type]}
                  {activeProject.sqm ? ` · ${formatArea(activeProject.sqm, geo.unit, locale)}` : ""}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-mono uppercase text-[var(--muted-foreground)]">
                  {dict.portfolio.modal.beforeAfter}
                </div>
                <p className="leading-relaxed">{activeProject.transformation[locale]}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--card-border)]">
                <div>
                  <div className="font-mono uppercase text-[var(--muted-foreground)]">
                    {dict.portfolio.modal.timeline}
                  </div>
                  <div className="mt-0.5 font-medium">{activeProject.timeline[locale]}</div>
                </div>
                <div>
                  <div className="font-mono uppercase text-[var(--muted-foreground)]">
                    {dict.portfolio.modal.deliverables}
                  </div>
                  <div className="mt-0.5">{activeProject.deliverables[locale]}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => adoptProjectStyle(activeProject)}
                className="w-full py-2.5 rounded bg-[var(--primary)] text-[var(--primary-foreground)] font-medium hover:opacity-90"
              >
                {dict.portfolio.modal.requestSimilar}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
