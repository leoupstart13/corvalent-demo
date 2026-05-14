Transform the project's tech stack by collecting preferences, generating a migration plan, and executing the transformation. This command runs 7 stages sequentially, pausing for user approval at critical decision points.

**Input:** $ARGUMENTS (optional — a brief description of the target stack, e.g. "Python FastAPI with Prisma")

---

## Stage 1: Collect Tech Stack Preferences

If $ARGUMENTS contains an explicit stack description, pre-fill answers where possible and confirm them with the user. Otherwise, ask each question sequentially using AskUserQuestion.

**IMPORTANT:** Present one question at a time. Wait for the answer before asking the next question. Show the current default in parentheses for each option.

### Question 1 — Primary Language

Ask the user:

> Which primary language should the project use?
>
> 1. **TypeScript** (current default)
> 2. **Python**
> 3. **Go**

**STOP and wait for the user's answer. Do not proceed until the user responds.**

### Question 2 — Web Framework

Based on the language chosen, ask:

**If TypeScript:**

> Which web framework?
>
> 1. **Next.js 16** (current default)
> 2. **Nuxt.js 4**
> 3. **SvelteKit 2**

**If Python:**

> Which web framework?
>
> 1. **FastAPI**
> 2. **Django 5**
> 3. **Flask 3**

**If Go:**

> Which web framework?
>
> 1. **Gin**
> 2. **Echo**
> 3. **Fiber**

**STOP and wait for the user's answer.**

### Question 3 — Authentication

Based on the language chosen, ask:

**If TypeScript:**

> Which authentication solution?
>
> 1. **NextAuth v5** (current default — Next.js only)
> 2. **Clerk**
> 3. **Auth0**
> 4. **Supabase Auth** (standalone)
> 5. **Lucia Auth**

Note: If the user chose Nuxt.js or SvelteKit but selected NextAuth, warn them that NextAuth v5 is Next.js-only and ask them to pick again.

**If Python:**

> Which authentication solution?
>
> 1. **Supabase Auth** (standalone)
> 2. **Auth0**
> 3. **Django built-in auth** (Django only)
> 4. **FastAPI-Users** (FastAPI only)

**If Go:**

> Which authentication solution?
>
> 1. **Supabase Auth** (standalone)
> 2. **Auth0**
> 3. **Custom JWT middleware**

**STOP and wait for the user's answer.**

### Question 4 — Database / ORM

Based on the language chosen, ask:

**If TypeScript:**

> Which database and ORM layer?
>
> 1. **Prisma + PostgreSQL** (current default)
> 2. **Supabase** (PostgreSQL with Supabase client)
> 3. **Drizzle + PostgreSQL**
> 4. **MongoDB + Mongoose**

**If Python:**

> Which database and ORM layer?
>
> 1. **Supabase** (PostgreSQL with Supabase Python client)
> 2. **SQLAlchemy + PostgreSQL**
> 3. **Django ORM + PostgreSQL** (Django only)
> 4. **Tortoise ORM + PostgreSQL** (async)
> 5. **MongoDB + Motor**

**If Go:**

> Which database and ORM layer?
>
> 1. **Supabase** (PostgreSQL with Supabase Go client)
> 2. **GORM + PostgreSQL**
> 3. **sqlx + PostgreSQL**
> 4. **Ent + PostgreSQL**
> 5. **MongoDB + mongo-driver**

**STOP and wait for the user's answer.**

### Question 5 — Payments

Ask:

> Which payment provider?
>
> 1. **Stripe** (current default)
> 2. **LemonSqueezy**
> 3. **None** — skip payments

**STOP and wait for the user's answer.**

### Question 6 — Email

Ask:

> Which email provider?
>
> 1. **SendGrid** (current default)
> 2. **Resend**
> 3. **Amazon SES**
> 4. **None** — skip email

**STOP and wait for the user's answer.**

### Question 7 — UI Layer (TypeScript only)

If the language is TypeScript, ask:

> Which UI / component library?
>
> 1. **shadcn/ui + Tailwind CSS v4** (current default)
> 2. **Chakra UI**
> 3. **Mantine**
> 4. **Vuetify** (Nuxt.js only)
> 5. **Skeleton UI** (SvelteKit only)

If the language is Python or Go, skip this question and note that the UI layer will be determined by the framework's conventions (templates, API-only, etc.).

