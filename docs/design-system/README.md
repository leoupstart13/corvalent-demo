# Corvalent Design System
**Source:** Cloned from https://corvalent.com (Path A)
**Date:** 2026-05-13

---

## Logo

**File:** `public/client-logo.png`
**Source URL:** https://corvalent.com/wp-content/uploads/2021/03/corvalent-logo_color.png
**Description:** Bold, all-caps wordmark "CORVALENT" in cobalt blue, with a stylized disc/cylinder icon replacing the "O" — the icon has a warm orange face. No tagline on the primary logo.
**Usage:** Use on white or very light backgrounds. For dark backgrounds, use the white-outline variant.
**Dimensions:** Landscape, wide aspect ratio — constrain height to 32–40px in headers.

---

## Color Palette

### Primary — Corvalent Blue
| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#1A5FAD` | Buttons, nav active, links, key UI elements |
| `--color-primary-dark` | `#124080` | Hover states, pressed buttons |
| `--color-primary-light` | `#2E7DD1` | Focus rings, lighter accents |
| `--color-primary-foreground` | `#FFFFFF` | Text/icons on primary backgrounds |

### Accent — Corvalent Orange
| Token | Hex | Usage |
|---|---|---|
| `--color-accent` | `#E85A1C` | Badges, highlights, secondary CTAs, alerts |
| `--color-accent-dark` | `#C04210` | Hover on accent elements |
| `--color-accent-foreground` | `#FFFFFF` | Text on orange backgrounds |

### Neutrals — Slate scale
| Token | Hex | Usage |
|---|---|---|
| `--color-background` | `#F8FAFC` | Page background (slate-50) |
| `--color-surface` | `#FFFFFF` | Card / panel background |
| `--color-border` | `#E2E8F0` | Dividers, input borders (slate-200) |
| `--color-muted` | `#F1F5F9` | Subtle backgrounds, tags (slate-100) |
| `--color-muted-foreground` | `#64748B` | Secondary text, placeholders (slate-500) |
| `--color-foreground` | `#0F172A` | Primary text (slate-900) |

### Semantic
| Token | Hex | Usage |
|---|---|---|
| `--color-success` | `#16A34A` | Positive status (green-600) |
| `--color-warning` | `#D97706` | Caution states (amber-600) |
| `--color-destructive` | `#DC2626` | Error, destructive actions (red-600) |
| `--color-info` | `#1A5FAD` | Informational (reuses primary) |

---

## Typography

**Body font:** Inter (weight 400, 500, 600)
**Headline font:** Inter (weight 700, 800) — bold weight gives the same commanding feel as Corvalent's logo wordmark
**Mono font:** JetBrains Mono (code, technical values, firmware versions)

**Import:** Google Fonts — `Inter:wght@400;500;600;700;800` + `JetBrains+Mono:wght@400;500`

### Scale (Tailwind v4 mappings)
| Use | Class | Size |
|---|---|---|
| Page title | `text-3xl font-bold` | 30px |
| Section heading | `text-2xl font-bold` | 24px |
| Card title | `text-lg font-semibold` | 18px |
| Body | `text-sm` (14px) / `text-base` (16px) | default |
| Caption / label | `text-xs font-medium` | 12px |

---

## Voice & Tone

**Character:** Direct, technical, and confident. Corvalent's copy leads with capability and durability — not hype. They write for engineers and operations directors, not general consumers.

**Key phrases from the site:**
- "Products Designed for Longevity & Reliability"
- "Designed and Built with global parts in the USA"
- "Consistency. Longevity."

**Write POC copy as:** Short declarative sentences. No exclamation points. Numbers over adjectives ("74% deflection" not "dramatically fewer tickets"). Authority comes from precision, not enthusiasm.

**Example:** "The assistant answered 74 of 100 test queries without escalation. Escalations included the full conversation summary. No hallucinated responses in 500 test runs."

---

## Component Style Guidance

| Element | Style | Tailwind tokens |
|---|---|---|
| Border radius — cards | Slightly rounded | `rounded-xl` |
| Border radius — buttons | Rounded | `rounded-lg` |
| Border radius — inputs | Moderate | `rounded-md` |
| Border radius — badges | Pill | `rounded-full` |
| Shadows | Subtle, single layer | `shadow-sm` |
| Button primary | Filled, cobalt blue, white text | `bg-primary text-primary-foreground` |
| Button secondary | Outlined, cobalt blue border | `border border-primary text-primary` |
| Button ghost | Transparent, blue text on hover | `hover:bg-muted text-primary` |
| Input border | Light slate, blue focus ring | `border-border focus:ring-primary` |
| Header background | White with bottom border | `bg-surface border-b border-border` |

---

## Tailwind v4 @theme Block (for globals.css)

```css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap");

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Corvalent Blue — primary */
  --color-primary: #1A5FAD;
  --color-primary-dark: #124080;
  --color-primary-light: #2E7DD1;
  --color-primary-foreground: #ffffff;

  /* Corvalent Orange — accent */
  --color-accent: #E85A1C;
  --color-accent-dark: #C04210;
  --color-accent-foreground: #ffffff;

  /* Neutrals — slate */
  --color-background: #F8FAFC;
  --color-surface: #ffffff;
  --color-foreground: #0F172A;
  --color-muted: #F1F5F9;
  --color-muted-foreground: #64748B;
  --color-border: #E2E8F0;

  /* Semantic */
  --color-success: #16A34A;
  --color-warning: #D97706;
  --color-destructive: #DC2626;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-full: 9999px;
}
```
