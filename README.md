# Krili

**Rent what you need. Share what you own.**

Krili is a peer-to-peer rental marketplace that connects people who own rarely used items with people who need them temporarily. Everything is local — rent from neighbors nearby, and payment happens directly between renter and owner at pickup. Krili never holds your money. The app supports English, French, and Arabic (with full right-to-left layout), and is fully responsive from mobile to desktop.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3.3-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.119-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)
[![License: UNLICENSED](https://img.shields.io/badge/license-UNLICENSED-red?style=flat-square)](LICENSE)

![Landing page preview](./docs/screenshots/landing.png)

---

## Table of contents

1. [About the project](#about-the-project)
2. [Features](#features)
3. [Screenshots](#screenshots)
4. [How it works](#how-it-works)
5. [Tech stack](#tech-stack)
6. [Architecture and project structure](#architecture-and-project-structure)
7. [Getting started](#getting-started)
   - [Prerequisites](#prerequisites)
   - [Installation](#installation)
   - [Environment variables](#environment-variables)
   - [Available scripts](#available-scripts)
8. [Internationalization](#internationalization)
9. [Design system](#design-system)
10. [Responsive design](#responsive-design)
11. [Testing and quality](#testing-and-quality)
12. [Deployment](#deployment)
13. [Roadmap / future improvements](#roadmap--future-improvements)
14. [Known limitations](#known-limitations)
15. [Contributing](#contributing)
16. [Team](#team)
17. [License](#license)
18. [Contact / support](#contact--support)

---

## About the project

**Problem:** People own rarely used items — power tools, camping gear, cameras, party supplies — that sit idle most of the time. Others need those same items for a day or a weekend but don't want to buy them.

**Idea:** Krili connects owners and renters in the same neighborhood. It's a peer-to-peer rental marketplace where you can discover items around you and rent them directly from their owners. There is no online payment: you settle with the owner in cash or by transfer when you collect the item.

**Who it's for:**

- **Renters:** Discover useful items nearby, compare daily prices, check availability, and send a rental request.
- **Owners:** List your rarely used items, manage incoming requests, and earn extra income from neighbors.

Krili is designed for Algeria and is built from the ground up to support three languages: English, French, and Arabic, including full right-to-left (RTL) layout for Arabic.

---

## Features

### For renters

- **Search and discover:** Search items by keyword, category, city, and price range.
- **Category browsing:** Browse items by category (Photography, Tools & Equipment, Event Equipment, Camping & Outdoor, Sports & Leisure, Electronics, Musical Instruments, Party Supplies).
- **Daily pricing:** Every listing shows its daily rental price (in DZD) up front — no hidden costs.
- **Request dates:** Select start and end dates and send a rental request to the owner.
- **My Rentals:** Track your active, pending, accepted, and past rental requests.

### For owners

- **List an item:** Create a listing with title, description, category, photos, daily price, city, and rental conditions.
- **Manage requests:** View incoming rental requests and accept or reject them.
- **Earn:** Publish items you rarely use and earn income from neighbors.

### Platform

- **Authentication:** Sign up and sign in via Supabase Auth (email/password).
- **Multilingual:** English (en), French (fr), and Arabic (ar). All interface text comes from translation dictionaries — nothing is hardcoded.
- **RTL support:** Arabic is fully right-to-left. The document `dir` attribute switches to `rtl`, directional icons (arrows, chevrons) mirror, and logical CSS properties (`start`, `end`, `ps`, `pe`) are used throughout.
- **Responsive design:** Works on mobile (360px), tablet (768px), laptop (1024px), and desktop (1440px+). No horizontal scrolling at any width.
- **Design system:** A restrained forest-green and emerald palette with warm off-white backgrounds, consistent border radius (`rounded-xl`, `rounded-2xl`), and subtle shadows.

---

## Screenshots

| Section | Screenshot | Notes |
|---------|------------|-------|
| Landing page | `docs/screenshots/landing.png` | Hero, search, categories, featured listings, CTA band |
| Explore page | `docs/screenshots/explore.png` | Search, filters, listing grid |
| Listing detail | `docs/screenshots/listing.png` | Single item detail and request form |
| Sign up | `docs/screenshots/signup.png` | Account creation form |
| My Rentals | `docs/screenshots/my-rentals.png` | Renter request history |
| Mobile | `docs/screenshots/mobile.png` | 360px mobile view |
| Arabic (RTL) | `docs/screenshots/ar.png` | Arabic language, RTL layout |

Place screenshot files in `docs/screenshots/` and update the paths above. Suggested sizes: desktop 1440×900 px, mobile 390×844 px. See `docs/README.md` for details.

---

## How it works

Krili is a three-step process:

1. **Find an item** — Search cameras, tools, gear, and more from owners in your city.
2. **Request your dates** — Send the owner your start and end dates and agree on the details directly.
3. **Pay on pickup** — No online payment. Settle with the owner when you collect the item.

```mermaid
sequenceDiagram
    participant R as Renter
    participant L as Listing
    participant O as Owner
    participant P as Platform (Krili)

    R->>L: Browse and search items
    L->>R: Show availability and daily price
    R->>O: Send rental request (start/end dates)
    O->>P: Accept or reject request
    P->>R: Notify of decision
    R->>O: Collect item and pay directly (cash or transfer)
    O->>P: Mark rental completed
```

Rental request lifecycle (statuses enforced by the database trigger):

```
pending → accepted → completed
pending → rejected
```

Once accepted or rejected, the request details (listing, renter, dates, price) are immutable.

---

## Tech stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend framework | Next.js | 16.4.6 | App Router, React server & client components |
| React | React | 19.3.0 | UI library |
| Styling | Tailwind CSS | 4.3.3 | Utility-first CSS (Turbopack) |
| TypeScript | TypeScript | 5 | Static type checking |
| UI primitives | Radix UI | Multiple | Accessible dialog, dropdown, select, popover, etc. |
| Icons | lucide-react | 1.78.0 | Icon library |
| Forms | react-hook-form | 7.92.0 | Form management |
| Form validation | zod | 4.6.7 | Schema validation |
| Auth / database | Supabase | 2.119.2 | Auth, database, storage |
| Dates | date-fns | 4.4.0 | Date formatting and parsing |
| Notifications | sonner | 2.0.8 | Toast notifications |
| Fonts | Inter + Noto Sans Arabic | — | next/font/google (Latin + Arabic) |

**Package manager:** npm (from `package.json` scripts). No lockfile preference is enforced.

---

## Architecture and project structure

```
krili/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── page.tsx         # Landing page
│   │   ├── explore/         # Browse & search listings
│   │   ├── explore/[id]/    # Listing detail
│   │   ├── login/           # Sign in
│   │   ├── signup/          # Sign up
│   │   ├── auth/callback/   # Supabase auth callback (route handler)
│   │   ├── create-listing/  # Owner: create a listing
│   │   ├── my-listings/     # Owner: manage listings
│   │   ├── my-rentals/      # Renter: view rentals
│   │   ├── my-rentals/[id]/ # Rental detail
│   │   └── layout.tsx       # Root layout (fonts, LocaleProvider, metadata)
│   ├── components/
│   │   ├── krili/           # Krili-specific components
│   │   │   ├── navbar.tsx   # Top navigation (logo, links, language switcher)
│   │   │   ├── footer.tsx   # Site footer
│   │   │   ├── search-bar.tsx
│   │   │   ├── listing-card.tsx
│   │   │   ├── category-nav.tsx
│   │   │   ├── auth-layout.tsx   # Shared auth page shell
│   │   │   ├── auth-form-field.tsx
│   │   │   ├── image-upload.tsx
│   │   │   └── avatar-dialog.tsx
│   │   └── ui/              # shadcn-style primitives (button, input, card, etc.)
│   ├── lib/
│   │   ├── i18n.ts          # Translation dictionaries (en, fr, ar) + TranslationKey type
│   │   ├── theme.ts         # Design tokens (colors, radius, spacing, typography)
│   │   ├── format.ts        # Price/date formatting helpers
│   │   ├── data.ts          # Static category presentation (labels + icons)
│   │   ├── hooks/
│   │   │   ├── use-language.tsx   # Locale context + RTL detection
│   │   │   ├── use-auth-user.ts   # Supabase auth user
│   │   │   ├── use-my-profile.ts  # Signed-in user profile
│   │   │   └── use-categories.ts  # Categories with static fallback merge
│   │   └── supabase/
│   │       ├── client.ts        # Browser Supabase client
│   │       ├── server.ts        # Server Supabase client
│   │       ├── queries.ts       # Read queries (listings, categories, requests)
│   │       ├── mutations.ts     # Write mutations
│   │       ├── storage.ts       # Storage bucket helpers
│   │       ├── database.types.ts# Generated Supabase types
│   │       └── migrations/      # SQL migrations (schema + RLS + seed)
│   └── proxy.ts             # Next.js proxy route
├── public/
│   ├── brand/               # Logo and brand assets
│   └── images/hero/         # Hero section images
├── docs/
│   ├── supabase-setup.md    # Supabase project setup guide
│   └── screenshots/         # README screenshots (add .gitkeep)
├── .env.example             # Example environment variables
├── next.config.ts           # Next.js config (images, turbopack)
├── tsconfig.json            # TypeScript config (@/* alias → ./src/*)
├── tailwind.config.ts       # Tailwind CSS config (v4)
└── package.json             # Dependencies and scripts
```

### Data flow

1. **UI layer** — React components in `src/app/` and `src/components/` call data hooks or queries directly.
2. **Data layer** — `src/lib/supabase/queries.ts` uses the browser Supabase client (`createBrowserClient`) to read published listings and categories. Row Level Security (RLS) ensures anonymous users can only read published listings, and authenticated users can only manage their own data.
3. **Database** — Supabase Postgres with tables: `profiles`, `categories`, `listings`, `rental_requests`. RLS policies and triggers enforce business rules (e.g., renters can't request their own listing, request details are immutable after creation).
4. **Auth** — Supabase Auth handles signup/signin. On signup, a database trigger (`handle_new_user`) creates a matching `profiles` row.

---

## Getting started

### Prerequisites

- **Node.js** — No version is pinned in `package.json` (no `engines` field or `.nvmrc` present). Node.js 18 or 20 is recommended.
- **npm** — Comes with Node.js.
- **Supabase account** — Required for the full backend (auth, database, storage). The free tier is sufficient.

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd krili
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Copy `.env.example` to `.env` and fill in your Supabase credentials:

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` with your Supabase project URL and publishable (anon) key.

4. **Set up the database:**

   The schema lives in `src/lib/supabase/migrations/0001_initial_schema.sql` and storage bucket setup in `0002_storage.sql`. Apply them via the Supabase SQL Editor or the Supabase CLI:

   ```bash
   # Option A: Supabase CLI
   supabase login
   supabase link --project-ref <project-ref>
   supabase db push

   # Option B: Paste into Supabase SQL Editor
   # Run 0001_initial_schema.sql, then 0002_storage.sql
   ```

   The migration creates tables, enables RLS, adds triggers (auto-profile creation on signup, rental request guard), and seeds three categories.

5. **Generate TypeScript types (optional but recommended):**

   ```bash
   npx supabase gen types typescript --project-id <project-ref> --schema public \
     > src/lib/supabase/database.types.ts
   ```

6. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Environment variables

All environment variables are read from `.env`. Create one from `.env.example`:

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL | `https://xxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable (anon) key | `sb_publishable_...` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Fallback anon key | `...` |
| `NEXT_PUBLIC_SITE_URL` | No | Site URL for auth redirects | `http://localhost:3000` |
| `NEXT_PUBLIC_SUPABASE_REDIRECT_URI` | No | OAuth redirect URI | `http://localhost:3000/auth/callback` |

The `.env` file is gitignored (`.env*` is in `.gitignore`, but `.env.example` is explicitly kept). Never commit real secrets.

### Available scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Next.js development server with Turbopack |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

There is no `test` script — no test framework is installed.

---

## Internationalization

Krili supports three locales: **English (en)**, **French (fr)**, and **Arabic (ar)**.

### How it works

- All translation dictionaries live in `src/lib/i18n.ts`.
- Every translatable string has a key in the `TranslationKey` union type.
- Components must never hardcode user-facing text — they call `tx("key")` from `useLanguage()`.
- The `LocaleProvider` (in `src/lib/hooks/use-language.tsx`) manages the current locale, persists it to `localStorage`, and sets `document.dir` and `document.lang` accordingly.

### Adding a new language

1. Add the locale code to the `Locale` type and the `locales` array in `src/lib/i18n.ts` and `src/lib/theme.ts`.
2. Add translations for every existing key in the new locale object.
3. Update the `LANGUAGES` array in components that render a language picker (e.g., `navbar.tsx`, `footer.tsx`).

### RTL support

- When Arabic is selected, `document.documentElement.dir` is set to `"rtl"` and `lang` to `"ar"`.
- Directional CSS uses logical properties: `ps-*/pe-*` (padding), `ms-*/me-*` (margin), `start-*/end-*`, `text-start`, `border-s`.
- Directional icons (arrows, chevrons) use `rtl:rotate-180` or `rtl:-scale-x-100` to mirror.
- Email and password inputs keep `dir="ltr"` so typed text displays correctly regardless of page direction.

---

## Design system

Krili uses a restrained forest-and-emerald palette pulled from the logo. Tokens are defined in `src/app/globals.css` (Tailwind v4 `@theme` inline) and mirrored in `src/lib/theme.ts` for JS consistency.

### Colors

| Role | Hex | Usage |
|------|-----|-------|
| Forest | `#14452F` | Headings, navbar text, primary buttons, dark CTA band, footer |
| Emerald | `#1FA44B` | Icons, links, hover/focus states, search focus ring, available badges |
| Orange | `#F59E0B` | Prices, "Featured" badges, step numbers, small accents |
| Mint | `#F0F7F3` | Pale section background |
| Offwhite | `#FAFAF7` | Warm base background |

<svg width="120" height="24" viewBox="0 0 120 24" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="30" height="24" fill="#14452F" />
  <rect x="30" y="0" width="30" height="24" fill="#1FA44B" />
  <rect x="60" y="0" width="30" height="24" fill="#F59E0B" />
  <rect x="90" y="0" width="30" height="24" fill="#F0F7F3" />
</svg>

### Typography

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| Display XL | 40px | 700 | Landing hero |
| Display LG | 32px | 700 | Major page titles |
| Heading 1 | 28px | 650 | Page headings |
| Heading 2 | 24px | 600 | Section headings |
| Heading 3 | 20px | 600 | Card headings |
| Body | 14px | 400 | Descriptions |
| Caption | 13px | 400 | Metadata |

Fonts: **Inter** (Latin) and **Noto Sans Arabic** (Arabic), loaded via `next/font/google` in `src/app/layout.tsx`.

### Border radius

| Token | Value | Usage |
|-------|-------|-------|
| XS | 4px | Small indicators |
| SM | 8px | Inputs, compact buttons |
| MD | 12px | Standard buttons |
| LG | 16px | Listing cards |
| XL | 20px | Large cards, dialogs |
| 2XL | 24px | Hero containers |
| Full | 9999px | Pills, circular controls |

Tokens are defined in `src/app/globals.css` and mirrored in `src/lib/theme.ts` so JS (e.g., `cva` variants) stays in sync with CSS.

---

## Responsive design

| Breakpoint | Behavior |
|------------|----------|
| Mobile (< 640px) | Stacked layouts, search bar stacks vertically, listing cards 1–2 columns, hero simplifies to 2 images, category chips scroll horizontally |
| Tablet (640–1023px) | Two-column listing grids, category chips may wrap |
| Desktop (≥ 1024px) | Four-column listing grids, full navigation, side-by-side CTA band |
| Wide (≥ 1280px) | Full desktop experience with maximum width 1280px |

All sections use a shared `Container` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`) so left edges align across the page. No horizontal scrolling at any breakpoint.

---

## Testing and quality

- **TypeScript:** `tsc --noEmit` (strict mode) — run as part of `next build`.
- **Lint:** `npm run lint` (ESLint with `eslint-config-next`).
- **Tests:** No test framework is installed. There is no `test` script in `package.json`.

Code style follows the existing component conventions: functional components, Tailwind utility classes, logical CSS properties for RTL, and no hardcoded user-facing strings.

---

## Deployment

Krili is a Next.js App Router application. The easiest deployment target is Vercel:

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Add the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy.

Build command: `npm run build`
Output: `.next/` directory
Install command: `npm install`

No Dockerfile or Docker Compose is present. No CI configuration file exists in the repository.

---

## Roadmap / future improvements

The following items are planned based on the task specification. Items marked ☐ are not yet implemented in the codebase.

- [ ] Reviews and ratings
- [ ] In-app messaging
- [ ] Notifications
- [ ] Availability calendar
- [ ] Owner verification
- [ ] Favorites page
- [ ] Map view

---

## Known limitations

- **No online payments:** Payment happens directly between renter and owner at pickup. The platform never holds or processes money.
- **No tests:** No test framework is installed.
- **No CI/CD:** No continuous integration configuration exists in the repository.
- **Supabase setup required:** The database schema migrations exist but must be applied against a real Supabase project. Type generation from the live schema is optional.
- **Demo data:** The frontend fetches from Supabase; if no backend is connected, listings may be empty.

---

## Contributing

1. Fork the repository and create a feature branch from `main`.
2. Make your changes following the existing code conventions:
   - Use Tailwind utility classes and design tokens from `src/app/globals.css` / `src/lib/theme.ts`.
   - Never hardcode user-facing text — add keys to `src/lib/i18n.ts` in all three locales (en, fr, ar).
   - Use logical CSS properties (`start`, `end`, `ps`, `pe`, `text-start`, `border-s`) for RTL support.
   - Keep components small and reuse existing `src/components/ui/*` primitives.
3. Run `npm run lint` and `npm run build` before submitting.
4. Open a pull request describing the change.

### Adding translations

1. Add the new key to the `TranslationKey` union in `src/lib/i18n.ts`.
2. Add the translated string to the `en`, `fr`, and `ar` objects.
3. Use `tx("your.new.key")` in components.

---

## Team

| Name | Role | Contact |
|------|------|---------|
| Khatir Redha | — | r.khatir@esi-sba.dz |
| MOHAMEDbelghait | — | belghaitmohamd1@gmail.com |
| Krili Design Agent | — | design@krili.local |

Roles are not yet defined in the repository — see the contributing section for how to get involved.

---

## License

No license file (`LICENSE`) exists in the repository. The project is currently unlicensed — all rights reserved by default. Add a `LICENSE` file to clarify usage terms.

### Acknowledgements

- Fonts: **Inter** (Latin) and **Noto Sans Arabic** (Arabic), via `next/font/google`.
- Icons: **lucide-react**.
- Icons and images: Unsplash (category representative photos in `src/lib/data.ts`), Hero section SVGs created in-house.
- UI primitives: **Radix UI** (accessible components).

---

## Contact / support

For questions, issues, or contributions, open an issue or pull request on the repository. Team contact emails are listed in the [Team](#team) section.
