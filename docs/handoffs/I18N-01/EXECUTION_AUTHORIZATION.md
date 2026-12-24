# I18N-01 — Execution Start Authorization (G1)

**Design Window · 2026-12-24** · user DEC-6=A, DEC-7 (Design window). Work order: [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21). Binding design: [DESIGN_APPROVED.md](./DESIGN_APPROVED.md) (all sections, matrix rows 1–20).

## 1. Identity

- **Start:** exact `main` commit named in the Management dispatch (Design-observed `main` at authorization time; first `ls-remote` must match, else STOP).
- **Branch:** `i18n-01` (new, from that start). **PR:** open a **DRAFT** PR to `main` titled `I18N-01: zh-CN default UI with language switch`, linking Issue #21.
- Commits: normal, non-force, author `yu ziyi`; three ordered batch commits per design §3 (extra fix-up commits allowed, no rewriting history). Do not merge `main` into the branch unless Design authorizes.

## 2. Allow-list

- **Add:** `src/i18n/**`.
- **Modify:** `index.html` (`lang` only), `src/main.tsx`, `src/App.tsx`, `src/styles.css` (layout of switcher / Chinese text fitting only), `src/components/**`, `src/features/**` (components and services, for UI strings and display formatting only), `src/utils/**` (display formatting helpers only), `src/setupTests.ts` (default test locale `en`), all `src/**/*.test.ts(x)` (locale setup + new tests; **no existing assertion removed or loosened**), `tools/ci/module-009-browser-smoke.mjs` (**only** to set `pws.locale=en` before navigation so existing English assertions keep their meaning).
- **Forbidden:** `src/data/persistence/**`, `src/**/types.ts` schema/versions, migrations, `package.json`, lockfile, `.github/workflows/**`, frozen 007–009 design docs. Need anything else → `status=STOP`.

## 3. Rules

- No new dependency of any kind. No schema/version/seed change. Time-zone computation code in `examDates.ts` / `deadlineTime.ts` stays byte-identical in logic (display wrappers may change).
- Error codes thrown by services stay stable; only user-facing messages move to dictionary keys.
- Demo/seed data, user content, URLs, IANA IDs, file names are never translated.
- Chinese copy: natural, concise Simplified Chinese; keep established terms consistent (e.g. Assessment = 考核, Exam = 考试, Past Paper = 往年试卷, Inspector = 详情面板, Resource = 资料); list the glossary in the evidence.

## 4. Required evidence (G2)

Exact-head CI success (natural `pull_request` run); test count before/after; bundle size before/after (`dist` gzip of main JS); new tests mapped to matrix rows 1, 3, 4, 8, 9, 10, 12, 13; dictionary key count per locale; glossary; screenshots or `[HOST-AGENT]` notes for zh and en at 1440/390 optional. Deliver: PR comment + `docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md` on branch `i18n-01-run-reports`; then overwrite `docs/bus/EXECUTION_TO_QA.md` (PR, exact SHA, CI run, QA plan path `docs/handoffs/I18N-01/QA_PLAN.md`) and STOP. Host testing per PWS-GOV-01 §1 allowed (`[HOST-AGENT]`).

## 5. Not authorized

Merge, Issue close, PR ready-for-review, Module 010, any dependency, schema change, Board/bus files other than Execution's own outbox.
