# STUDIO FORMA — Multilingual Graphic & Interior Design Platform

Multilingual (`en`, `es`, `fr`, `de`, `ru`, `zh`) Next.js 16 App Router application for a Graphic Design and Interior Architecture studio, featuring origin-based style detection (GeoIP + UTM channels) and a guided smart brief workflow.

## Documentation
- [Master Project Plan (v2 — Audited)](./docs/PROJECT_PLAN.md)

## Key Features
- **6 Languages + Localized SEO:** `/en`, `/es`, `/fr`, `/de`, `/ru`, `/zh` with `hreflang` + `x-default`, translated style taxonomies, script-specific typography (`zh`, `ru`, `de`), and zero external Google Fonts dependencies.
- **Origin & Style Intelligence Engine (`src/lib/style-engine.ts`):**
  - Soft GeoIP regional suggestions (reversible in 1 click for VPN users) with localized units (`m²` / `sq ft`) and currencies (`EUR`, `USD`, `RUB`, `CNY`).
  - UTM channel attribution (`?utm_source=pinterest&utm_style=warm_med`).
  - Realistic confidence scoring (`low` / `medium` / `high`).
- **Guided Brief & CRM API (`src/app/api/brief/route.ts`):**
  - Dual discipline selector (`graphic`, `interior`, `integrated`), up to 3 visual styles, up to 3 inspiration image uploads, GDPR consent, and honeypot anti-spam protection.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (auto-redirects to your browser language, or visit `/en`, `/es`, `/fr`, `/de`, `/ru`, `/zh`).
