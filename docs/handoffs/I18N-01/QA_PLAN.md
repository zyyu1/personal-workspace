# I18N-01 — Independent Review Only QA Plan (G3)

Used only after Design accepts G2 and Management dispatches `to=QA` with the exact anchor.

1. **Preflight:** live PR head = anchor; diff `start..anchor` inside [EXECUTION_AUTHORIZATION §2](./EXECUTION_AUTHORIZATION.md); no `package.json`/lockfile/persistence/schema/workflow change; decode exact-head CI log.
2. **Local:** WSL Node 24 — `npm ci`, typecheck, lint, build, literal `npm test -- --run`; confirm pre-existing assertions unchanged (`git diff` of test files: only locale setup + additions).
3. **Matrix rows 1–20** of [DESIGN_APPROVED §5](./DESIGN_APPROVED.md), each PASS / PARTIAL / FAIL / NOT VERIFIED with evidence labels. Real Windows Chrome Guest, all routes in zh and en at 1440/1024/390 (`[HOST-AGENT]` allowed); fresh profile shows Chinese first; switch/persistence/invalid value; scanner result reproduced; exam date-only/exact/DST displays in both locales; demo data untranslated; IndexedDB unchanged (`schemaVersion`, backups).
4. **Copy review:** sample ≥ 40 Chinese strings across routes for correctness, consistency with the glossary, truncation/overflow.
5. **Row 19:** screen reader if observable, else NOT VERIFIED (carry A11Y-SR-1).
6. **Deliverable:** LaTeX report `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_<sha7>.tex` on `i18n-01-run-reports`, PR comment, Issue #21 short comment, `QA_TO_DESIGN.md`; verdict; STOP.
