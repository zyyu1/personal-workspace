# Module 009 Status — Design Approved / Code Start Authorized

- **Module:** 009
- **Name:** Study Workspace — Exams & Past Papers V1.0
- **Design state:** **APPROVED / DESIGN FROZEN** — user approved the V1.0 scope and D1–D6 design decisions on **2026-11-22 (Europe/Berlin)**.
- **Authoritative frozen design:** [`DESIGN_APPROVED.md`](./DESIGN_APPROVED.md) — frozen product scope, entity ownership, UI/UX, date precision/provenance, registration and real sitting/history contracts, per-offering practice, v2→v3 migration plan, and **30 frozen future acceptance requirements**.
- **Historical review draft:** [`DESIGN_DRAFT.md`](./DESIGN_DRAFT.md) remains intact as the previous design-review artifact. Its `NOT APPROVED` status reflects the earlier stage only, not the current design gate.
- **Implementation:** **START AUTHORIZED FOR CODE ONLY / NOT YET EXECUTED / PR NOT OPEN / MERGE HOLD**. Distinct [`MODULE_009_START_AUTHORIZATION.md`](./MODULE_009_START_AUTHORIZATION.md) and [`EXECUTION_INSTRUCTION.md`](./EXECUTION_INSTRUCTION.md) now published; [Issue #19](https://github.com/zyyu1/personal-workspace/issues/19) OPEN. Publishing the authority has **not** modified source, created a code branch/PR, started Claude/Codex or authorized any merge.
- **Independent QA:** **NOT STARTED**. The frozen 30-row acceptance matrix is a future validation requirement, **not** an assertion that 30 tests or QA checks passed.
- **Prerequisites for design:** Module 008 [PR #18](https://github.com/zyyu1/personal-workspace/pull/18) MERGED at `48558a862b299b030fbd680aa9677115c92ca773`, accepted candidate `d366710e51f5f4ab1cb6a10cb2919c46549afaed`, independent QA **30 PASS / 0 PARTIAL / 0 FAIL**; Issue #17 CLOSED. Module 007 previously fully accepted.
- **Source interface review:** actual accepted `main` contracts audited in [`CURRENT_MAIN_INTERFACE_AND_MIGRATION_AUDIT.md`](./CURRENT_MAIN_INTERFACE_AND_MIGRATION_AUDIT.md) against source code anchor `1a77022f0b1af013e137ec01cd3942e7028e3c0b`; **compatibility conditional PASS** for bounded implementation, including safe `v1/v2→v3`. Development must reverify **latest main** before coding.
- **Approved design decisions:** D1 Course-wide Past Paper with explicit offering-scoped practice; D2 explicit date precision, verified source and distinct registration milestones; D3 manually recorded paper-level practice with optional 008 per-question mapping; D4 existing offering-scoped Calendar reuse, no implicit full cross-domain rewrite; D5 real sitting and official/self-reported outcomes separated from practice; D6 mandatory **three-project current GitHub OSS evaluation** before implementation.
- **OSS and execution release:** Three verified candidates and five-factor analysis recorded in [`OSS_REUSE_REVIEW.md`](./OSS_REUSE_REVIEW.md); preferred conditional `@js-temporal/polyfill`, at most one timezone dependency after verification. **Separate code-only start approval granted** in [`MODULE_009_START_AUTHORIZATION.md`](./MODULE_009_START_AUTHORIZATION.md), to a user-initiated interactive Claude Code window after clean-main preflight. **Next gate: developer PR + QA handoff → independent Review Only QA**. No merge authority.
- **Other modules/automation:** Module 010 NOT AUTHORIZED; B2B paused; B3, background watcher/service/scheduler, unattended cloud agent or real Codex Queue NOT AUTHORIZED. Interactive Claude Code for **Module 009 repository coding only** is now explicitly permitted, not auto-launched.

## Design review chronology

1. 2026-11-22 — Module 009 `DESIGN_DRAFT.md` published as **DRAFT / NOT APPROVED**; prototype code work explicitly held.
2. 2026-11-22 — User explicitly approved Module 009 product design; Design Window froze `DESIGN_APPROVED.md` in commit `e27cc9d5660e57807063fa11a41eb00e9451e1de`, preserving the original draft.
3. 2026-11-22 — Design Window completed accepted-main technical audit and three-candidate GitHub OSS due diligence; published `EXECUTION_INSTRUCTION.md` and the **independent** `MODULE_009_START_AUTHORIZATION.md`; opened work [Issue #19](https://github.com/zyyu1/personal-workspace/issues/19).
4. **Current gate:** **DESIGN APPROVED / FROZEN; CODE START AUTHORIZED / NOT EXECUTED; QA NOT STARTED; MERGE HOLD.**

## Scoped CI permission addendum — 2026-11-22

- **User decision:** **APPROVED** a narrowly scoped GitHub Actions CI configuration/execution permission for the interactive Module 009 development window. [Formal CI approval](./MODULE_009_CI_PERMISSION_APPROVAL.md) on main commit `34d9b5e78701daa52d1d05aea82318e996b74e4f`.
- **CI scope:** one read-only checkout workflow for the Module 009 PR, Typecheck/Lint/Build/Tests/Diff; restrict trigger/job to `codex/module-009`, read-only token, no secrets, no deployment, no repository-settings/branch-protection edits.
- **Factual implementation status at approval:** GitHub main showed no CI workflow file and Issue #19 contained no detailed CI request comment; this is a controlled *permission to implement CI*, **not** evidence that a workflow is installed, that a GitHub scope was granted, or that CI has passed.
- **Unchanged gates:** Module 009 code is separately authorized but actual implementation/CI proof pending. Independent Review Only QA and a later separate Design Window merger approval remain mandatory. No Module 010, B2B/B3, scheduler, Codex Queue or unattended automation.

## Module 009 Cloud Preflight Run 01 — Design Window Disposition (2026-11-22)

- **Source evidence:** [`MODULE_009_PREFLIGHT_RUN01.tex`](https://github.com/zyyu1/personal-workspace/blob/2746f9493996225929fc33763f090bc3e825c73f/docs/handoffs/009/reports/MODULE_009_PREFLIGHT_RUN01.tex) on the separate `module-009-run-reports` branch, report commit `2746f9493996225929fc33763f090bc3e825c73f` (**not main; evidence only**).
- **Run 01 result:** Repository/interface preflight reported PASS, but the Cloud Claude session lacked `node_modules`, npm registry resolution failed `ENOTFOUND` and offline cache install failed `ENOTCACHED`. Typecheck/Lint/Build/Test and real-browser checks were **BLOCKED / NOT RUN**, not source-code FAIL.
- **Formal decision:** [Design Window Run 01 disposition](./MODULE_009_PREFLIGHT_RUN01_DISPOSITION.md), commit `f01d87381923de695c20b33612e81aaf85d505f5`: **ACCEPT STOP / OPTION 1 APPROVED — SWITCH TO USER-INITIATED LOCAL WINDOWS CLAUDE CODE RUN 02; NEW ENVIRONMENT PREFLIGHT REQUIRED**. The failed cloud session remains STOPPED; no new cloud network/Windows access is implicitly granted.
- **Current main advanced since Run01:** `1101415` → `b6140bd` via two **documentation-only** CI approval commits; Run02 must freshly verify latest `main` and fully read frozen `DESIGN_APPROVED.md` including all 30 rows (Run01 only read its outline).
- **CI:** Earlier Run01 report's 'CI request pending' statement is superseded: **scoped CI approved** by user and Design Window under `MODULE_009_CI_PERMISSION_APPROVAL.md`; no actual workflow or CI PASS is implied.
- **Unchanged product gate:** Module 009 **DESIGN APPROVED / CODE START AUTHORIZED CONDITIONAL ON RUN02 PRECHECK / IMPLEMENTATION NOT STARTED / INDEPENDENT QA NOT STARTED / MERGE HOLD**. Issue #19 stays OPEN. No Module 010/B2B/B3/real Codex Queue/background operation.

### Follow-up: Draft CI-only PR #20 exists after Run01 STOP

- Subsequent live GitHub inspection found [PR #20](https://github.com/zyyu1/personal-workspace/pull/20) **OPEN / DRAFT / NOT MERGED**, `codex/module-009` observed HEAD `d131025bf8c7b67f6fcae8ac798c6a662244a974`, with **one CI workflow file only** (`.github/workflows/module-009-ci.yml`, +77 lines). This state arose **after** Run01's historical report that the branch/PR were absent; it does not indicate executable 009 application code or a passed CI/QA.
- **Operator handoff update:** [Run01 disposition with post-decision addendum](./MODULE_009_PREFLIGHT_RUN01_DISPOSITION.md) now requires local Windows Run02 to **inspect/reuse existing PR #20 and branch**, verify current HEAD and CI-only diff, and safely reconcile latest main without force/reset/rebase. No second branch or PR should be created for the same approved work.
- **Remaining status:** Run01 cloud environment blocked; local Windows development environment not yet validated; implementation/QA **NOT VERIFIED**; **MERGE HOLD**. Issue #19 remains the work order; any later branch changes must be reviewed at execution time.

## Implementation — PR open / independent QA pending (2026-11-22 18:08 CET; branch `codex/module-009` snapshot `845c825`, written before the Run02 conflict decision — no longer the current section)

- **State:** **IMPLEMENTED / PR OPEN / INDEPENDENT QA PENDING / MERGE HOLD.** Earlier lines in this file are the main-branch authorization history and remain unchanged.
- **Executor:** Claude Code cloud Development / Execution Window (no access to the user's Windows host). Branch `codex/module-009` created from latest clean `main` `b6140bd`; source contracts matched the audit baseline `1a77022` (docs-only changes since).
- **PR:** https://github.com/zyyu1/personal-workspace/pull/20 — exact final HEAD published in the PR Review Only request comment.
- **Handoff:** [`QA_HANDOFF.md`](./QA_HANDOFF.md) with changed files, migration/backup proof, CI command results, cloud-browser evidence, dependency decision (none added) and the 30-row developer self-check (developer evidence only; 29 PASS / 1 PARTIAL — row 29 browser scope).
- **CI:** scoped workflow `.github/workflows/module-009-ci.yml` under `MODULE_009_CI_PERMISSION_APPROVAL.md`; Node 24; typecheck, lint (12 pre-existing warnings, 0 new), build, 186/186 tests, diff check and cloud Chrome smoke pass.
- **Not done / not authorized:** no merge, no Issue #19 closure, no QA PASS claim, no Module 010, B2B/B3, Codex Queue, scheduler or service.

## Module 009 Cloud Run02 authority conflict — Design decision (2026-11-22)

- **New source evidence:** [`MODULE_009_DEV_RUN02_CLOUD.tex`](https://github.com/zyyu1/personal-workspace/blob/77cedf7/docs/handoffs/009/reports/MODULE_009_DEV_RUN02_CLOUD.tex) (evidence-only branch) reports implementation on existing [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20), observed HEAD `845c82513f4ff233035d572146423eeed9eec7f4` and a time-overlapping cloud instruction vs later Run01 STOP. Current PR diff has actual source, tests and QA_HANDOFF, not just CI (the earlier CI-only snapshot above remains chronological history, not current).
- **Verified CI evidence:** GitHub [Actions run 45047487262](https://github.com/zyyu1/personal-workspace/actions/runs/45047487262) is SUCCESS at `ed1c4095c0b9b6990da02d6fc0164decb7b03307`, before the later docs-only PR HEAD. Reported 186/186 tests, no lint errors/12 existing warnings, cloud Chrome 1440/1024/390; **not independent QA** and not proof of the later HEAD.
- **Developer self-check:** **29 PASS / 1 PARTIAL** (row 29: Windows-host/file-permission browser evidence missing). QA 30-row frozen matrix remains **INDEPENDENT QA NOT STARTED / NO ACCEPTANCE CLAIM**.
- **Conflict:** PR #20 was observed OPEN/DRAFT/UNMERGED and `mergeable_state=dirty` because main and branch both appended STATUS histories. **Do not merge PR #20 into main**.
- **Formal superseding scoped authorization:** [`MODULE_009_CLOUD_CONFLICT_RECONCILIATION_AUTHORIZATION.md`](./MODULE_009_CLOUD_CONFLICT_RECONCILIATION_AUTHORIZATION.md), main commit `ee7a65ebf1bd9acb7ad51b162d0e90ea43af9ccf`: **ONE-TIME CLOUD Git-ONLY main→branch ordinary merge, preserve both STATUS histories, re-run exact-head CI, submit Review Only QA request, STOP**. This supersedes the prior cloud STOP **only for this branch maintenance/handoff**, not for continued source development. Windows-specific row29 verification remains a future QA gate.
- **Current governance gate:** **DESIGN FROZEN / IMPLEMENTATION CANDIDATE EXISTS / CONFLICT RECONCILIATION AUTHORIZED BUT NOT YET PERFORMED / INDEPENDENT QA PENDING / MERGE HOLD**. Issue #19 remains OPEN; no Module 010, B2B/B3, background daemon or real Codex Queue.

## Current resolution — main→branch reconciliation performed (2026-11-22; CURRENT)

- **Authority:** [`MODULE_009_CLOUD_CONFLICT_RECONCILIATION_AUTHORIZATION.md`](./MODULE_009_CLOUD_CONFLICT_RECONCILIATION_AUTHORIZATION.md) (main `ee7a65e`, recorded `37790dd`). This one-time exception supersedes the earlier cloud-operator STOP **only** for this Git reconciliation, the exact-head CI rerun and the Review Only QA request. It is not an approval of further cloud source development, and the earlier STOP and Run02 records above stay as written.
- **Action:** ordinary non-force merge of `origin/main` `37790dd6f3d70afd6cd28d4588dc7ec31e10b4ca` into `codex/module-009` `845c82513f4ff233035d572146423eeed9eec7f4`. The only conflict was this file; both append-only histories are kept in chronological order. No application code, test, dependency or workflow change in the merge.
- **Gate:** exact-head CI rerun required before the Review Only QA request; developer self-check stays **29 PASS / 1 PARTIAL** (row 29 Windows-host / file-permission browser evidence still missing). **INDEPENDENT QA PENDING / PR #20 DRAFT / MERGE HOLD.** Issue #19 OPEN. No Module 010, B2B/B3, Codex Queue, scheduler or service.

## Final — Revision 02 accepted and merged (2026-12-06; CURRENT, supersedes the MERGE HOLD entries above)

- **QA Rev01** at `25706850673cd4f08f751b5554757caa7525076f`: REJECTED 27/2/1 (F-11 P1, row 28 FAIL) — `module-009-run-reports@f1b828b`; F-01 and F-02 closed ([ruling](./F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md)).
- **Rev02** `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc` (F-11, F-12, F-10, F-04, F-05, date-deterministic tests): G2 ACCEPTED (CI run 47696009566, 216/216).
- **QA Rev02:** ACCEPTED WITH FIXES, 29 PASS / 1 PARTIAL / 0 FAIL — `module-009-run-reports@05806c6`, PR #20 comment 7465441543.
- **G4:** ACCEPTED ([REV02_G4_RULING.md](./REV02_G4_RULING.md)). Known limitations: A11Y-SR-1 (screen-reader speech NOT VERIFIED, row 29), F-12 residual (true popup block / referrer not observable), deferred P2 F-03, F-06, F-07.
- **G5:** user DEC-5=A in the Design window. Ordinary non-force merge of exact `3ba8b1d` → merge commit `37423270d4e41148df2ffd40aaf2031b2a0b5ade` (parents `3a0a7ec`, `3ba8b1d`), `merged_at` 2026-12-06T21:52:46Z. PR #20 MERGED; Issue #19 closed after this reconciliation.
- **Module 009: MERGED / FINAL ACCEPTED (with recorded limitations).** No Module 010 authorized.

