import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Hardcoded Tailwind color class patterns that violate the design system.
// All colors must use CSS variable tokens (bg-background, text-foreground, etc.)
const FORBIDDEN_COLOR_CLASSES =
  /\b(bg|text|border|ring|outline|fill|stroke)-(gray|zinc|slate|stone|neutral|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/;

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Enforce named exports only. App Router convention files are exempt.
      // Fixes: typescript-build.md entry 3 — default exports cause tree-shaking
      // issues and import ambiguity. CLAUDE.md "Named exports only" rule.
      "import/no-default-export": "error",
    },
  },
  // App Router files and project config files must use default exports — exempt from the rule above.
  {
    files: [
      "src/app/**/page.tsx",
      "src/app/**/layout.tsx",
      "src/app/**/loading.tsx",
      "src/app/**/error.tsx",
      "src/app/**/not-found.tsx",
      "src/app/**/route.ts",
      "src/middleware.ts",
      "src/proxy.ts",
      "next.config.*",
      "tailwind.config.*",
      "postcss.config.*",
      "eslint.config.*",
      "prettier.config.*",
      "prisma.config.*",
    ],
    rules: {
      "import/no-default-export": "off",
    },
  },
  {
    // Catch hardcoded Tailwind color classes in JSX className props.
    // Fixes: ui.md entry 2 — hardcoded colors violate design system.
    // Use CSS variable tokens: bg-background, text-foreground, bg-destructive, etc.
    files: ["**/*.tsx", "**/*.jsx"],
    plugins: {},
    rules: {
      "no-restricted-syntax": [
        "warn",
        {
          // Catches: className="... bg-red-500 ..." and className={`... bg-red-500 ...`}
          selector: `JSXAttribute[name.name='className'] Literal[value=/${FORBIDDEN_COLOR_CLASSES.source}/]`,
          message:
            "Hardcoded Tailwind color class detected. Use CSS variable tokens (bg-background, text-foreground, bg-destructive, text-muted-foreground, etc.). See docs/design-system/01-foundations.md.",
        },
        {
          selector: `JSXAttribute[name.name='className'] TemplateLiteral > TemplateElement[value.raw=/${FORBIDDEN_COLOR_CLASSES.source}/]`,
          message:
            "Hardcoded Tailwind color class detected. Use CSS variable tokens (bg-background, text-foreground, bg-destructive, text-muted-foreground, etc.). See docs/design-system/01-foundations.md.",
        },
      ],
    },
  },
]);

export default eslintConfig;
