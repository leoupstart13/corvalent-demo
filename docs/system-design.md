# System Design — Upstart13 AI Foundry

## Product Overview

**Upstart13 - AI Foundry** is a SaaS platform and seed repository providing a unified AI integration layer for teams building production AI applications. It eliminates boilerplate for auth, payments, email, and multi-provider AI integration so teams can ship working AI products in days instead of weeks.

**Target users:** Product teams, AI engineers, and technical founders who want a solid, extensible foundation rather than assembling one from scratch.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js 16 App Router                 │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  (marketing) │  │  (dashboard) │  │     (auth)    │  │
│  │  Public site │  │  App shell   │  │  Login/signup │  │
│  └──────────────┘  └──────────────┘  └───────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │                   API Routes                      │   │
│  │  /api/auth  /api/stripe  /api/send-email          │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
         │               │               │
         ▼               ▼               ▼
   ┌──────────┐   ┌──────────────┐  ┌──────────────┐
   │ PostgreSQL│   │    Stripe    │  │  SendGrid    │
   │ (Prisma) │   │  (Payments)  │  │   (Email)    │
   └──────────┘   └──────────────┘  └──────────────┘
         │
         ▼
   ┌──────────────────────────────────┐
   │      AI Provider Layer           │
   │  OpenAI · Anthropic · Google     │
   │  Mistral · Groq · Cohere         │
   └──────────────────────────────────┘
```

---

## Stack

| Layer      | Technology                   | Version |
| ---------- | ---------------------------- | ------- |
| Framework  | Next.js (App Router)         | 16      |
| Language   | TypeScript                   | 5       |
| Styling    | Tailwind CSS                 | v4      |
| Components | shadcn/ui                    | latest  |
| Auth       | NextAuth v5 + Prisma adapter | v5      |
| Database   | Prisma + PostgreSQL          | latest  |
| Payments   | Stripe                       | latest  |
| Email      | SendGrid (`@sendgrid/mail`)  | latest  |
| Forms      | React Hook Form + Zod        | latest  |
| Icons      | Lucide React                 | latest  |
| Toasts     | Sonner                       | latest  |
| AI SDK     | Per-provider (see AI layer)  | —       |

---

## Authentication Flow

```
User → /login or /register
         │
         ▼
   NextAuth v5 handlers
   (/api/auth/[...nextauth])
         │
   ┌─────┴──────────┐
   │                │
   ▼                ▼
OAuth providers   Credentials
(Google, GitHub)  (email/password)
         │                │
         └────────┬────────┘
                  ▼
         Prisma adapter
         stores session + user
                  │
                  ▼
         Session cookie →
         server components read
         via auth() from @/lib/auth
```

**Key files:**

- `src/lib/auth.ts` — NextAuth configuration, providers, callbacks
- `src/app/(auth)/login/page.tsx` — Login page
- `src/app/(auth)/register/page.tsx` — Registration page
- `src/app/api/auth/register/route.ts` — Email/password registration handler
- `src/components/auth/login-form.tsx` — Login form component
- `src/components/auth/register-form.tsx` — Register form component

---

## Database Layer (Prisma)

Prisma ORM with PostgreSQL. Single server-side client.

| File                    | Purpose                                    |
| ----------------------- | ------------------------------------------ |
| `src/lib/prisma.ts`     | Prisma client singleton (server-side only) |
| `prisma/schema.prisma`  | Database schema with models and enums      |
| `prisma.config.ts`      | Datasource URL and migration config        |
| `src/generated/prisma/` | Generated Prisma client (do not edit)      |

**Rule:** Never import the Prisma client in browser code. Run `prisma generate` after schema changes.

---

## Payments Flow (Stripe)

```
User clicks "Upgrade" in /billing
         │
         ▼
POST /api/stripe/checkout
  → creates Stripe Checkout Session
  → returns { url }
         │
         ▼
Redirect to Stripe-hosted checkout
         │
         ▼
Stripe webhook → POST /api/stripe/webhook
  → verifies signature
  → updates user subscription via Prisma
         │
         ▼
User returns to /dashboard
```

**Key files:**

- `src/lib/stripe.ts` — Stripe client singleton
- `src/app/api/stripe/checkout/route.ts` — Checkout session creation
- `src/app/api/stripe/webhook/route.ts` — Webhook handler
- `src/config/plans.ts` — Plan definitions (names, prices, features)
- `src/app/(dashboard)/billing/page.tsx` — Billing UI
- `src/components/dashboard/billing-section.tsx` — Billing component

---

## Email Layer (SendGrid)

Transactional email via `@sendgrid/mail`. Helper at `src/lib/email/sendgrid.ts`.

**Triggered by:** Registration, password reset, billing events.

**API route:** `POST /api/send-email` — accepts `{ to, subject, text, html }`.

---

## AI Provider Layer

The unified AI integration layer sits at `src/lib/ai/`. Providers are configured via environment variables. Before writing any AI integration code, use Context7 MCP to fetch current SDK documentation.

**Supported providers:** OpenAI, Anthropic, Google Gemini, Mistral, Groq, Cohere.

**Pattern:**

```typescript
import { createAIClient } from "@/lib/ai";