**STOP and wait for the user's answer (if applicable).**

After all questions are answered, summarize the selections in a table and say: **"Stage 1 complete. Preferences collected. Proceeding to Stage 2..."**

**Continue to Stage 2.**

---

## Stage 2: Audit Current Project

1. Read the current project structure by listing all directories and key files under `src/`, root config files, and `prisma/` if present.
2. Read the current `CLAUDE.md`, `package.json` (or equivalent), `.env.example`, and key lib files (`src/lib/auth.ts`, `src/lib/stripe.ts`, `src/lib/prisma.ts`, `src/lib/email/`).
3. Build an inventory of:
   - **Config files** to remove or replace (e.g., `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `tailwind.config.*`)
   - **Dependencies** to remove (from `package.json`)
   - **Source directories** to remove or restructure
   - **Auth flows** currently implemented (login, register, OAuth providers, session management)
   - **API routes** currently implemented and their functionality
   - **Database schemas and queries** (Prisma models, query patterns)
   - **Payment integration points** (Stripe checkout, webhooks, subscription management)
   - **Email integration points** (transactional emails, templates)
   - **Environment variables** currently required
4. Identify what functionality must be preserved vs. what is framework-specific boilerplate.

Say: **"Stage 2 complete. Audit finished. Proceeding to Stage 3..."**

**Continue to Stage 3.**

---

## Stage 3: Generate Transformation Plan

Based on the user's selections and the audit, generate a detailed transformation plan. Use Context7 MCP (`resolve-library-id` then `query-docs`) to look up current versions and API patterns for all chosen libraries before writing the plan.

Organize the plan into these sections:

### 3.1 — Summary

A table showing: Current Stack → New Stack for each layer (Language, Framework, Auth, Database, Payments, Email, UI).

### 3.2 — Files to Remove

List every file and directory that will be deleted. Group by category:

- Root config files (e.g., `next.config.ts`, `postcss.config.mjs`)
- Source code directories (e.g., `src/app/`, `src/components/`, `src/lib/`)
- Package manager files (e.g., `package.json`, `package-lock.json`, `node_modules/`)

### 3.3 — New Project Structure

Show the new directory tree that will be created. Map it to the chosen stack's conventions:

- TypeScript/Next.js: `src/app/` App Router structure
- TypeScript/Nuxt: `pages/`, `server/`, `composables/`
- TypeScript/SvelteKit: `src/routes/`, `src/lib/`
- Python/FastAPI: `app/`, `app/routers/`, `app/models/`, `app/schemas/`
- Python/Django: project and app directories
- Python/Flask: `app/`, `app/blueprints/`
- Go/Gin,Echo,Fiber: `cmd/`, `internal/`, `pkg/`

### 3.4 — Dependencies to Install

List all packages/modules for the new stack with version constraints.

### 3.5 — Configuration Files to Create

List every config file needed: language/build config, framework config, linting/formatting config, environment config.

### 3.6 — Auth Implementation Plan

Provider setup (OAuth, credentials), session management, protected route middleware, login/register flow equivalents.

### 3.7 — Database Implementation Plan

Connection config, schema definition approach (migrations, models, ORM), equivalent tables/schemas for current Prisma schema, query patterns.

### 3.8 — Payments Implementation Plan

If payments were selected: SDK integration, checkout flow, webhook handling, subscription management.

### 3.9 — Email Implementation Plan

If email was selected: SDK integration, email sending utility, template approach.

### 3.10 — Environment Variables

The complete new `.env.example` with all required variables for the new stack.

### 3.11 — CLAUDE.md Updates

Summary of what will change in CLAUDE.md: stack description, commands, code style, architecture section, pre-flight table.

### 3.12 — Execution Order

Numbered steps showing the order of operations (Sub-stages A through K).

Hold the plan in memory — **do NOT write it to disk yet**. The plan will be saved and committed only after the safety branch is created in Stage 4 to prevent polluting `main` or `develop`.

Present the plan to the user and ask: **"Please review the transformation plan above. Type 'approve' to proceed, or describe any changes you want."**

**STOP and wait for the user's approval.** If the user requests changes, revise the plan and ask for approval again. Do not proceed until the user explicitly approves.

---

## Stage 4: Create Safety Branch

1. Run `git status` to ensure the working tree is clean. If there are uncommitted changes, ask the user to commit or stash them first. **STOP and wait if the tree is dirty.**
2. Create a new branch: `git checkout -b refactor/stack-transformation-[YYYYMMDD-HHMM]`
3. Confirm the branch was created successfully with `git branch --show-current`.
4. Now save the approved plan to `tasks/stack-transformation-plan.md`. Create the `tasks/` directory if it does not exist.
5. Commit the plan immediately: `git add tasks/stack-transformation-plan.md && git commit -m "docs(stack): add transformation plan"`

Say: **"Stage 4 complete. Safety branch created and plan committed. Proceeding to Stage 5..."**

**Continue to Stage 5.**

---

## Stage 5: Destructive Confirmation Gate

Present this warning to the user:

> **WARNING: The next stage will permanently delete files from the project.**
>
> The following directories and files will be removed:
> [List the key items from Section 3.2 of the plan]
>
> You are on branch `refactor/stack-transformation-[timestamp]`. The original code is preserved on the `develop` branch.
>
> Type **"transform"** to proceed with the transformation.

**STOP and wait for the user to type "transform".** Do not accept any other confirmation. If the user types anything else, ask if they want to abort or modify the plan.

---

## Stage 6: Execute Transformation

**BRANCH GUARD — run this first before any other action in Stage 6:**

- Run `git branch --show-current` and capture the output.
- If the current branch does NOT start with `refactor/stack-transformation-`, stop immediately and tell the user: "ERROR: Not on the refactor branch. You are on '[branch]'. Aborting to protect your branches. Please switch to the correct refactor branch and re-run Stage 6."
- Only continue if the branch name starts with `refactor/stack-transformation-`.

Execute the plan from Section 3.12 in order. After each sub-stage, commit all changes to the refactor branch before moving to the next sub-stage.

### Sub-stage A: Remove Old Files

- Delete the files and directories listed in Section 3.2 of the plan.
- Do NOT delete: `.git/`, `.claude/`, `.env.local`, `.env`, `docs/`, `tasks/`, `README.md`, `LICENSE`, `.gitignore`.
- **Commit:** `git add -A && git commit -m "refactor(stack): [A] remove old stack files"`
- Print: **"[A] Old files removed and committed."**

### Sub-stage B: Initialize New Project Structure

- Create the directory tree from Section 3.3.
- If the new stack has an official project initializer (e.g., `create-next-app`, `django-admin startproject`, `go mod init`), prefer using it and then adjusting the output. Otherwise, create directories manually.
- **Commit:** `git add -A && git commit -m "refactor(stack): [B] initialize new project structure"`
- Print: **"[B] New project structure created and committed."**

### Sub-stage C: Install Dependencies

- Create the package manifest (`package.json`, `pyproject.toml`, `go.mod`, etc.) with the dependencies from Section 3.4.
- Run the package manager install command (`npm install`, `pip install`, `go mod tidy`, etc.).
- **Commit:** `git add -A && git commit -m "refactor(stack): [C] install dependencies"`
- Print: **"[C] Dependencies installed and committed."**

### Sub-stage D: Create Configuration Files

- Write all config files from Section 3.5.
- **Commit:** `git add -A && git commit -m "refactor(stack): [D] create configuration files"`
- Print: **"[D] Configuration files created and committed."**

### Sub-stage E: Implement Auth Layer

- Create the auth integration files per Section 3.6.
- Include: provider config, session/middleware setup, login page/route, register page/route, logout handler.
- For TypeScript UI stacks: invoke the `frontend-design` skill and read the design system before creating any pages.
- **Commit:** `git add -A && git commit -m "refactor(stack): [E] implement auth layer"`
- Print: **"[E] Auth layer implemented and committed."**

### Sub-stage F: Implement Database Layer

- Create the database client/connection per Section 3.7.
- Create initial schema/migration files that replicate the core tables (users/profiles, accounts, sessions).
- Include a sample model (e.g., "projects" equivalent) to demonstrate the ORM pattern.
- **Commit:** `git add -A && git commit -m "refactor(stack): [F] implement database layer"`
- Print: **"[F] Database layer implemented and committed."**

### Sub-stage G: Implement Payments Layer

- If payments were selected: create the payment provider client, checkout endpoint, and webhook handler per Section 3.8.
- If "None" was selected, skip and print: **"[G] Payments layer skipped."**
- Otherwise: **Commit:** `git add -A && git commit -m "refactor(stack): [G] implement payments layer"` and print: **"[G] Payments layer implemented and committed."**

### Sub-stage H: Implement Email Layer

- If email was selected: create the email client and a send utility per Section 3.9.
- If "None" was selected, skip and print: **"[H] Email layer skipped."**
- Otherwise: **Commit:** `git add -A && git commit -m "refactor(stack): [H] implement email layer"` and print: **"[H] Email layer implemented and committed."**

### Sub-stage I: Create Starter Pages / Routes

- Create a minimal set of pages/routes equivalent to the current foundation:
  - Home/landing page or root route
  - Dashboard page or authenticated route
  - Settings page or profile route
  - API health-check route
- For TypeScript UI stacks: follow the design system from `docs/design-system/`.
- For Python/Go stacks: create JSON API routes with a minimal HTML template or document that the frontend is separate.
- **Commit:** `git add -A && git commit -m "refactor(stack): [I] create starter pages and routes"`
- Print: **"[I] Starter pages/routes created and committed."**

### Sub-stage J: Update Project Files

- Rewrite `.env.example` with the new variables from Section 3.10.
- Rewrite `CLAUDE.md` to reflect the new stack per Section 3.11. Preserve the structure and sections but update all stack-specific content: commands, code style, architecture, pre-flight table, dependencies.
- Update `.gitignore` for the new stack's conventions.
- Update `.claude/commands/validate.md` to use the new stack's lint and type-check commands.
- **Commit:** `git add -A && git commit -m "refactor(stack): [J] update project files and CLAUDE.md"`
- Print: **"[J] Project files updated and committed."**

### Sub-stage K: Validation

- Run the new stack's linter (e.g., `npm run lint`, `ruff check .`, `golangci-lint run`).
- Run the new stack's type checker or compiler (e.g., `npx tsc --noEmit`, `mypy .`, `go build ./...`).
- If either fails: attempt to fix the issues (max 3 retries per tool). If fixed, commit: `git add -A && git commit -m "refactor(stack): [K] fix lint and type errors"`
- If still failing after retries, report the errors and continue.
- Print: **"[K] Validation complete."** or **"[K] Validation completed with warnings — see errors above."**

Say: **"Stage 6 complete. Transformation executed. Proceeding to Stage 7..."**

**Continue to Stage 7.**

---

## Stage 7: Summary and Next Steps

1. Present a transformation summary:
   - **Branch:** the branch name created in Stage 4
   - **Stack:** the new stack summary table
   - **Files created:** count of new files
   - **Files removed:** count of removed files
   - **Validation status:** pass/fail with details
   - **Known issues:** any errors from Sub-stage K that could not be auto-fixed

2. List recommended next steps:
   - Review the generated code on the new branch
   - Set up environment variables in `.env.local` using `.env.example` as a guide
   - Run the dev server and verify the landing page loads
   - Test the auth flow (login/register)
   - Initialize the database and run migrations
   - Merge the branch when satisfied

3. Append a progress entry to `.claude/progress.log`:
   ```
   [YYYY-MM-DD HH:MM] completed refactor(stack): transformed from [old-stack] to [new-stack] — [summary]
   ```

Say: **"Stack transformation complete. Review the new branch and follow the next steps above."**

---

## Important

- Do NOT skip stages or combine them.
- Do NOT proceed past a STOP point without explicit user input.
- Do NOT delete `.git/`, `.claude/`, `.env.local`, `.env`, `docs/`, `tasks/`, `README.md`, `LICENSE`, or `.gitignore` during transformation.
- Do NOT force-push or use destructive git commands.
- Always create a new branch before making destructive changes — never transform on `main` or `develop`.
- Use Context7 MCP (`resolve-library-id` then `query-docs`) to look up current SDK docs and versions before writing any integration code.
- For TypeScript UI stacks: invoke the `frontend-design` skill and read the design system before creating any pages.
- If the user chose the same stack as the current one for every layer, inform them that no transformation is needed and exit.
- If the user chose the same stack for a specific layer, skip the transformation for that layer and keep the existing code.
- If any sub-stage fails critically (e.g., package install fails), stop and report the error. Do not continue to dependent sub-stages.
- The transformation builds a new foundation scaffold — it does NOT attempt to migrate custom business logic, tests, or data.
