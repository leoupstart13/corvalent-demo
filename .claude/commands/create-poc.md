Build a client-branded POC demo app on a locked stack (Next.js 16 + TypeScript + shadcn/ui + Tailwind v4, fully client-side, no backend). This command runs 8 stages sequentially, pausing for user approval at critical decision points.

**Input:** $ARGUMENTS (optional — a brief description of the POC, e.g. "AP automation demo for Elder Corp")

---

## Locked Stack

The following layers are **fixed** for this command — do not ask the user about them:

| Layer        | Locked Choice                          |
| ------------ | -------------------------------------- |
| Language     | TypeScript 5                           |
| Framework    | Next.js 16 (App Router, static export) |
| UI           | shadcn/ui + Tailwind CSS v4 + Lucide   |
| Database     | None (no backend)                      |
| Payments     | None                                   |
| Email        | None                                   |
| Hosting      | Azure Static Web Apps (Free tier)      |

Only **auth** is configurable, and only one question is asked about it.

---

## Stage 1: Collect POC Preferences

Ask each question sequentially using AskUserQuestion. Present **one question at a time** and wait for the answer before asking the next.

### Question 1 — Auth

> How should access to the demo be gated?
>
> 1. **No auth** — the demo is fully public
> 2. **Password gate** (LocalStorage session, 10-min TTL — like Elder POC)
> 3. **NextAuth v5** (real OAuth providers — adds backend complexity)
> 4. **Clerk** (managed auth — adds backend complexity)
>
> Note: Options 3 and 4 break the "fully client-side, static export" model. If chosen, warn the user that Azure Static Web Apps deployment will require the managed Functions runtime and the README/deploy steps will change.

**STOP and wait for the user's answer.**

If the user picks 3 or 4, confirm: **"This will move the project off pure static hosting. Are you sure? (yes/no)"** before continuing.

### Question 2 — Confluence: Overview Page

> Do you have a Confluence **Overview** page for this POC?
>
> 1. **Yes** — I'll provide the URL
> 2. **Skip** — no Overview page

If the user picks 1, ask them to paste the URL. **STOP and wait for the URL.**

### Question 3 — Confluence: Discovery Page

> Do you have a Confluence **Discovery** page (requirements, user stories, data model)?
>
> 1. **Yes** — I'll provide the URL
> 2. **Skip** — no Discovery page

If the user picks 1, ask them to paste the URL. **STOP and wait for the URL.**

### Question 4 — Confluence: Approach Page

> Do you have a Confluence **Approach** page (proposed solution, architecture)?
>
> 1. **Yes** — I'll provide the URL
> 2. **Skip** — no Approach page

If the user picks 1, ask them to paste the URL. **STOP and wait for the URL.**

### Question 5 — Client URL

Ask:

> Do you have the **client's public website URL** to clone the design system from? (e.g. `https://eldercorp.com`)
>
> 1. **Yes** — I'll provide the URL
> 2. **Skip** — generate a clean, professional design system from scratch
>
> If provided, the URL will be used to:
> - Extract the client's logo
> - Sample brand colors, typography, and visual style
> - Build a design system that matches the client's brand

If the user picks 1, ask them to paste the URL. **STOP and wait for the URL.**

If the user picks 2, note that Stage 3 will generate a neutral, modern design system (shadcn defaults with a curated palette, Inter for body, and a placeholder logo derived from the POC name).

### Question 6 — Additional Data or Prompt

Ask:

> Would you like to include any **additional data or prompt** to guide the POC?
>
> 1. **Yes** — I'll provide it
> 2. **Skip** — no extra guidance
>
> Use this for anything not captured in the Confluence pages or client URL: specific features to emphasize, edge cases to demo, sample records to seed, vendor/personas to use, copy/voice preferences, integration mocks to fake, things to deliberately exclude, or open-ended direction like "make the dashboard the hero" or "lean heavier on the AI assist than the table view."

If the user picks 1, ask them to paste the prompt and say: **"Paste your additional data or prompt below. Type 'done' on a new line when finished."** **STOP and wait** for the content followed by `done`.

If the user picks 2, note "no additional prompt provided" and continue.

### Question 7 — POC Name & Slug

Ask:

> What should the POC be called?
>
> Provide:
> - **Display name** (e.g. "Elder Corp — AP Automation")
> - **Slug** for URLs and folder names (e.g. `ap-demo`)

**STOP and wait for the answer.**

