import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "next-env.d.ts", "playwright-report/**", "test-results/**", "src/components/reactbits/**",
    // Registry components copied unchanged (Magic UI, Kibo UI); see src/components/ui/LICENSES.md.
    "src/components/ui/terminal.tsx", "src/components/kibo-ui/**",
    // Vendored agent skills (third-party; updated with `npx skills update`, never edited here).
    ".claude/skills/**", ".agents/skills/**", ".impeccable/**"]),
]);
