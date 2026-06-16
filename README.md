# MediTrace — Patient Health Portal (Web)

A modern, FHIR-aligned patient health portal (MyChart-inspired). This is the **Phase 1 scaffold**: the full front-end app router structure, a modernized healthcare design system, and realistic **dummy data** throughout. No backend or database yet — every screen reads from `lib/dummy-data.ts`.

## Tech stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS v3** + **shadcn/ui** (classic Radix components)
- **next-intl** (English + Bahasa Indonesia, cookie-based locale, no URL prefix)
- **TanStack Query v5**, **Zustand** (account/proxy switcher)
- **React Hook Form + Zod**, **Recharts**, **lucide-react**
- **next-themes** (light / dark mode)

## Design system — "Calm Clinical"

Generated with the `ui-ux-pro-max` healthcare profile (Accessible & Ethical, WCAG-minded).

- **Primary:** teal `#0891B2` · **Accent:** health green `#059669`
- Semantic tokens (`success` / `warning` / `info` / `destructive`) defined as HSL CSS variables in `app/globals.css` and mapped in `tailwind.config.ts`. **Use semantic Tailwind classes, never raw hex.**
- **Type:** Figtree (headings) + Noto Sans (body)
- Full light + dark theme, `prefers-reduced-motion` respected.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
app/
  (public)/        Landing, features, how-it-works, help, about, login, signup
  (portal)/        Authenticated portal (sidebar shell)
    dashboard/
    health/        results (+[id]), medications, allergies, immunizations,
                   conditions, vitals, documents
    appointments/  list, schedule (wizard), [id], video, find-care
    messages/      inbox, [threadId], new
    billing/       list, [id], pay/[id], estimates
    sharing/       hub, share-everywhere, connected, request-copy, export
    family/        list, add, [memberId]
    profile/       profile, security, notifications, language, connected-apps
  share/[code]/    Public "Share Everywhere" provider view (no auth, no app chrome)
components/
  ui/              shadcn/ui primitives
  layout/          Sidebar, TopNav, NotificationDrawer, AccountSwitcher, etc.
  shared/          PageHeader, StatusBadge, EmptyState, StatCard
lib/               dummy-data, types, format, nav, utils
store/             Zustand account (proxy) store
messages/          en.json, id.json (next-intl)
i18n/request.ts    next-intl request config (locale from NEXT_LOCALE cookie)
```

## Notes & next steps

- All actions (refills, payments, sending messages, booking, sharing) are **mocked** with `toast` feedback — no network calls.
- **AI enhancements** (plain-language result explanations, message draft assist) are present as UI with mock output; wire to the Anthropic API (`claude-sonnet-4-6`) in a later phase.
- Phase 2+ from the brief: real Keycloak auth, the Spring Boot + HAPI FHIR backend, database schema, and live data.

> ⚠️ **shadcn/ui must stay pinned to the classic (Radix + Tailwind v3) registry.** Running `shadcn@latest` here installs the Tailwind-v4 / Base UI "base-nova" components, which are incompatible with this Tailwind v3 project. Use `npx shadcn@2.1.0 add <component>`.
