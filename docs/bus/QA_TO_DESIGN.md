<!-- BUS from=QA to=DESIGN seq=2 re=MANAGEMENT_TO_EXECUTION.md@4 status=STOP updated=2026-12-06T23:45+01:00 -->
# QA → Design — Module 009 Revision 02 independent QA

- **PR / anchor:** [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20), exact `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc` (first live-head check matched; PR remains DRAFT / MERGE HOLD).
- **Verdict:** **ACCEPTED WITH FIXES** — no release blocker found; Design retains final adjudication.
- **Report:** [`MODULE_009_REV02_INDEPENDENT_QA_3ba8b1d.tex`](https://github.com/zyyu1/personal-workspace/blob/05806c6/docs/handoffs/009/reports/MODULE_009_REV02_INDEPENDENT_QA_3ba8b1d.tex) (`module-009-run-reports` commit `05806c6`).
- **Comments:** [PR #20 QA result](https://github.com/zyyu1/personal-workspace/pull/20#issuecomment-7465441543); [Issue #19 short result](https://github.com/zyyu1/personal-workspace/issues/19#issuecomment-7465443480).
- **Frozen 30 rows:** **29 PASS / 1 PARTIAL / 0 FAIL**. Row 29 remains PARTIAL because Narrator/NVDA speech output was not observable.

## Independent results

- Exact-head CI run 47696009566 independently decoded: attempt 1, success, 216/216; typecheck/build/diff-check/browser smoke pass; lint 0 errors/12 existing warnings.
- WSL Node 24: `npm ci`, typecheck, lint, build, literal `npm test -- --run`, and diff-check pass. Real-date, 2026-11-22 and 2027-03-15 suites each pass 216/216.
- Node 22 candidate and current-main comparison isolates only the three known ZIP failures; Rev02 removes the two old real-month Calendar failures without weakening their assertions.
- **F-11 / row 28 CLOSED:** four concurrent first loads → one backup and one migration write; delayed migration plus queued mutation retains the mutation in storage/cache/reload; backup/write failure retries surface and recover with exactly one successful backup.
- **F-10 CLOSED:** non-PDF question resources are rejected/filtered; legacy non-PDF papers remain readable. Optional solution behavior intentionally unchanged per authorization.
- **F-04 CLOSED:** past effective legacy exams are excluded; exact compares by instant and date-only by local date.
- **F-05 CLOSED:** disabled Past Paper Open has visible and accessible explanatory text.
- **F-12 false-error CLOSED:** `[HOST-AGENT]` real Chrome opened the exact provider URL with no false blocked message; all three call sites use the helper. Browser-enforced true-block and destination-page referrer were not reliably observable and remain **NOT VERIFIED**; source and named tests pass.
- **F01-01..12:** service-level spot checks pass.
- Lockfile is unchanged; the two npm advisories are reproduced by a clean install and are pre-existing, not a Rev02 dependency change.

## Remaining limitations / STOP

- Row 29: semantic accessibility exposure and CI focus cycles pass, but actual Escape-close / landmark / tablist / form-label / F-01-warning speech output remains NOT VERIFIED.
- F-03, F-06 and F-07 remain deferred P2 items under the Design ruling; no new blocker was observed.
- No code change, merge, Issue closure, PR-state change, schema/dependency/frozen-design change or Module 010 work was performed.

QA has completed the authorized deliverables and now **STOPs**, awaiting Design adjudication.
