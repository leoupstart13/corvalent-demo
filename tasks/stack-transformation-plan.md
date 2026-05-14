# Stack Transformation Plan

**Branch:** `refactor/stack-transformation-20260512-0900`
**Date:** 2026-05-12

---

## 3.1 — Summary

| Layer     | Current                              | New                                               |
|-----------|--------------------------------------|---------------------------------------------------|
| Language  | TypeScript 5                         | TypeScript 5 (unchanged)                          |
| Framework | Next.js 16                           | Next.js 16 (unchanged)                            |
| Auth      | NextAuth v5                          | NextAuth v5 (unchanged)                           |
| Database  | Prisma + PostgreSQL                  | Prisma + PostgreSQL — Stripe columns removed      |
| Payments  | Stripe                               | **None** (removed)                                |
| Email     | SendGrid                             | **None** (removed)                                |
| UI        | shadcn/ui + Tailwind CSS v4          | shadcn/ui + Tailwind CSS v4 (unchanged)           |

---

## 3.2 — Files to Remove

**Stripe:**
- `src/lib/stripe.ts`
- `src/app/api/stripe/` (entire directory)
- `src/app/(dashboard)/billing/page.tsx`
- `src/app/(marketing)/pricing/page.tsx`
- `src/components/dashboard/billing-section.tsx`

**Email:**
- `src/lib/email/sendgrid.ts`
- `src/lib/email/` (directory)
- `src/app/api/send-email/route.ts`

---

## 3.3 — New Project Structure

Same as current — only the files above are deleted.

---

## 3.4 — Dependencies to Remove

- `stripe`
- `@stripe/stripe-js`
- `@sendgrid/mail`

---

## 3.5 — Configuration Files to Update

- `package.json` — remove 3 packages, run `npm install`
- `prisma/schema.prisma` — remove `SubscriptionStatus` enum + 3 Stripe fields from `Profile`
- `.env.example` — remove all Stripe + SendGrid variables

---

## 3.6 — Auth

Unchanged. One edit: `src/app/api/auth/register/route.ts` — remove `sendWelcomeEmail` import and call.

---

## 3.7 — Database

Remove from `Profile` model:
- `stripeCustomerId`
- `stripeSubscriptionId`
- `subscriptionStatus`

Remove entirely:
- `SubscriptionStatus` enum

Apply via: `prisma migrate dev -n remove-stripe-fields`

---

## 3.8 — Payments

Skipped.

---

## 3.9 — Email

Skipped.

---

## 3.10 — New `.env.example`

```
# ─── App ─────────────────────────────────────────────────────────────────────
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="Your App"

# ─── Database ─────────────────────────────────────────────────────────────────
DATABASE_URL=

# ─── NextAuth ─────────────────────────────────────────────────────────────────
AUTH_SECRET=
AUTH_URL=http://localhost:3000
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=
```

---

## 3.11 — CLAUDE.md Updates

- Stack line: remove `· Stripe · SendGrid`
- Architecture section: remove Payments and Email bullets
- Security section: remove Stripe-specific guidance
- Pre-flight table: remove Payments/Email rows

---

## 3.12 — Execution Order

| Sub-stage | Action |
|-----------|--------|
| A | Delete Stripe/email files, billing/pricing pages, billing component |
| B | Skipped — no new directories needed |
| C | Remove 3 npm packages, run `npm install` |
| D | Update `prisma/schema.prisma`, `src/config/plans.ts`, `src/config/nav.ts`, `src/app/api/auth/register/route.ts` |
| E | Skipped — auth unchanged |
| F | Run `prisma migrate dev -n remove-stripe-fields` |
| G | Skipped — no payments |
| H | Skipped — no email |
| I | Update `dashboard-nav.tsx`; audit `page.tsx` and `proxy.ts` for leftover references |
| J | Rewrite `.env.example`, update `CLAUDE.md` |
| K | `npm run lint` + `npx tsc --noEmit`, fix errors |
