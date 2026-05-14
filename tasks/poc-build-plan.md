# POC Build Plan: Corvalent — Field Intelligence Dashboard
**Branch:** `feat/poc-corvalent-demo-20260513-1211`
**Date:** 2026-05-13
**Approved:** 2026-05-13

---

## 4.1 Summary

| Field | Value |
|---|---|
| **POC name** | Corvalent — Field Intelligence Dashboard |
| **Slug** | `corvalent-demo` |
| **Auth** | None (public demo) |
| **Confluence pages** | Overview ✓ · Discovery ✓ · Approach — skipped |
| **Client URL** | https://corvalent.com (design system cloned) |
| **Design system** | Path A — Cloned |
| **Additional prompt** | No |
| **Primary brand color** | `#1A5FAD` Corvalent Blue |
| **Accent color** | `#E85A1C` Corvalent Orange |

**Description:** A Corvalent-branded interactive POC showing an AI-powered technical support chatbot. The presenter navigates a marketing pitch page (`/`), then enters the demo (`/corvalent-demo`) which defaults to the Customer view — an embedded chatbot that answers product questions from Corvalent's knowledge corpus, cites its sources, and escalates gracefully to a human when needed. A role toggle switches to the Admin view with analytics dashboard, knowledge sources, and escalation tickets. No live AI backend — all conversation flows are pre-scripted simulations for demo fidelity.

---

## 4.2 Project Mode: TRANSFORM

**Existing project detected.** Files to remove in Sub-stage A:

- `src/app/(auth)/`
- `src/app/(dashboard)/`
- `src/app/(marketing)/`
- `src/app/api/`
- `src/components/auth/`
- `src/components/dashboard/`
- `src/components/layout/`
- `src/components/providers.tsx`
- `src/config/`
- `src/generated/`
- `src/lib/`
- `src/types/`
- `prisma/`
- `prisma.config.ts`
- `docker-compose.yml`
- `supabase/`
- `scripts/`

**Keep:** `src/components/ui/`, `src/app/globals.css` (overwrite), `src/app/layout.tsx` (overwrite), `src/app/favicon.ico`, `.claude/`, `docs/`, `tasks/`, `public/client-logo.png`, `.gitignore`

---

## 4.3 Route Map

| Route | Purpose | Components | Data |
|---|---|---|---|
| `/` | Marketing pitch — sells the AI Support Chatbot | Hero, FeatureGrid, MetricsBar, CtaSection, MarketingHeader, MarketingFooter | Hardcoded pitch copy |
| `/corvalent-demo` | Interactive demo — Customer + Admin views | ChatWidget, ChatMessage, EscalationConfirm, AnalyticsDashboard, KnowledgeSources, EscalationTickets, RoleToggle, DemoHeader, DemoFooter | Mock products, conversations, tickets, analytics |

---

## 4.4 Components

**shadcn/ui to add:** `scroll-area progress tooltip select`

**Already installed:** button, card, badge, table, tabs, dialog, input, textarea, separator, skeleton, dropdown-menu, form, label, avatar

**Layout** (`src/components/layout/`):
- `marketing-header.tsx` — logo + nav links
- `marketing-footer.tsx` — logo + copyright + links
- `demo-header.tsx` — logo + role toggle + back link
- `demo-footer.tsx` — copyright + back link

**Marketing** (`src/components/marketing/`):
- `hero.tsx` — headline, metrics pill, CTA
- `feature-grid.tsx` — 4-card grid
- `metrics-bar.tsx` — 3 stat chips
- `cta-section.tsx` — CTA band

**Demo** (`src/components/demo/`):
- `chat-widget.tsx` — chatbot interface
- `chat-message.tsx` — message bubble with source citation
- `escalation-confirm.tsx` — escalation dialog
- `analytics-dashboard.tsx` — KPI cards + charts
- `knowledge-sources.tsx` — doc sources panel
- `escalation-tickets.tsx` — ticket table
- `role-toggle.tsx` — Customer/Admin switcher

