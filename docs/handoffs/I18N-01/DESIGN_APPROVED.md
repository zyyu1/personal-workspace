# I18N-01 — 中文默认界面与语言切换 · DESIGN APPROVED / FROZEN

**Design Window · 2026-12-24** · parent `main@e6d868a`. Supersedes [DESIGN_DRAFT.md](./DESIGN_DRAFT.md). **FROZEN 2026-12-24 by user decisions DEC-6=A (typed dictionary + `Intl`, no dependency) and DEC-7 (freeze and dispatch) in the Design window.** Work order: Issue #21. Module 009 is merged (`3742327`), so the implementation precondition is met.

## 1. Decisions already made (2026-12-06)

DEC-2=A (design now, implement after 009); locales **zh-CN (default) + en**; translate **UI text only** (demo data, user content, URLs, IANA zone IDs, file names untouched); no schema change, no data migration.

## 2. Architecture (DEC-6=A, see [OSS review](./OSS_REUSE_REVIEW.md))

- `src/i18n/` (new): `locales/zh-CN.ts`, `locales/en.ts` (same key tree, `as const`), `I18nProvider` (React context), `useI18n()` → `{locale, setLocale, t, formatDate, formatTime, formatDateTime, formatNumber}`, `plural()` via `Intl.PluralRules`.
- `t(key, params)` is type-checked: unknown keys and missing params fail `typecheck`. Missing translation at runtime falls back to `en` and is counted by a dev/test hook (tests fail on any fallback).
- **Locale preference:** `localStorage` key `pws.locale` (UI preference, not domain data; read/write wrapped in try/catch; invalid/missing → `zh-CN`). No IndexedDB schema change.
- `<html lang>` set to `zh-CN` / `en` on load and on switch; `index.html` default `lang="zh-CN"` (no English flash).
- **Switcher:** in the sidebar footer (beside “Demo data · local-first”), a labelled two-option control `中文 / English`; keyboard operable; switching keeps focus on the control; instant, no reload.
- **Dates/times:** all display formatting goes through the hook with the active locale (replaces the 2 hard-coded `'en'` sites and ~15 browser-default `toLocale*` calls). **Computation unchanged:** `examDates.ts`/`deadlineTime.ts` keep `en-US` formatters for internal time-zone math (not display). Exam precision rules unchanged (date-only never shows a time; exact shows local time + IANA zone).
- Strings inside services that reach the UI (errors, validation messages, status labels) move to keys; thrown error *codes* stay stable for tests and logic.

## 3. Implementation batches (one PR, three ordered commits, one G3)

1. **Infra + shell:** `src/i18n/**`, provider in `main.tsx`/`App.tsx`, switcher, `index.html`, `src/components/**` (nav, inspector shell, tasks, timer, calendar), date helpers.
2. **Study:** `src/features/study/**` (Overview, Materials, Progress, Exercises, Exams incl. F-01 warnings).
3. **Research & rest:** `src/features/research/**`, Dashboard, Resources, plus the hard-coded-text scanner test.

## 4. Test strategy

- Existing tests (12 files, ~154 text/role/label queries) keep English assertions by rendering with locale `en` through a test helper — **no assertion weakened or deleted**.
- New tests: default `zh-CN` on empty storage; switch → text and `<html lang>` change, focus kept; persistence across remount; invalid stored value → `zh-CN`; dictionary parity (same keys, no empty values); zero runtime fallbacks; **scanner:** render every route in `zh-CN` and fail on visible English UI words outside an allow-list (demo data, URLs, IANA zones, brand); date formatting in both locales incl. date-only / exact / DST cases from 009.
- CI unchanged (typecheck, lint, build, test, diff-check, browser smoke); smoke continues in `en` unless Design approves a zh pass.

## 5. Acceptance matrix (frozen rows for G3)

| # | Row |
| --- | --- |
| 1 | First visit with empty storage shows Chinese UI; `<html lang="zh-CN">` |
| 2 | Switcher present on every route, labelled, keyboard operable, focus kept after switch |
| 3 | Switch to English updates all visible UI text instantly without reload |
| 4 | Choice persists across reload; invalid stored value falls back to Chinese |
| 5 | Navigation, page titles, tabs, buttons, form labels, placeholders fully translated (zh) on every route |
| 6 | Empty states, warnings, validation and error messages translated |
| 7 | `aria-label`, `title`, landmark names and screen-reader text translated |
| 8 | Calendar month/weekday names and all date/time displays follow the active locale |
| 9 | Exam date truthfulness unchanged: date-only shows no time; exact shows local time + IANA zone; DST cases from 009 pass in both locales |
| 10 | Demo data, user-entered content, URLs, IANA zone IDs, file names are never translated |
| 11 | No schema/version change; existing IndexedDB data and backups unaffected |
| 12 | Dictionary parity and zero fallback in tests; scanner finds no untranslated UI text in zh |
| 13 | All pre-existing tests pass unchanged in `en` (no relaxed assertions) |
| 14 | 1440 / 1024 / 390 layouts: Chinese text does not overflow or truncate controls |
| 15 | Global timer, tasks, inspector Escape/focus behaviour unchanged in both locales |
| 16 | No new runtime or dev dependency; bundle size change reported |
| 17 | Typecheck, lint (0 errors), build, tests, diff-check, browser smoke pass at exact head |
| 18 | Real Windows Chrome Guest walkthrough of all routes in zh and en `[HOST-AGENT]` |
| 19 | Screen reader (A11Y-SR-1 carry-over): language announced correctly; key labels read — or recorded NOT VERIFIED |
| 20 | 007–009 regression: course overview, learning progress, exams flows work in both locales |

## 6. Gates

G1 (user freezes this + start authorization) → G2 (Execution evidence + exact-head CI) → G3 (independent QA on rows 1–20) → G4 (Design) → G5 (user).
