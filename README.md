# TEES British Academy — School Website

A premium, fully responsive website for **TEES British Academy**, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Router.

> **Motto:** Learn • Excel • Succeed

## ✨ Features

- **Modern design system** — navy + gold palette, glassmorphism, gradients, soft shadows, geometric patterns.
- **Premium homepage** — hero with layered imagery & gold "Excellence in Education" seal, highlights, about, academic programmes, why-choose, testimonials carousel, admissions CTA, and news.
- **8 routed pages** — Home, About, Academics, Admissions, Facilities, Gallery, News, Contact (plus a 404).
- **Responsive & mobile-first** — works from 360px up to 1920px+, with a slide-in mobile menu.
- **Accessible** — semantic HTML, labelled forms, keyboard-friendly nav, skip link, reduced-motion support.
- **Performant** — lazy-loaded images with branded fallback, optimised fonts, no heavy image bundles.
- **SEO-ready** — per-page titles/descriptions, Open Graph tags, JSON-LD `School` schema, favicon.

## 🛠 Tech Stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | React 18 + TypeScript          |
| Build tool     | Vite 5                          |
| Styling        | Tailwind CSS 3 (custom tokens)  |
| Animation      | Framer Motion                   |
| Icons          | Lucide React                    |
| Routing        | React Router DOM v6             |

## 📁 Project Structure

```
src/
  assets/
  components/
    common/      # Button, Logo, SectionHeading, SmartImage, Reveal, StatsGrid, SealBadge, PageHero, InquiryForm
    layout/      # Navbar, Footer
    sections/    # Hero, Highlights, About, AcademicProgrammes, WhyChoose, Testimonials, AdmissionsCTA, News
  pages/        # Home, About, Academics, Admissions, Facilities, Gallery, News, Contact, NotFound
  hooks/        # useScrollPosition, useMediaQuery
  data/         # company, navigation, highlights, programmes, whyChoose, testimonials, news, stats, facilities, gallery, images
  types/        # shared TypeScript types
  styles/       # globals.css (design tokens + utilities)
  utils/        # cn, seo
  layouts/      # MainLayout
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Type-check

```bash
npm run typecheck
```

### Production build

```bash
npm run build
```

Output is written to `dist/`.

### Preview the production build

```bash
npm run preview
```

---

## ☁️ Deploying to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install the CLI once globally
npm i -g vercel

# From the project root
vercel
```

Follow the prompts. Vercel will auto-detect Vite and use the settings in `vercel.json`.

### Option B — Vercel Dashboard (Git integration)

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects Vite automatically. Leave all settings at their defaults — `vercel.json` overrides them.
4. Click **Deploy**.

### What `vercel.json` does

| Setting | Purpose |
|---|---|
| `rewrites` | Sends every URL to `index.html` so React Router handles navigation client-side (SPA mode) |
| `headers` on `/assets/*` | `Cache-Control: immutable` — Vite hashes asset filenames, so they can be cached for 1 year |
| `headers` on static files | Same long-lived cache for images, fonts, favicon |
| Security headers | `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`, `Referrer-Policy`, `Permissions-Policy` |

### Environment variables

None are required for the base site. If you later add a backend/API:

1. Add variables in the Vercel project → **Settings → Environment Variables**.
2. Prefix them with `VITE_` to expose them to the frontend, e.g. `VITE_API_URL`.
3. Access them in code via `import.meta.env.VITE_API_URL`.

## 🎨 Customisation

- **Colours & fonts:** `tailwind.config.js` (`colors`, `fontFamily`) and CSS variables in `src/styles/globals.css`.
- **School identity & contact:** `src/data/company.ts` — replace placeholder address, phone, email, hours and social links.
- **Statistics:** `src/data/stats.ts` — figures are illustrative placeholders; replace with verified data.
- **Programmes:** `src/data/programmes.ts`.
- **Testimonials:** `src/data/testimonials.ts` — fictional samples; replace with genuine reviews (with consent). Avatars use initials, so no real people are depicted.
- **News:** `src/data/news.ts` — add new articles to the array to publish them.
- **Facilities / Gallery:** `src/data/facilities.ts`, `src/data/gallery.ts`.
- **Photography:** `src/data/images.ts` — uses Unsplash URLs (verified during setup). Swap with the school's own images by editing the `IMAGES` IDs or pointing `IMG` constants to local assets in `src/assets`.

## ⚠️ Content Notes

Contact details, statistics and testimonials are clearly-marked **placeholders** pending verified school information. Search the codebase for `TODO` and `PLACEHOLDER` to find them.

## 📝 License

Project scaffold for TEES British Academy. Replace placeholder content and photography before publication.
