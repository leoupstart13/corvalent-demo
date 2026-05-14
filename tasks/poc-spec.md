# POC Spec: Corvalent — Field Intelligence Dashboard
**Slug:** `corvalent-demo`
**Date:** 2026-05-13
**Proposal Call:** 2026-05-14 (Thursday, PM Central)
**Source:** Confluence Overview (3096248321) + Discovery (3096215577)

---

## Problem Statement

Corvalent Corporation (Cedar Park, TX) builds long-life industrial hardware and the CorGrid IoT/OT platform. They want to deploy a **customer-facing AI technical support chatbot** on their website — powered by their own product and technical documentation — to deflect tier-1 support questions, give customers fast accurate answers, and route complex issues to a human engineer with full context. They are evaluating partners and will select one based on trust and long-term fit. The proposal lands 5/14/2026.

---

## User Roles

| Role | Description | What They See in the Demo |
|---|---|---|
| **Customer** | An industrial OEM or integrator using Corvalent hardware/software | Chatbot widget on the site — asks a technical question, gets an answer, can escalate to a human |
| **Support Agent** | Corvalent support engineer | Escalation handoff view — incoming escalated tickets with full conversation context |
| **Admin / Ed (CEO)** | Corvalent leadership | Analytics dashboard — deflection rate, unanswered topics, escalation trends |

---

## Key Features / Flows (6 Demo Must-Haves)

1. **Chat Interface** — Conversational widget grounded in Corvalent's product docs. Answers questions about hardware specs, firmware, CorGrid configuration. Shows typing indicator and source citation ("From: XT-2000 Technical Manual, p.14").
2. **Human Escalation** — When AI confidence is low or the customer asks to speak to someone, the bot gracefully hands off with a summary of the conversation and routes to a support ticket.
3. **Guardrails in Action** — Demonstrate a refusal: ask the bot something outside its knowledge, and it says "I don't have that information" rather than hallucinating. Show it never reveals internal pricing or non-public data.
4. **Conversation Analytics Dashboard** — Admin view showing: deflection rate (% handled without escalation), top unanswered topics, avg. response time, escalations this week. Makes the business case real.
5. **Knowledge Source Viewer** — Show which documents the bot is grounded in (e.g. "XT-2000 Manual", "CorGrid 3.x Admin Guide", "PLCLink SDK Docs"). Reinforces governance story for Elcio.
6. **Role Switcher** — Toggle between Customer view and Admin/Dashboard view so the demo presenter can move between the two experiences fluidly.

---

## Data Model

### Products (mock Corvalent hardware lines)
```
Product { id, name, category, description, firmwareVersion, manualRef }
```
Sample records:
- XT-2000 Industrial Server, Embedded Computing, "Dual-redundant 4U server for harsh environments", fw: 3.4.1
- IoTG-500 IoT Gateway, Gateways & Edge, "Multi-protocol edge gateway for OT/IT convergence", fw: 2.1.0
- PLCLink 9000, PLCs & Controllers, "High-speed PLC with CorGrid-native telemetry", fw: 5.0.3
- CorGrid Hub, Software Platform, "Centralized IoT/OT management platform on AWS", ver: 3.2.0

### Knowledge Sources
```
KnowledgeSource { id, productId, title, docType, pageCount, lastUpdated }
```

### Chat Messages
```
Message { id, sessionId, role: 'user'|'assistant'|'system', content, sourceRef?, timestamp, confidence? }
```

### Escalation Tickets
```
Ticket { id, sessionId, status: 'open'|'assigned'|'resolved', product, summary, conversationSummary, assignedTo?, createdAt }
```

### Analytics (static mock)
```
Analytics { deflectionRate: 0.74, avgResponseMs: 1200, escalationsThisWeek: 8, topUnansweredTopics: string[], weeklyVolume: number[] }
```

---

## Routing / Business Rules

- Confidence < 0.65 → bot offers "Would you like me to connect you with a Corvalent support engineer?"
- Customer confirms escalation → session freezes, ticket created, confirmation shown
- Admin view only accessible via role toggle (no auth gate — public demo)
- Guardrail topics: pricing, unreleased products, competitor comparisons, personal data → polite refusal response

---

## Sales Pitch Hooks ("Leave With" Points)

1. **"You saw it handle a hard question and admit it didn't know"** — demonstrates honesty over hallucination, directly addressing Elcio's fear
2. **"74% deflection on day one with just your existing docs"** — quantifies ROI before a line of prod code is written
3. **"The escalation handoff took 4 seconds and the agent had the whole story"** — eliminates the "customer has to repeat themselves" experience Elcio hates
4. **"You own the knowledge sources — nothing goes in without your approval"** — governance story, Elcio's hard requirement

---

## Explicit Guidance from Additional Prompt

*(No additional prompt provided)*

---

## Key Stakeholders

- **Ed Trevis** — President/CEO, economic buyer. Values trust, consistency, longevity. Wants a pilot that converts to long-term partnership.
- **Elcio Santos** — CIO, technical gate. "I distrust before I trust." Guardrails, governance, and customer-experience quality are non-negotiable for him.
- **Alex Gouveia** — VP BizDev, commercial sponsor.

---

## Notes

- Proposal call is **tomorrow, 2026-05-14 PM Central** — build speed is critical.
- Elcio's explicit hard requirement: the chatbot cannot feel robotic or canned.
- The POC should feel like a real product, not a wireframe.
- Corvalent runs CorGrid on AWS; Upstart13 stack is on Azure — deployment target TBD for real build, but not relevant for the static POC demo.
- Other Corvalent AI initiatives (Agentic CorGrid, Prospect Engagement Chatbot) are in scope for future engagements, not this pilot.
