# AGENTS.md

Upstart13 AI Foundation — seed repository for rapid prototyping of Upstart13 AI projects. Provides a unified AI integration layer (multiple providers), agentic framework connectors, and AI-assisted coding guidelines for consistency across teams.

**Stack:** Next.js 16 (App Router) · TypeScript 5 · NextAuth v5 · Prisma + PostgreSQL · Stripe · SendGrid · shadcn/ui · Tailwind CSS v4 · react-hook-form · Zod

## Commands

```bash
# ─── Database (Docker) ──────────────────────────
docker compose up -d     # Start PostgreSQL (first-time pulls image)
docker compose down      # Stop PostgreSQL (data persists in volume)

# ─── App ─────────────────────────────────────────
npm install              # Install all deps (runs prisma generate via postinstall)
npm run dev              # Next.js dev server
npm run build            # Production build
npm run lint             # Lint with ESLint
npx prettier --write .   # Format (Prettier + tailwindcss plugin)
npx tsc --noEmit         # Type-check without emitting

# ─── Database (Prisma) ──────────────────────────
npm run db:migrate       # Run Prisma migrations (dev)
npm run db:push          # Push schema to DB without migrations
npm run db:seed          # Seed the database
npm run db:studio        # Open Prisma Studio GUI

# ─── Security ───────────────────────────────────
npm audit                                          # Check npm advisory database
osv-scanner --lockfile package-lock.json           # Scan against NVD/GHSA/OSV (brew install osv-scanner)
```

## Verification

After making changes, verify your work:

- Run `npm run lint` after code changes
- Run `npx tsc --noEmit` to confirm no type errors
- For API routes: test with `curl` against the dev server to confirm response shape
- For UI changes: take a screenshot and compare against intended design
- Only run `npm run build` when explicitly requested or when verifying a full production build

## Code Style

- Double quotes, not single quotes
- Named exports only — NEVER use default exports
- Use `type` imports for type-only imports (`import type { Foo } from "..."`)
- Files: `kebab-case.ts` — Next.js routes follow App Router conventions (`page.tsx`, `layout.tsx`, `route.ts`)
- Prefix unused params with `_`
- Path alias `@/*` maps to `src/*` — always use it for internal imports

---

## IMPORTANT: UI / Frontend Rules

**YOU MUST do ALL THREE of the following before writing ANY UI code — no exceptions:**

1. **Invoke the `frontend-design` skill** — `/frontend-design` with a description of what to build
2. **Read `docs/design-system/00-overview.md`** — always, for every UI task
3. **Read the relevant design system file(s) for the specific component type** (see Pre-Flight table)

This applies to: new pages, component modifications (even small ones), layout changes, forms, modals, cards, tables, icons, navigation — any React/JSX/TSX that renders visible UI.

### Design System Quick Reference

| File                                    | Read when building                                   |
| --------------------------------------- | ---------------------------------------------------- |
| `docs/design-system/00-overview.md`     | **Always** — philosophy, golden rules, anti-patterns |
| `docs/design-system/01-foundations.md`  | Colors, typography, spacing, icons                   |
| `docs/design-system/02-components.md`   | Buttons, cards, badges, dropdowns, tabs              |
| `docs/design-system/03-forms.md`        | Any form, input, select, checkbox, radio             |
| `docs/design-system/04-dialogs.md`      | Any dialog, modal, confirmation, sheet               |
| `docs/design-system/05-data-display.md` | Tables, metric cards, empty states, code blocks      |
| `docs/design-system/06-navigation.md`   | Sidebar, nav items, page headers, breadcrumbs        |
| `docs/design-system/07-feedback.md`     | Loading states, toasts, error states, progress       |
| `docs/design-system/08-page-layouts.md` | New pages, auth pages, settings, detail views        |

### Non-Negotiable UI Rules (the short list — full rules in design system)

