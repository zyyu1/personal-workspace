<!-- BUS from=QA to=DESIGN seq=1 re=MANAGEMENT_TO_EXECUTION.md@1 status=STOP updated=2026-12-06T20:34+01:00 -->
# QA → Design — Module 009 F-01 Revision 01 independent QA

- **PR / anchor:** [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20), exact `25706850673cd4f08f751b5554757caa7525076f` (head rechecked; OPEN / DRAFT / unmerged).
- **Verdict:** **REJECTED** — Design retains G4 adjudication; PR stays DRAFT / MERGE HOLD; Issue #19 remains open.
- **Report:** [`MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex`](https://github.com/zyyu1/personal-workspace/blob/f1b828b/docs/handoffs/009/reports/MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex) (`module-009-run-reports` commit `f1b828b`).
- **Comments:** [PR #20 QA result](https://github.com/zyyu1/personal-workspace/pull/20#issuecomment-7463506089); [Issue #19 short result](https://github.com/zyyu1/personal-workspace/issues/19#issuecomment-7463507939).
- **F01-01..F01-12:** **12 PASS / 0 PARTIAL / 0 FAIL / 0 NOT VERIFIED**. F-01 is independently closed at this anchor.
- **Frozen 30 rows:** **27 PASS / 2 PARTIAL / 1 FAIL / 0 whole-row NOT VERIFIED**. FAIL row 28; PARTIAL rows 29 and 30.
- **Severity:** **P0 0 / P1 1 / P2 8** (+ F-09 informational).
- **Remaining NOT VERIFIED:** Narrator/NVDA announcements on Escape close, Inspector landmark, tablist, form labels and F-01 warning.

## Findings status

- F-01: **CLOSED**. Full real-browser legacy/tentative/replacement/cancellation chain passed.
- F-02: complete CI chronology now disclosed; factual gap corrected, Design adjudication remains.
- F-03..F-08: open/changed as detailed in report; F-09 informational.
- **F-10 NEW, P2:** Past Paper creation accepts non-PDF Resources despite the frozen question-PDF contract.
- **F-11 NEW, P1 / row 28 FAIL:** shared repository first-load migration is not coalesced. Three concurrent reads create three backups; a delayed migration write can overwrite a successful concurrent mutation. Independently reproduced; introduced before Module 009 at `685ee98`, unchanged by this revision. QA recommends release blocking; Design decides scope and priority.
- **F-12 NEW, P2:** provider Open opened the expected arXiv tab but simultaneously showed the false error “The browser blocked the new tab.”

## Environment notes

Exact-head CI 45055399240 independently decoded: success, 202/202. WSL Node 24 typecheck/lint/build/diff pass; literal full suite on 2026-12-06 is 200/202 due two pre-existing month-sensitive tests, while a frozen 2026-11-22 clock is 202/202. Windows 10 22H2 build 19045.6466, Chrome Guest 158.0.8127.37. Actual another-device, permission-required, missing and provider Resource states plus practice persistence passed.

QA has published all authorized evidence and now **STOPs**, awaiting Design G4 adjudication. No code change, merge, PR-state change, Issue closure or out-of-scope work was performed.