After all questions are answered, summarize the selections in a table and say: **"Stage 1 complete. Preferences collected. Proceeding to Stage 2..."**

**Continue to Stage 2.**

---

## Stage 2: Pull Specification from Confluence

For each Confluence URL the user provided in Stage 1 (Overview, Discovery, Approach):

1. Use the **Atlassian MCP** tools to fetch each page. Call `tool_search` with query `confluence page` to load the relevant tools, then use `Atlassian:getConfluencePage` (or `Atlassian:fetch` with the page ARI) to retrieve content.
2. If a URL was skipped, note "no [page-type] page provided" and continue.
3. If all three were skipped **and** no additional prompt was provided in Question 6, ask the user: **"No Confluence pages or additional prompt provided. Please paste a brief specification of what the POC should demonstrate (features, user roles, data shown, key flows). Type 'done' on a new line when finished."** **STOP and wait.**
4. Merge the **additional prompt from Question 6** (if provided) into the source material as a top-priority input — its contents override or extend anything from the Confluence pages where they conflict, and additions in the prompt are treated as required scope.
5. Extract from the combined content:
   - **Problem statement** — what pain point does this solve?
   - **User roles** — who uses it, what do they see?
   - **Key features / flows** — the 3–6 things the demo must show
   - **Data model** — entities, sample records, relationships
   - **Routing/business rules** — any thresholds, policies, or logic the demo must enforce
   - **Sales pitch hooks** — the "leave with" points for the demo script
   - **Explicit guidance from the additional prompt** — capture these verbatim in a dedicated section so they survive plan revisions

Save the extracted spec to `tasks/poc-spec.md` (do not commit yet — Stage 5 handles the safety branch). If an additional prompt was provided, also save the raw text to `tasks/poc-additional-prompt.md`.

Say: **"Stage 2 complete. Specification extracted. Proceeding to Stage 3..."**

**Continue to Stage 3.**

---

## Stage 3: Build Design System

**If a client URL was provided in Stage 1, run Path A (Clone). If the client URL was skipped, run Path B (Generate).**

### Path A — Clone from Client URL

1. Use `web_fetch` on the client URL provided in Stage 1, with `html_extraction_method: "markdown"` and a second fetch with the raw HTML if needed to inspect inline styles and asset URLs.
2. Extract the following and record each finding:
   - **Logo** — the primary logo image URL. Prefer SVG, then PNG, then WebP. Look in `<header>`, `og:image` meta, `apple-touch-icon`, and the favicon as fallbacks.
   - **Primary color palette** — sample from CSS variables, computed `background-color` / `color` on hero sections, and brand accent colors. Aim for 1 primary, 1 secondary, 1 accent, plus neutrals.
   - **Typography** — sampled font families from `<link rel="stylesheet">` Google Fonts imports or `font-family` declarations. Note headline font vs. body font.
   - **Voice / tone** — read 3–5 paragraphs of the client's hero and about copy and characterize the tone (formal, technical, warm, terse, etc.).
   - **Layout signals** — corner radius (sharp vs. rounded), shadow depth, whitespace density, button style (filled vs. outlined vs. ghost).
3. Download the logo to `public/client-logo.[ext]` using `bash_tool` (`curl -L -o public/client-logo.svg "<URL>"`). If the logo cannot be downloaded, report the issue and ask the user to provide one manually.

### Path B — Generate from Scratch