---

## 4.5 Mock Data (`src/lib/poc-data.ts`)

**Entities:** Product · KnowledgeSource · ChatExchange · EscalationTicket · Analytics

**Products:** XT-2000 Industrial Server · IoTG-500 IoT Gateway · PLCLink 9000 · CorGrid Hub

**Pre-scripted exchanges (6):**
1. XT-2000 max operating temperature → spec answer + source
2. IoTG-500 firmware update → steps + source
3. CorGrid MQTT configuration → config answer + source
4. PLCLink SDK polling interval → code answer + source
5. Pricing question → guardrail refusal
6. Unmatched / "help" → low-confidence + escalation offer

**Analytics:** deflectionRate: 0.74, totalQueries: 312, escalationsThisWeek: 8, avgResponseMs: 1200

---

## 4.6 Header & Footer Content

**Marketing header:** Corvalent logo · Overview · Features · Try the Demo · corvalent.com ↗
**Marketing footer:** Logo · © 2026 Corvalent Corporation · Try the Demo → · corvalent.com ↗
**Demo header:** Corvalent logo · [Customer View] [Admin View] toggle · ← Back to Overview
**Demo footer:** © 2026 Corvalent Corporation · ← Back to Overview

---

## 4.7 Auth

No auth. Public demo. Documented in README.

---

## 4.8 Demo Script (~8 minutes)

**[0:00–1:00] Marketing Pitch Page (`/`)**
> "Corvalent customers ask the same 200 technical questions over and over. Right now, each one goes to an engineer. This changes that."
> "74% deflection. Under two seconds. Zero hallucinated answers."

**[1:00–3:30] Customer View — Chatbot Demo**
- Ask: "What is the maximum operating temperature for the XT-2000?" → answer with source citation
- Ask: "What does the XT-2000 cost?" → guardrail refusal
> "The bot only knows what you give it. Pricing never went in."

**[3:30–5:00] Escalation Flow**
- Ask: "I'm having an issue with my XT-2000 power supply and nothing in the docs is helping."
- Trigger escalation → confirm dialog → ticket created
> "The support engineer sees everything the customer already tried. The customer never has to repeat themselves."

**[5:00–7:00] Admin View**
- Toggle to Admin View → KPI cards → 74% deflection, 8 escalations
- Unanswered Topics → "This is the roadmap for your next content sprint."
- Knowledge Sources panel → "Nothing goes in without your team's approval."

**[7:00–8:00] Wrap**
> "Four documents in. Six to eight weeks to production. Monitoring and observability baked in from Sprint 0."

**Leave withs:**
1. "You saw it handle a hard question and admit it didn't know"
2. "74% deflection before a line of production code"
3. "The escalation handoff took 4 seconds and the agent had the whole story"
4. "You own the knowledge sources — nothing goes in without your approval"

---

## 4.9 Environment Variables

No environment variables required. Static demo, no API calls.

---

## 4.10 README Structure

1. Title + intro
2. What It Does (4 steps)
3. Tech Stack (table)
4. Running Locally
5. Commands (table)
6. Demo Script
7. Project Structure
8. Deploying to Azure Static Web Apps

---

## 4.11 Execution Order

```
A  Prepare project (remove legacy files, keep ui/ primitives)
B  Remove backend deps, run npm install
C  Configure next.config.ts output:'export', staticwebapp.config.json
D  Apply design system (globals.css Corvalent theme, layout.tsx fonts)
E  Install shadcn: scroll-area progress tooltip select
F  Auth — skip (public demo)
G  Build mock data (src/lib/poc-data.ts)
H  Build layout components (marketing + demo header/footer)
I  Build marketing root (/)
J  Build demo (/corvalent-demo)
K  Write README, .env.example, infra/ Bicep + deploy.sh
L  Validate: lint → tsc → build
```