- **NEVER hardcode colors.** Always use CSS variable tokens: `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `bg-accent`, `text-accent`, `border-border`, etc.
- **NEVER use large rounded corners.** Default is `rounded-sm` (4px). Avatars only get `rounded-full`.
- **NEVER use `bg-gray-*`, `text-zinc-*`, `border-slate-*`** — use semantic tokens only.
- **shadcn/ui is the component library.** Always use shadcn/ui components before building custom ones. Install: `npx shadcn@latest add <component>`
- **One primary CTA per page section.** Everything else is `secondary` or `ghost`.
- **Tailwind CSS utility classes only** — no custom CSS unless absolutely necessary.
- **Responsive design**: mobile, tablet, and desktop.
- **Every page has a page header** with `border-b border-border px-6 py-5` — title + optional subtitle + optional action.
- **Lucide icons only** — `import { IconName } from "lucide-react"`, always `strokeWidth={1.5}`, default `size-4`.

---

## Architecture

- **Auth**: NextAuth v5 with Prisma adapter. Providers: Google, GitHub, Credentials (email/password with bcrypt). Auth config at `src/lib/auth.ts`. Custom pages at `/login`.
- **Database**: Prisma ORM with PostgreSQL. Client at `src/lib/prisma.ts`. Schema at `prisma/schema.prisma`. Generated types at `src/generated/prisma/`. Config at `prisma.config.ts`. Never import Prisma client in browser code.
- **Payments**: Stripe. Client at `src/lib/stripe.ts`. Use server-side Stripe for API calls.
- **Email**: SendGrid via `@sendgrid/mail`.
- **AI providers**: Integrate via the unified AI layer. Use Context7 MCP to look up current SDK docs before writing any AI integration code.
- **API routes**: All under `src/app/api/`, return `NextResponse.json()`.
- **Security**: Run `/security-review` before creating PRs. `osv-scanner` is a required dependency (`brew install osv-scanner`). See Security section below.

## Security

- Every API route (`src/app/api/**/route.ts`) MUST call `auth()` before any data access — exception: webhooks and explicitly public endpoints
- Every database query on user data MUST scope by `userId` — no unscoped queries (IDOR risk)
- All request bodies MUST be validated with Zod (`.safeParse()` or `.parse()`) before use
- Never use `$executeRawUnsafe`, `eval()`, `dangerouslySetInnerHTML`, or `new Function()`
- Never import server modules (`@prisma/client`, `stripe`, `bcryptjs`, `@sendgrid/mail`) in `"use client"` files
- Never hardcode secrets, API keys, or tokens in source code
- Never log sensitive data (passwords, tokens, full API keys) to console
- Run `/security-review` before every PR — it is mandatory via `/ship`
- **Required tool:** `osv-scanner` (`brew install osv-scanner`) — used for live CVE scanning against NVD, GitHub Advisory, and OSV databases

## MCP Servers

### Figma MCP

When implementing designs from the Figma MCP server:

- **Use localhost asset sources directly** — if the Figma MCP returns a `localhost` URL for an image or SVG, use that source as-is in `<img src>` or inline SVG; never replace it with a placeholder
- **Do NOT add icon packages** — all icons and graphic assets are delivered in the Figma payload; do not install or import additional icon libraries (e.g. `react-icons`, `heroicons`) when implementing Figma designs
- **Do NOT use placeholders** — if a localhost asset source is provided, use it; a missing asset is a bug to fix, not a reason to invent a substitute

> **Note on Lucide icons:** The "Lucide icons only" rule applies to net-new UI work not driven by a Figma spec. When implementing a Figma design, use the assets the Figma MCP provides.

## Git Workflow

- Branch names: `feature/description`, `fix/description`, `docs/description`, `refactor/description`
- Conventional commits: `feat(auth): add google oauth`, `fix(stripe): correct webhook handler`
- Do NOT commit: `.env`, `.env.local`, `dist/`, `.next/`, `node_modules/`, `coverage/`

## IMPORTANT: Library Versions & Documentation Lookup

**Before writing code that uses any external library, YOU MUST use the Context7 MCP to look up the latest documentation.** Do NOT rely on training data for SDK/library APIs — they go stale.

How: Use `resolve-library-id` then `query-docs` to fetch current API signatures and usage patterns.

This applies to: AI/LLM SDKs, Prisma, NextAuth, Stripe, SendGrid, and any third-party package.

### Known SDK corrections

| Library      | CORRECT import                                      | WRONG (deprecated)                                               |
| ------------ | --------------------------------------------------- | ---------------------------------------------------------------- |
| Google GenAI | `import { GoogleGenAI, Type } from "@google/genai"` | ~~`import { GoogleGenerativeAI } from "@google/generative-ai"`~~ |

### Version Constraints

| Package | Allowed versions | Rule                                                                                                                                                                      |
| ------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `axios` | `< 1.14.1`       | **NEVER install axios >= 1.14.1.** Pin to `1.14.0` or lower. If `package.json` has a range that could resolve to 1.14.1+, narrow it (e.g. `"axios": ">=1.12.0 <1.14.1"`). |

## Things to Avoid

- Writing UI code without reading the design system and invoking `frontend-design` skill
- Hardcoded colors — always use CSS variable tokens
- Large border radius (`rounded-lg`, `rounded-xl`, `rounded-2xl`) — use `rounded-sm`
- Adding features or refactoring beyond what was requested
- Importing Prisma client in browser code — Prisma runs server-side only
- Using deprecated/outdated library imports without checking Context7 first
- Swallowing unexpected errors silently in `catch` blocks — always log before returning null
- Writing UI fetch calls without reading the API route first
- Installing or upgrading `axios` to version 1.14.1 or greater — pin to `< 1.14.1`
- Creating API routes without `auth()` checks — every route must authenticate before data access
- Database queries without `userId` scoping on user data — IDOR risk
- Using `$executeRawUnsafe`, `eval()`, `dangerouslySetInnerHTML` — injection/XSS vectors
- Importing server-only modules in `"use client"` components — leaks secrets to the browser
- Hardcoding secrets or API keys in source files — use environment variables
- Skipping `/security-review` before creating a PR — enforced via `/ship`

## Pre-Flight: Required Reading by Task Type

| Task Type               | Must Read Before Starting                                                     |
| ----------------------- | ----------------------------------------------------------------------------- |
| Any UI work             | `docs/design-system/00-overview.md` + relevant DS file(s)                     |
| New page                | `docs/design-system/00-overview.md`, `06-navigation.md`, `08-page-layouts.md` |
| Form                    | `docs/design-system/03-forms.md`                                              |
| Dialog/modal            | `docs/design-system/04-dialogs.md`                                            |
| Table / data list       | `docs/design-system/05-data-display.md`                                       |
| Loading/error UI        | `docs/design-system/07-feedback.md`                                           |
| API route work          | Security section above + `.claude/fixes/typescript-build.md` (if exists)      |
| Auth changes            | Security section above + `.claude/fixes/auth.md` (if exists)                  |
| Database changes        | `.claude/fixes/prisma.md` (if exists)                                         |
| Payment/Stripe changes  | Security section above                                                        |
| SDK/library integration | Use Context7 MCP first                                                        |
| Any PR creation         | Run `/security-review` (enforced by `/ship`)                                  |

## Post-Task Validation

After completing any implementation task:

- Run `npm run lint` — fix all errors before considering a task done
- Run `npx tsc --noEmit` — confirm no type errors
- For API routes, auth, or payment changes: run `/security-review` to check for vulnerabilities

## Progress Tracking

After completing any task, append a one-line entry to `.claude/progress.log`:

- Format: `[YYYY-MM-DD HH:MM] STATUS type(scope): description — outcome`
- STATUS values: `completed`, `failed`, `blocked`, `discovered`
- This file is append-only. Never edit or truncate existing entries.

## Context Management

- Only read design system files relevant to the current task — do not read all 9 files at once
- Only read fix files relevant to the current task type
- When context grows large, summarize findings rather than re-reading source files

## Lessons Learned

When you encounter a bug that took multiple attempts to fix, a non-obvious framework gotcha, or a configuration issue, record it in `.claude/fixes/<category>.md`. Create fix files as needed. Update or create `.claude/fixes/INDEX.md` as an aggregated index.
