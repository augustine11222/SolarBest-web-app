# SolarBest Energy

AI-powered solar commerce, installer marketplace, and solar advisory platform for Nigeria and Africa.
Built from PRD v1.0 (May 2026) under the engineering rules in `AGENTS.md`.

## Two source documents — what each one controls

| Document | Role | Used for |
|---|---|---|
| `SolarBest_Energy_PRD.md` | **Product source of truth** | WHAT to build: features (§8), MVP scope (§15), user flows (§12), database entities (§11), success metrics |
| `AGENTS.md` (+ `.agents/rules/`, `Skills/`) | **Engineering operating rules** | HOW to build it: architecture stack, security standards, money handling, AI pipeline, testing bar |

Rule of thumb applied throughout this codebase: **every folder traces to a PRD feature; every implementation choice inside it traces to an AGENTS.md rule.**

## Tech Stack (per AGENTS.md Architecture)

- Next.js 15 (App Router, unified full-stack)
- TypeScript (strict)
- PostgreSQL + Prisma ORM
- NextAuth v5 (JWT strategy, Prisma adapter, Google + credentials)
- Redis (caching/rate limiting)
- Tailwind CSS v4 with generated design tokens
- Vitest (unit/integration), ESLint 9 flat config

## Project Structure → PRD Feature Map

```
src/
├── app/
│   ├── (auth)/                    # 8.1 Authentication (login, register w/ role picker)
│   ├── (customer)/                # Customer journey (PRD §12.1)
│   │   ├── onboarding/            # 8.2 Onboarding flow
│   │   ├── calculator/            # 8.3 Solar Calculator (deterministic engine)
│   │   ├── products/[category]/   # 8.4 Product Catalog + category pages
│   │   ├── kits/                  # 8.5 Curated Solar Kits
│   │   └── products/[productId]/  # 8.6 Product Details Page
│   ├── installers/ + bookings     # 8.12 Installer Booking
│   ├── checkout/                  # 8.8 Cart & Checkout
│   │   └── payments API           # 8.9 Payments (Paystack S2S verified)
│   ├── support/                   # 8.10 AI Assistant + 8.16 WhatsApp Support
│   ├── orders/[id]/tracking/      # 8.11 Map & Tracking, 8.14 Order Tracking
│   ├── warranties/                # 8.15 Warranty Management
│   ├── reviews/                   # 8.17 Reviews & Ratings (API)
│   ├── admin/                     # 8.18 Admin Dashboard (users, installers,
│   │                              #   vendors, products, orders, payments, refunds)
│   ├── installer/                 # 8.13 Installer Dashboard (jobs, earnings, schedule)
│   └── vendor/                    # Vendor dashboard (products, orders, analytics)
├── components/                    # Reusable UI kit (.agents/rules/Design-system.md)
│   ├── ai/ calculator/ cart/ checkout/ installer/ product/
│   ├── reviews/ support/ tracking/ ui/
├── lib/                           # Domain layer — business rules live here, NOT in UI
│   ├── auth/                      # RBAC + ownership guards (Security.md)
│   ├── solar/                     # Deterministic sizing engine (PRD §8.3 example)
│   ├── compatibility/             # 8.7 Smart Compatibility Engine (7 rules)
│   ├── payments/                  # BillingProvider abstraction + Paystack adapter
│   ├── ai/                        # Provider-neutral AI adaptor + moderation + rate limit
│   ├── orders/ installer/ tracking/ reviews/ vendor/ admin/
│   ├── maps/ notifications/ storage/   # Supporting domains
│   └── api.ts errors.ts audit.ts validators.ts
├── Design system/                 # Generated tokens (scripts/generate-css-tokens.js)
└── middleware.ts                  # Edge role-route enforcement

prisma/schema.prisma               # PRD §11 core tables + supporting entities
scripts/seed.js                    # Demo data (admin@solarbest.com / password123)
tests/                             # Critical business logic coverage
public/                            # Static assets
```

## Engineering Rules Enforced (from AGENTS.md)

1. **Type safety first** — strict TS, no `any`; build fails on lint errors.
2. **Server-side authorization mandatory** — every route uses `requireAuth/requireRole` + ownership checks (`src/lib/auth/session.ts`); middleware enforces role-route prefixes.
3. **Business rules in domain modules** — `src/lib/*` holds all logic; components only render.
4. **Payment state verified server-to-server** — Paystack HMAC SHA512 / Flutterwave `verif-hash` checks, provider verify call, amount/currency validation, atomic idempotent transitions (`src/lib/payments/`).
5. **Compatibility is deterministic & auditable** — pure rule functions in `src/lib/compatibility/rules.ts`.
6. **AI never replaces deterministic calculations** — AI providers are explainers behind an adaptor; the calculator owns sizing; prompts pass a filter/moderation gate + rate limit (`src/lib/ai/guard.ts`).
7. **Traceable transitions** — `auditLog()` on payments, bookings, admin actions.
8–10. Simple MVP implementations, integer minor-unit money (`*Minor` + currency), secrets never client-side.

## Getting Started

```bash
npm install
cp .env.example .env.local      # fill DATABASE_URL, NEXTAUTH_SECRET, PAYSTACK + FLUTTERWAVE keys (incl. FLUTTERWAVE_WEBHOOK_HASH)...
npm run db:migrate              # create schema
npm run db:seed                 # demo users/products
npm run dev
```

## Verification Commands

```bash
npm run typecheck    # tsc --noEmit
npm run test:run     # vitest (99 tests)
npm run lint         # eslint flat config
npm run build        # production build (lint + type gates)
```

## Out of Scope (per PRD §7 — do not add without approval)

IoT monitoring, AR roof preview, smart diagnostics, advanced AI recommendations.
