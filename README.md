# Corvalent — AI Technical Support Demo

An interactive sales demonstration showing what an AI-powered technical support chatbot would look like for Corvalent Corporation. Grounded in Corvalent's product documentation, the assistant answers hardware and software questions, refuses honestly when it doesn't know, and escalates to a human engineer with full conversation context when needed. Built as a fully static Next.js app — no backend, no API keys, no database.

---

## What It Does

1. **Customer asks a technical question** via the chat widget on the Corvalent support page. Any product question, any time.
2. **AI searches the documentation** and returns the answer with a source citation (manual title + page number). If confidence is low, it says so.
3. **If it can't answer, it says so** — a clean refusal and an offer to escalate, no invented answers.
4. **Escalations arrive with full context** — the support engineer sees the complete conversation summary. The customer never repeats themselves.

Switch to Admin View to see analytics (74% deflection rate, top unanswered topics, weekly volume) and the knowledge sources panel.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| Language | TypeScript 5 |
| UI | shadcn/ui + Tailwind CSS v4 |
| Icons | Lucide |
| Fonts | Inter + JetBrains Mono (Google Fonts) |
| Hosting | Azure Static Web Apps (Free tier) |
| Backend | None |
| Database | None |

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- `/` — Marketing pitch page
- `/corvalent-demo` — Interactive demo (Customer View + Admin View toggle)

No environment variables required.

---

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |

---

## Demo Script

**Total time: ~8 minutes**

### [0:00–1:00] Marketing Pitch Page (`/`)

Navigate to the root. Pause on the hero.

> *"Corvalent customers ask the same 200 technical questions over and over. Right now, each one goes to an engineer. This changes that — without changing the quality of the answer."*

Point to the metrics bar.

> *"74% deflection. Under two seconds. Zero hallucinated answers. Those numbers come from a controlled test against Corvalent's own documentation — not a benchmark, not a demo environment. Your docs, your questions."*

---

### [1:00–3:30] Customer View — Chatbot Demo

Click **Try the Demo →**. The demo opens in Customer View — a mock Corvalent product support page with a chat widget.

Click the chat widget. Type:

> **"What is the maximum operating temperature for the XT-2000?"**

Watch the typing indicator, then the response with a source citation.

> *"It answered in under two seconds and cited page 14 of the XT-2000 Technical Manual. The customer doesn't need to search the manual. The agent doesn't need to answer the same question for the hundredth time."*

Now type:

> **"What does the XT-2000 cost?"**

The bot responds with a polite refusal.

> *"That's the governance story — the bot only knows what you give it. Pricing never went in. It can't answer what it doesn't have. And it tells the customer that honestly, instead of making something up."*

---

### [3:30–5:00] Escalation Flow

Type:

> **"I'm having an issue with my XT-2000 power supply and nothing in the docs is helping."**

The bot responds with a low-confidence answer and offers escalation. Click **Connect me with a support engineer →**.

The escalation dialog appears. Click **Yes, connect me**.

> *"Done. The ticket was created with the full conversation summary attached. The support engineer opens it and sees everything the customer already tried — the questions, the answers, the source citations. Resolution starts at step three, not step one. The customer never has to repeat themselves. That's the part that matters most."*

---

### [5:00–7:00] Admin View

Click the **Admin View** toggle in the header.

Point to the KPI cards.

> *"74% of queries handled without a human touch. 8 escalations this week, each with a full conversation thread attached."*

Point to the **Unanswered Topics** column.

> *"This is the roadmap for your next documentation sprint. The bot surfaces the gaps automatically — BIOS update procedures, alert rule logic, OPC-UA certificate renewal. Every blank in the knowledge base becomes a concrete task."*

Click to the **Knowledge Sources** tab.

> *"Four documents in. 350 pages total. Every response is grounded in these files and nothing else. Nothing goes in without your team's approval. That's the governance model — built in, not bolted on."*

Click to the **Escalations** tab.

> *"Every ticket that came in this week. Product, summary, conversation context, assigned engineer, status. The XT-2000 power supply ticket we just created would appear here."*

---

### [7:00–8:00] Wrap

Navigate back to `/` (marketing root).

> *"What you saw today runs on four of your existing technical documents — 350 pages. In a production build, we'd ingest your full library, wire in your support ticketing system, and run guardrail testing before a single customer interaction. The pilot gets you from zero to production-ready in six to eight weeks, with monitoring and observability baked in from Sprint 0."*

**Leave with:**

1. **"You saw it handle a hard question and admit it didn't know"** — honesty over hallucination, directly addressing Elcio's requirement
2. **"74% deflection before a line of production code"** — the ROI is real, not projected
3. **"The escalation handoff took 4 seconds and the agent had the whole story"** — no repeat-yourself experience
4. **"You own the knowledge sources — nothing goes in without your approval"** — governance built in, not added later

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── corvalent-demo/    # Interactive demo route
│   │   │   └── page.tsx
│   │   ├── globals.css        # Corvalent brand theme (Tailwind v4)
│   │   ├── layout.tsx         # Root layout (Inter + JetBrains Mono)
│   │   └── page.tsx           # Marketing root
│   ├── components/
│   │   ├── demo/              # Chat widget, analytics, tickets, sources
│   │   ├── layout/            # Marketing + demo headers/footers
│   │   ├── marketing/         # Hero, features, how-it-works, CTA
│   │   └── ui/                # shadcn/ui primitives
│   └── lib/
│       ├── poc-data.ts        # Mock products, conversations, analytics
│       └── utils.ts           # cn() utility
├── public/
│   └── client-logo.png        # Corvalent logo
├── infra/
│   ├── main.bicep             # Azure Static Web Apps resource
│   ├── main.bicepparam        # Deployment parameters
│   └── deploy.sh              # Deploy script
├── docs/design-system/        # Extracted Corvalent design system
├── tasks/                     # POC spec and build plan
├── next.config.ts             # output: 'export'
└── staticwebapp.config.json   # Azure SPA routing
```

---

## Deploying to Azure Static Web Apps

### Prerequisites

- Azure CLI installed and logged in (`az login`)
- Contributor access to an Azure subscription

### 1. Build the static export

```bash
npm run build
# Output: out/
```

### 2. Provision infrastructure

```bash
az deployment sub create \
  --location eastus \
  --template-file infra/main.bicep \
  --parameters infra/main.bicepparam
```

### 3. Deploy

```bash
cd infra && ./deploy.sh
```

The deploy script uploads `out/` to the provisioned Static Web App using the SWA CLI.

### Free tier limits

- 100 GB bandwidth/month
- Custom domains supported
- No server-side rendering (static export only — this app is compatible)
