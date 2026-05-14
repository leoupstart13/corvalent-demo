# Fix Index

> Aggregated view of all known fixes. Update this file when adding new entries to any fix file.

| Category         | File                  | Entries | Structurally Prevented | Last Updated | Trend             |
| ---------------- | --------------------- | ------- | ---------------------- | ------------ | ----------------- |
| TypeScript/Build | `typescript-build.md` | 3       | 2 of 3                 | 2026-02-20   | Stable            |
| Next.js          | `nextjs.md`           | 3       | 0 of 3                 | 2026-02-20   | Stable            |
| UI/Frontend      | `ui.md`               | 5       | 2 of 5                 | 2026-02-20   | Escalated → Fixed |
| Prisma           | `prisma.md`           | 3       | 1 of 3                 | 2026-03-09   | Growing           |

**Total: 14 active entries across 4 categories · 5 structurally prevented**

## Review Log

- **[2026-02-20]** Initial population for u13-ai-foundation. Seeded with known issues from stack (Next.js App Router, TypeScript, Tailwind/design system). Removed arelis-specific entries (Firebase Auth, Prisma, NextAuth, monorepo SDK patterns). Categories: TypeScript/Build (3), Next.js (3), UI/Frontend (4).
- **[2026-02-20]** Periodic review. UI/Frontend escalated to 5 entries. Structural fixes applied: (1) `import/no-default-export` ESLint rule added to `eslint.config.mjs` for TS entry 3; (2) `no-restricted-syntax` ESLint rule added to catch hardcoded Tailwind color classes for UI entry 2. Both verified clean with `npm run lint`. No obsolete entries found.
- **[2026-02-20]** Second review (Projects feature). Created `supabase.md` (2 entries). No structural fixes warranted yet.
- **[2026-02-20]** Third review (local dev auth). Added FK violation entry to `supabase.md`.
- **[2026-03-09]** Post-Prisma-migration review. `supabase.md` deleted (Supabase fully replaced by Prisma). `prisma.md` created with 2 entries during migration, 1 new entry added this review (dotenv/.env.local gotcha — structurally prevented). No category at escalation threshold. Top watch area: Prisma (3 entries, growing).

## Update Protocol

When adding a new fix entry:

1. Append the entry to the appropriate `.claude/fixes/<category>.md` file
2. Update the entry count and "Last Updated" date in this index
3. If a category reaches 5+ entries, flag it in "Trend" as a candidate for a structural fix (linter rule, wrapper, or architecture change)
4. If no category file matches, create a new `.md` file and add a row here

## Stack-Specific Categories to Watch

As the project evolves, these categories may need fix files:

- `prisma.md` — ✅ Created (3 entries). Schema generation, migration gotchas, adapter setup, dotenv config
- `nextauth.md` — Session handling, provider config, protected route patterns
- `stripe.md` — Webhook signature verification, idempotency, test vs live key mix-ups
- `sendgrid.md` — Template ID mismatches, sandbox mode, unsubscribe handling
