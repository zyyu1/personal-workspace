# I18N-01 — OSS Reuse Review

**Design Window · 2026-12-24.** Scope: two UI locales (`zh-CN` default, `en`), 48 non-test React components, Vite SPA, local-first, no server rendering, no translation-management platform. Current runtime deps are minimal (React, React Router, TanStack Table, zip.js, lucide-react).

| Candidate | Fit | Cost / risk | Verdict |
| --- | --- | --- | --- |
| **i18next + react-i18next** | Mature, universal React, JSON catalogs, plural suffixes via `Intl.PluralRules`; key types opt-in through `CustomTypeOptions` | Two new runtime deps; published comparisons put it around 15–22 kB gzip; plugin/namespace machinery not needed for 2 bundled locales | Acceptable alternative |
| **@lingui/react + macro** | Small runtime, compile-time message extraction, ICU | Requires a Babel macro or SWC plugin in the Vite React plugin chain plus CLI extract/compile; SWC plugin is documented as experimental with `@swc/core` version pinning; project uses `@vitejs/plugin-react@latest` | Rejected (build-chain risk) |
| **react-intl (FormatJS)** | Full ICU/CLDR | Heaviest of the three; ICU complexity unused (Chinese has no plural forms; English needs one/other only) | Rejected |
| **Typed dictionary + `Intl` (no dependency)** | One `zh-CN.ts` / `en.ts` object with identical keys; `t(key, vars)` with compile-time key/param checking via `as const` + TypeScript; `Intl.DateTimeFormat`/`Intl.PluralRules` for formatting; React context for the active locale | Small in-house module to maintain; no extraction tooling (acceptable at this size) | **Recommended** |

**Recommendation:** in-house typed dictionary + `Intl`, no new dependency. Same precedent as Module 009 (`Intl` instead of a Temporal polyfill). Re-evaluate react-i18next only if locales grow beyond two or a translation platform is introduced.

Sources consulted (2026-12-24): tolgee.io React i18n comparison; phrase.com “Best React Libraries for Internationalization”; intlayer.org react comparison; Lingui Vite setup docs and `@lingui/swc-plugin` README.
