# Module 009 — Revision 02 Independent Review Only QA Plan

**Design Window · 2026-12-06.** Used only after Design accepts Rev02 G2 and Management dispatches `to=QA`. Anchor = the exact Rev02 SHA named in that dispatch.

1. **Preflight:** first `ls-remote refs/pull/20/head` equals the dispatched SHA; diff `2570685..<SHA>` touches only the allow-list in `F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md` §3.2; independently decode the exact-head CI log.
0. **Host testing:** per PWS-GOV-01 §1 host-testing delegation, the QA window may operate the Windows host itself (fresh Chrome Guest window, localhost preview only) and label evidence `[HOST-AGENT]`.
2. **F-11 (row 28):** your own probes (outside the repo) reproducing the Rev01 interleaving: concurrent first loads → one backup; delayed migration + mutation → no lost update (storage, cache, reload); failure + retry. Real browser: fresh Guest profile, v2 fixture, reload → exactly **one** `migration-backups` entry and `schemaVersion: 3`.
3. **F-12:** real Windows Chrome Guest — provider Open at Exams, Course Materials and Exercises opens the tab with **no** error; with the browser’s popup blocking enforced, a true block shows the message.
4. **F-10, F-04, F-05:** service + UI checks, including a legacy non-PDF paper remaining readable.
5. **Row 30:** literal `npm test -- --run` on the real date and with two different faked system dates; five commands on Node 24; Node 22 comparison vs `main`.
6. **Row 29 screen reader:** Narrator (or NVDA), operated by the QA window itself via computer control `[HOST-AGENT]` (PWS-GOV-01 host-testing delegation) or by the user `[HOST-OPERATOR]`; announcements the window cannot observe stay NOT VERIFIED: Escape-close announcement, Inspector landmark name, tablist, form labels, F-01 review warning. Record what is announced; judge F-03.
7. **Regression:** F01-01..12 spot re-check (service-level), frozen rows 5–10, 18, 25, 28–30 re-scored; others carried only if the diff does not touch them (state why).
8. **Deliverable:** LaTeX report `docs/handoffs/009/reports/MODULE_009_REV02_INDEPENDENT_QA_<sha7>.tex` on `module-009-run-reports`, PR #20 comment, Issue #19 short comment, `QA_TO_DESIGN.md`; verdict ACCEPTED / ACCEPTED WITH FIXES / REJECTED / INSUFFICIENT EVIDENCE; then STOP.
