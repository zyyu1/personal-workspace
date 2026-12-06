# Module 009 — G4 Ruling on Revision 02 Independent QA

**Design Window · 2026-12-06 22:42 (Europe/Berlin)** · parent `main@f5e9b63`.

## Inputs verified by Design

- PR #20 OPEN / DRAFT, head `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc` (unchanged since G2); GitHub `mergeable_state=clean`.
- QA report `docs/handoffs/009/reports/MODULE_009_REV02_INDEPENDENT_QA_3ba8b1d.tex` at `module-009-run-reports@05806c6`; PR #20 comment 7465441543; Issue #19 comment 7465443480; bus `QA_TO_DESIGN.md` seq 2 (`f5e9b63`).
- QA verdict **ACCEPTED WITH FIXES**; frozen matrix **29 PASS / 1 PARTIAL / 0 FAIL**; F-11, F-10, F-04, F-05, F-12 (false error) closed; row 30 closed (216/216 on real date and two fixed dates); lockfile unchanged, npm advisories pre-existing.
- Process notes: QA bus header shows `updated=23:45` (actual commit 22:40) and commit message `docs(bus): …` instead of `bus(qa): seq 2` — recorded, no effect on evidence.

## Ruling

**G4 = ACCEPTED** for exact `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`, with these recorded known limitations (not release blockers):

1. **Row 29 screen-reader speech NOT VERIFIED.** Accessibility tree exposure (Inspector landmark, tablist, labels) and real keyboard/focus cycles passed; actual Narrator/NVDA announcements were not observable. Carried as **A11Y-SR-1** to the next real-device accessibility pass (planned together with I18N-01 QA).
2. **F-12 residual:** browser-enforced true popup block and destination referrer not observable; source and tests pass.
3. **Deferred P2:** F-03 (transient body focus), F-06 (time-zone cosmetics), F-07 (smoke check counting).
4. Out of scope: “withdraw previous confirmation” capability (future design); Node 22 ZIP failures pre-existing on main.

## Next gate

**G5 (merge) requires the user’s explicit choice in the Design window.** Ordinary non-force merge of exact `3ba8b1d` only; afterwards reconcile `docs/handoffs/009/STATUS.md` and `docs/handoffs/INDEX.md`, post factual merge evidence to PR #20 / Issue #19, then close Issue #19.