1. Build a clean, professional design system that suits the POC's domain (inferred from Stage 2's spec — e.g. fintech leans navy + serif headlines, construction leans amber + condensed sans, healthcare leans teal + neutral sans).
2. Pick:
   - **Primary color** — one confident brand color appropriate to the domain (avoid pure black, pure white, or shadcn's default zinc).
   - **Secondary + accent** — one supporting color and one accent for highlights/warnings.
   - **Neutrals** — a 9-step gray scale (slate, neutral, or stone from Tailwind v4).
   - **Typography** — Inter for body (default safe choice). For headlines, pick one of: Inter (same), Geist, Manrope, or a serif like Fraunces if the domain calls for it.
   - **Voice / tone** — match the spec: terse and operational for B2B ops, warm for healthcare, polished for finance.
   - **Layout signals** — modern shadcn defaults: `rounded-md`, subtle shadows, generous whitespace, filled primary buttons.
3. Generate a placeholder logo: a simple SVG wordmark using the POC's display name in the chosen headline font, in the primary color. Save to `public/client-logo.svg`. The user can swap it later.

### Both Paths

4. Create `docs/design-system/README.md` with the findings (extracted or generated). Structure it as:
   - Logo (file path + usage notes; note "generated placeholder" for Path B)
   - Color palette (hex values + Tailwind v4 `@theme` variable mappings)
   - Typography (font imports + Tailwind v4 mappings)
   - Voice & tone (3–5 sentence summary with an example)
   - Component style guidance (radius, shadows, button style — translated to shadcn/Tailwind tokens)
5. Translate the palette and typography into a `app/globals.css` Tailwind v4 `@theme` block to be used in Stage 7.

Present the design system summary to the user and ask:
- **Path A:** **"This is what I extracted from [client URL]. Type 'approve' to use this, or describe any adjustments (e.g. 'use darker primary', 'switch headline font to Inter')."**
- **Path B:** **"I generated this design system from scratch based on the POC domain. Type 'approve' to use this, or describe any adjustments (e.g. 'use blue primary instead', 'go with a serif headline')."**

**STOP and wait for approval.** If the user requests changes, revise and ask again.

Say: **"Stage 3 complete. Design system ready and approved. Proceeding to Stage 4..."**

**Continue to Stage 4.**

---

## Stage 4: Generate Build Plan

Based on the spec from Stage 2, the design system from Stage 3, and the locked stack, generate a detailed build plan. Use Context7 MCP (`resolve-library-id` then `query-docs`) to look up current versions and API patterns for Next.js 16, Tailwind v4, and shadcn/ui before writing the plan.

Organize the plan into these sections:

### 4.1 — Summary

A table of: POC name, slug, auth choice, Confluence pages used, client URL (or "generated from scratch"), design system path (Clone or Generate), additional prompt provided (yes/no), primary brand color, and a one-paragraph description of what the demo will do.

### 4.2 — Project Mode

State whether the working directory is **empty** (scaffold mode) or **existing** (transform mode). Detect by checking for `package.json` and `src/app/`. If transform mode, list which files from the existing project will be removed in Stage 6.

### 4.3 — Route Map

List every page/route the demo will have. At minimum:

- `/` — **Marketing root**: pitch the solution. Header and footer link to `/[slug]` (the demo) and the client URL. Includes problem statement, key features, and a CTA button to "Try the Demo".
- `/[slug]` — **The demo itself**: the interactive POC built from the spec.
- `/login` — only if password-gated auth was chosen.
- Any sub-routes the spec implies (e.g. role-scoped views, detail pages, settings).

For each route, list: purpose, key components, data shown, and which spec section it satisfies.

### 4.4 — Components

List the components to build, grouped by:
- **shadcn/ui primitives** to install (`npx shadcn@latest add ...`)
- **Layout components** (header, footer, nav)
- **Feature components** (the screens/widgets the demo needs)
- **Marketing components** (hero, feature grid, CTA — for `/`)

### 4.5 — Mock Data

Define the TypeScript types and fixture data based on the spec's data model. List the file (e.g. `src/lib/poc-data.ts`) and a sample record per entity.

### 4.6 — Header & Footer Content

Specify the **exact** header and footer content for both the marketing root and the demo:

- **Marketing root header**: client logo + nav links (`Overview`, `Features`, `Try Demo`, link to client site).
- **Marketing root footer**: client logo + copyright + link to demo + link to client site. **Do not** include unrelated boilerplate links (no "Privacy", "Terms", or generic links unless they exist on the client site).
- **Demo header**: client logo + "Back to Overview" link + any role/view switchers the spec requires.
- **Demo footer**: minimal — copyright + "Back to Overview" link.

### 4.7 — Auth Implementation

Based on the choice from Stage 1:
- **No auth**: skip; document that the demo is public.
- **Password gate**: `src/lib/demo-auth.ts` (LocalStorage, 10-min TTL), `src/app/login/page.tsx`, and a client-side guard on `/[slug]`.
- **NextAuth/Clerk**: full provider setup, middleware, and a note that Azure deployment changes.

### 4.8 — Demo Script

Draft a sales-pitch demo script in the same shape as the Elder Corp README:
- Total time target: 6–10 minutes
- Sections: Login (if applicable), main view walkthrough, role/view switching (if applicable), AI assist (if applicable), wrap-up
- Each section has a time range, what to click, and a quote in the presenter's voice
- Wrap-up has 3–4 "leave with" bullets

### 4.9 — Environment Variables

The complete `.env.example` for the new project. Likely just:
- `NEXT_PUBLIC_DEMO_PASSWORD` (if password-gated)
- Any AI keys if the spec calls for an assistant (e.g. `ANTHROPIC_API_KEY`)

### 4.10 — README Structure

Outline the README sections, modeled on the Elder Corp README:
1. Title + one-paragraph intro
2. What It Does (4 numbered steps)
3. Tech Stack (table)
4. Running Locally (commands + demo login if applicable)
5. Commands (table)
6. Demo Script (the full script from Section 4.8)
7. Project Structure (tree)
8. Deploying to Azure Static Web Apps (with `infra/` Bicep + `deploy.sh`)

### 4.11 — Execution Order

Numbered steps showing the order of operations (Sub-stages A through L in Stage 6).

Hold the plan in memory — **do NOT write it to disk yet**. The plan will be saved and committed only after the safety branch is created in Stage 5.

Present the plan to the user and ask: **"Please review the build plan above. Type 'approve' to proceed, or describe any changes you want."**

**STOP and wait for the user's approval.** Do not proceed until the user explicitly approves.

---

## Stage 5: Create Safety Branch

1. Run `git status` to ensure the working tree is clean. If there are uncommitted changes, ask the user to commit or stash them first. **STOP and wait if the tree is dirty.**
2. If this is a fresh directory with no `.git`, run `git init` and make an initial commit of any existing files first.
3. Create a new branch: `git checkout -b feat/poc-[slug]-[YYYYMMDD-HHMM]`
4. Confirm the branch was created successfully with `git branch --show-current`.
5. Save the approved plan to `tasks/poc-build-plan.md` (create `tasks/` if it does not exist).
6. Move `tasks/poc-spec.md` (from Stage 2) and `docs/design-system/README.md` (from Stage 3) into place if not already there.
7. Commit: `git add tasks/ docs/design-system/ public/client-logo.* && git commit -m "docs(poc): add spec, design system, and build plan"` (the `tasks/` add will pick up `poc-additional-prompt.md` automatically if it exists).

Say: **"Stage 5 complete. Safety branch created and plan committed. Proceeding to Stage 6..."**

**Continue to Stage 6.**

---

## Stage 6: Execute Build

**BRANCH GUARD — run this first before any other action in Stage 6:**

- Run `git branch --show-current` and capture the output.
- If the current branch does NOT start with `feat/poc-`, stop immediately and tell the user: "ERROR: Not on the POC branch. You are on '[branch]'. Aborting to protect your branches. Please switch to the correct POC branch and re-run Stage 6."
- Only continue if the branch name starts with `feat/poc-`.

Execute the plan from Section 4.11 in order. After each sub-stage, commit all changes to the POC branch before moving to the next sub-stage.

### Sub-stage A: Prepare Project

**Scaffold mode** (no `package.json` detected):
- Run `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir=false --import-alias "@/*" --use-npm`
- Answer prompts to use `src/` directory and ESLint.

**Transform mode** (existing project):
- Delete legacy source code per Section 4.2 of the plan.
- Do NOT delete: `.git/`, `.claude/`, `.env.local`, `.env`, `docs/`, `tasks/`, `README.md` (will be rewritten in Sub-stage K), `LICENSE`, `.gitignore`, `public/client-logo.*`.

**Commit:** `git add -A && git commit -m "chore(poc): [A] prepare project"` — print **"[A] Project prepared and committed."**

### Sub-stage B: Install Dependencies

- Ensure these are in `package.json`: `next@latest`, `react@latest`, `react-dom@latest`, `typescript@latest`, `tailwindcss@latest`, `@tailwindcss/postcss@latest`, `lucide-react@latest`.
- If auth is password-gated: no extra deps. If NextAuth/Clerk: install per their docs.
- If the spec needs an AI assistant: install `@anthropic-ai/sdk@latest`.
- Run `npm install`.
- **Commit:** `git add -A && git commit -m "chore(poc): [B] install dependencies"` — print **"[B] Dependencies installed and committed."**

### Sub-stage C: Configure for Static Export

- Update `next.config.ts` to set `output: 'export'` and `images: { unoptimized: true }`.
- Verify `tsconfig.json` has `"@/*"` path alias.
- Create `staticwebapp.config.json` with SPA fallback to `/index.html` and a `mimeTypes` entry for `.webp`/`.svg`.
- **Commit:** `git add -A && git commit -m "chore(poc): [C] configure for static export"` — print **"[C] Static export configured and committed."**

### Sub-stage D: Apply Design System

- **Invoke the `frontend-design` skill** (read `/mnt/skills/public/frontend-design/SKILL.md`) before writing any UI code.
- Write `src/app/globals.css` with the Tailwind v4 `@theme` block from Stage 3 (colors, fonts, radius).
- Add Google Fonts imports (or `next/font` declarations) for the client's typography in `src/app/layout.tsx`.
- Confirm `public/client-logo.[ext]` is in place.
- **Commit:** `git add -A && git commit -m "feat(poc): [D] apply client design system"` — print **"[D] Design system applied and committed."**

### Sub-stage E: Install shadcn/ui Components

- Run `npx shadcn@latest init` with defaults that match the design system (CSS variables: yes, base color: neutral or closest to the client's primary).
- Install the components listed in Section 4.4: `npx shadcn@latest add button card table dialog dropdown-menu input label badge ...` (whatever the plan specified).
- **Commit:** `git add -A && git commit -m "feat(poc): [E] install shadcn components"` — print **"[E] shadcn components installed and committed."**

### Sub-stage F: Implement Auth (if applicable)

- **No auth**: skip and print **"[F] Auth skipped (public demo)."**
- **Password gate**: create `src/lib/demo-auth.ts` (functions: `setDemoAuth`, `clearDemoAuth`, `isDemoAuthed` with 10-min TTL via LocalStorage timestamp), `src/app/login/page.tsx` with a `LoginForm` client component, and a client-side guard hook used by the demo route.
- **NextAuth/Clerk**: provider setup, middleware, login/logout routes per their current docs (use Context7 to verify).
- **Commit (if not skipped):** `git add -A && git commit -m "feat(poc): [F] implement auth"` — print **"[F] Auth implemented and committed."**

### Sub-stage G: Build Mock Data

- Create the data fixtures file from Section 4.5 (e.g. `src/lib/poc-data.ts`) with TypeScript types and seed records derived from the spec.
- **Commit:** `git add -A && git commit -m "feat(poc): [G] add mock data"` — print **"[G] Mock data added and committed."**

### Sub-stage H: Build Layout (Header & Footer)

- Build `src/components/layout/marketing-header.tsx` and `marketing-footer.tsx` using the content from Section 4.6.
- Build `src/components/layout/demo-header.tsx` and `demo-footer.tsx` using the content from Section 4.6.
- All header/footer links must point to **demo-relevant routes** or the **client URL** — no generic boilerplate.
- The client logo must appear in both header variants.
- **Commit:** `git add -A && git commit -m "feat(poc): [H] build layout components"` — print **"[H] Layout components built and committed."**

### Sub-stage I: Build Marketing Root (`/`)

- Build `src/app/page.tsx` and any supporting components (`hero`, `feature-grid`, `cta`, etc.).
- Content comes from the spec's problem statement, key features, and sales-pitch hooks (Section 4.1, 4.6, 4.8).
- Hero CTA links to `/[slug]` (the demo).
- Use the marketing header and footer.
- **Commit:** `git add -A && git commit -m "feat(poc): [I] build marketing root"` — print **"[I] Marketing root built and committed."**

### Sub-stage J: Build the Demo (`/[slug]`)

- Build `src/app/[slug]/page.tsx` (where `[slug]` is the literal slug from Stage 1, e.g. `src/app/ap-demo/page.tsx`) and all sub-routes from the route map.
- Implement every key feature/flow from the spec (Section 4.3, 4.4, 4.5).
- Use the demo header and footer.
- If auth is gated, wrap with the auth guard from Sub-stage F.
- If the spec includes an AI assistant, wire it up to the API route or client-side SDK call as appropriate.
- **Commit:** `git add -A && git commit -m "feat(poc): [J] build demo"` — print **"[J] Demo built and committed."**

### Sub-stage K: Write README and Project Files

- Rewrite `README.md` following the structure in Section 4.10. **Match the Elder Corp README's tone and shape exactly**: short intro, "What It Does" with numbered steps, tech stack table, local run instructions, demo login (if password-gated), commands table, full demo script, project structure tree, Azure deploy section.
- Write `.env.example` with the variables from Section 4.9.
- Update `.gitignore` for Next.js (`.next`, `out`, `node_modules`, `.env*.local`).
- Write `infra/main.bicep`, `infra/main.bicepparam`, and `infra/deploy.sh` for the Azure Static Web Apps deployment (Free tier, subscription-scoped).
- Write `staticwebapp.config.json` if not already created in Sub-stage C.
- **Commit:** `git add -A && git commit -m "docs(poc): [K] write README and project files"` — print **"[K] README and project files written and committed."**

### Sub-stage L: Validation

- Run `npm run lint`. If it fails, attempt to fix (max 3 retries). Commit fixes if any.
- Run `npx tsc --noEmit`. If it fails, attempt to fix (max 3 retries). Commit fixes if any.
- Run `npm run build` to verify the static export succeeds. If it fails, report the error and attempt to fix (max 3 retries).
- If still failing after retries, report the errors and continue.
- **Commit (if fixes):** `git add -A && git commit -m "fix(poc): [L] resolve lint/type/build errors"` — print **"[L] Validation complete."** or **"[L] Validation completed with warnings — see errors above."**

Say: **"Stage 6 complete. POC built. Proceeding to Stage 7..."**

**Continue to Stage 7.**

---

## Stage 7: Visual Verification

1. Run `npm run dev` in the background and capture the URL (default `http://localhost:3000`).
2. Use the **Claude in Chrome** browser tools (call `tool_search` with query `browser navigate screenshot` to load them) to:
   - Navigate to `/` and screenshot the marketing root.
   - Navigate to `/[slug]` (logging in first if password-gated) and screenshot the demo.
   - Verify the client logo renders, brand colors are applied, and there are no layout breaks.
3. If issues are found, fix them and recapture screenshots.
4. Stop the dev server.

Say: **"Stage 7 complete. Visual verification done. Proceeding to Stage 8..."**

**Continue to Stage 8.**

---

## Stage 8: Summary and Next Steps

1. Present a build summary:
   - **Branch:** the branch name created in Stage 5
   - **POC name & slug**
   - **Client URL** (source of design system, or "generated from scratch")
   - **Confluence pages used** (which ones, which were skipped)
   - **Additional prompt provided** (yes/no — and a one-line summary if yes)
   - **Auth mode**
   - **Routes built**: `/`, `/[slug]`, plus any sub-routes
   - **Files created:** count
   - **Validation status:** pass/fail with details
   - **Known issues:** any errors from Sub-stage L that could not be auto-fixed

2. List recommended next steps:
   - Review the marketing root and demo on the new branch
   - Set up `.env.local` from `.env.example` (especially `NEXT_PUBLIC_DEMO_PASSWORD` if password-gated)
   - Run `npm run dev` and walk through the demo script
   - Provision Azure infra: `az deployment sub create ... --template-file infra/main.bicep`
   - Deploy: `cd infra && ./deploy.sh`
   - Merge the branch when satisfied

3. Append a progress entry to `.claude/progress.log` (create the file if missing):
   ```
   [YYYY-MM-DD HH:MM] completed feat(poc): built [POC name] for [client URL] — [auth mode], [route count] routes
   ```

Say: **"POC build complete. Review the new branch and follow the next steps above."**

---

## Important

- Do NOT skip stages or combine them.
- Do NOT proceed past a STOP point without explicit user input.
- Do NOT delete `.git/`, `.claude/`, `.env.local`, `.env`, `docs/`, `tasks/`, `LICENSE`, `.gitignore`, or `public/client-logo.*` during the build.
- Do NOT use generic placeholder content in headers, footers, or marketing pages — every link and copy block must come from the spec, the client, or the demo itself.
- Do NOT force-push or use destructive git commands.
- Always create a new branch before making destructive changes — never build on `main` or `develop`.
- Use Context7 MCP (`resolve-library-id` then `query-docs`) to verify Next.js 16, Tailwind v4, and shadcn/ui APIs before writing integration code.
- Always invoke the `frontend-design` skill before writing UI code in Sub-stage D.
- Always invoke the Atlassian MCP for Confluence pages in Stage 2 — do not paraphrase from memory.
- The locked stack (Next.js 16, TypeScript, shadcn/ui, Tailwind v4, no DB/payments/email) is non-negotiable unless the user picks NextAuth/Clerk for auth (which only adds a backend, not a database/payment/email layer).
- The marketing root and the demo are **two distinct routes** (`/` and `/[slug]`), each with its own header/footer variant.
- If the user provides no Confluence pages and no inline spec, do not invent one — stop and ask.