const ai = createAIClient({
  provider: "anthropic",
  model: "claude-opus-4-6",
});
```

**Known SDK import:** `import { GoogleGenAI, Type } from "@google/genai"` (NOT the deprecated `@google/generative-ai`).

---

## Route Structure

```
src/app/
├── (marketing)/          # Public marketing pages
│   ├── layout.tsx        # SiteHeader + SiteFooter
│   ├── page.tsx          # Landing page
│   └── pricing/          # Pricing page (stub)
│
├── (auth)/               # Unauthenticated pages
│   ├── layout.tsx        # Centered auth layout
│   ├── login/page.tsx    # Login
│   └── register/page.tsx # Registration
│
├── (dashboard)/          # Authenticated app (redirects to /login if no session)
│   ├── layout.tsx        # DashboardNav + DashboardHeader + auth guard
│   ├── dashboard/page.tsx # Overview page
│   ├── billing/page.tsx  # Billing & subscription
│   └── settings/         # Account settings (stub)
│
└── api/
    ├── auth/[...nextauth]/route.ts  # NextAuth handler
    ├── auth/register/route.ts       # Email/password registration
    ├── stripe/checkout/route.ts     # Stripe checkout session
    ├── stripe/webhook/route.ts      # Stripe webhook handler
    └── send-email/route.ts          # Email sending
```

---

## Component Structure

```
src/components/
├── ui/                   # shadcn/ui primitives (do not modify)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── badge.tsx
│   └── ...
│
├── layout/               # Structural layout components
│   ├── site-header.tsx   # Public marketing header
│   ├── site-footer.tsx   # Public marketing footer
│   ├── dashboard-nav.tsx # App sidebar navigation
│   ├── dashboard-header.tsx # App top bar (user menu)
│   └── theme-toggle.tsx  # Dark/light mode switch
│
├── auth/                 # Auth feature components
│   ├── login-form.tsx
│   └── register-form.tsx
│
├── dashboard/            # Dashboard feature components
│   └── billing-section.tsx
│
└── providers.tsx         # SessionProvider, ThemeProvider, Toaster
```

---

## Configuration

| File                          | Purpose                                  |
| ----------------------------- | ---------------------------------------- |
| `src/config/site.ts`          | App name, URL, description, social links |
| `src/config/plans.ts`         | Stripe plan definitions                  |
| `src/lib/validations/auth.ts` | Zod schemas for auth forms               |
| `src/lib/utils.ts`            | `cn()` helper (clsx + tailwind-merge)    |

---

## Environment Variables

```bash
# App
NEXT_PUBLIC_APP_NAME="Upstart13 - AI Foundry"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"

# Auth
AUTH_SECRET=                    # NextAuth secret (generate with: openssl rand -base64 32)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Database (Prisma)
DATABASE_URL=postgresql://user:password@localhost:5432/u13_ai_foundation

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# SendGrid
SENDGRID_API_KEY=
SENDGRID_FROM_EMAIL=

# AI Providers
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
```

---

## Design System

The UI follows a strict design system documented in `docs/design-system/`:

| File                 | Covers                                            |
| -------------------- | ------------------------------------------------- |
| `00-overview.md`     | Brand identity, golden rules, anti-patterns       |
| `01-foundations.md`  | Colors (CSS variable tokens), typography, spacing |
| `02-components.md`   | Buttons, cards, badges, tabs                      |
| `03-forms.md`        | React Hook Form + Zod patterns                    |
| `04-dialogs.md`      | Modal and dialog patterns                         |
| `05-data-display.md` | Tables, metric cards, empty states                |
| `06-navigation.md`   | Sidebar, nav items, page headers                  |
| `07-feedback.md`     | Loading skeletons, toasts, error states           |
| `08-page-layouts.md` | Dashboard, settings, auth, detail page layouts    |

**Non-negotiable rules:**

- All colors via CSS variable tokens only (never `bg-gray-*`, `text-zinc-*`, etc.)
- Border radius: `rounded-sm` (4px) by default; `rounded-full` for avatars only
- One primary CTA per page section
- Lucide icons only, `strokeWidth={1.5}`, default `size-4`
- Every page has a `border-b border-border px-6 py-5` header

---

## Git Conventions

**Branch naming:** `feature/description`, `fix/description`, `docs/description`, `refactor/description`

**Commit format (Conventional Commits):**

```
feat(auth): add google oauth
fix(stripe): correct webhook handler
docs(system): add system design doc
```

**Never commit:** `.env`, `.env.local`, `.next/`, `node_modules/`, `dist/`, `coverage/`

---

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npx prettier --write .   # Format all files
npx tsc --noEmit     # Type-check without emitting
```
