# Module 009 — G4 Ruling on F-01 Rev01 QA and Revision 02 Remediation Authorization

**Design Window · 2026-12-06 20:50 (Europe/Berlin)** · parent `main@763803c`.
**Decision authority:** User delegated at 20:37 in the Design window: “按照推荐方案进行，可以直接派单执行，无需征询我的同意”. All choices below are the Design-recommended options under that delegation. **G5 merge, Issue closure and new modules are NOT covered** and remain for the user’s explicit choice.

## 1. Inputs verified by Design (GitHub API / git, 2026-12-06)

- PR #20 OPEN / DRAFT, head `25706850673cd4f08f751b5554757caa7525076f` (unchanged during QA).
- QA report `docs/handoffs/009/reports/MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex` at `module-009-run-reports@f1b828b`; PR #20 comment `7463506089`; Issue #19 comment `7463507939`; bus `QA_TO_DESIGN.md` seq 1 (`b4a7eda`).
- CI run `45055399240`: exact head, success, 202/202 (Design verified earlier; QA independently decoded).
- Design source check at `2570685`:
  - **F-11 confirmed by reading:** `src/data/persistence/repository.ts` `load()` caches only after completion; `getState` calls `load()` outside the mutation queue; no in-flight promise sharing → concurrent first loads each back up, migrate and write; a late migration write can overwrite a queued mutation’s write and replace `cache`. Code from `685ee98` (A01-1, 2026-11-21).
  - **F-12 confirmed by reading:** `window.open(url,'_blank','noopener,noreferrer')` returns `null` by specification when `noopener` is set; `ExamsView.tsx:156`, `CourseWorkspace.tsx:35` (007) and `ExercisesView.tsx:27` (008) treat `null` as “The browser blocked the new tab” → false error after a successful open.
  - **F-10:** frozen design §6 defines `questionResourceId` as the question **PDF**; `createPastPaper` validates existence only.

## 2. G4 ruling on QA Rev01 at `2570685`

**REJECTED — remediation required (Revision 02).** QA verdict upheld.

| Item | Ruling |
| --- | --- |
| F-01 | **CLOSED** (F01-01..12 = 12/12 PASS, incl. real Windows Guest UI chain). |
| F-02 | **CLOSED** — full CI chronology is now disclosed (developer Rev01 §6, QA confirmed); disclosure gap recorded as a process lesson, no further action. |
| F-11 (P1, row 28 FAIL) | **Release blocker. Fix in Rev02** although pre-existing: frozen row 28 requires migration/write safety for 009’s v3 migration. |
| F-10 (P2) | **Fix in Rev02** — frozen contract violation. |
| F-12 (P2) | **Fix in Rev02** — false error; same pattern in 007/008 call sites fixed with one shared helper. |
| Row 30 date-sensitive tests | **Fix in Rev02** — two Calendar tests depend on the real month; make them clock-deterministic without weakening assertions. |
| F-04 (P2) | **Fix in Rev02** — past legacy-only exams must not appear as upcoming. |
| F-05 (P2) | **Fix in Rev02** — disabled Open must explain why (match ResourceInspector wording). |
| F-03 (P2) | Deferred (shared `InspectorShell`; final focus correct). Re-evaluate after the Rev02 screen-reader test. |
| F-06, F-07 (P2) | Deferred as known cosmetic / reporting limitations. |
| F-08 | Superseded by Rev01 real-browser coverage; screen reader remains for Rev02 QA. |
| F-09 | Informational, no action. |
| “Withdraw previous confirmation” | Out of 009 scope; future design. |

## 3. Revision 02 — Execution authorization

**Branch:** existing `codex/module-009` (PR #20, stays DRAFT). **Start:** exactly `25706850673cd4f08f751b5554757caa7525076f`; if PR head differs → STOP. Normal non-force commits, author `yu ziyi`. Do not merge `main` into the branch.

### 3.1 Required changes

1. **F-11 repository initialization (P1).** In `createVersionedRepository`, share a single in-flight initialization promise so concurrent `getState`/`mutate`/`replace` calls before the first load completes perform **exactly one** read → backup → migrate/seed-merge → write. On failure, clear the in-flight promise so a later call can retry; no partial cache. A mutation queued during initialization must run after it and its write must never be overwritten by the initialization write. Public contract (`RepositoryContract`) and stored envelope shape unchanged; no schema/version change.
2. **F-12 truthful new-tab open.** Add one helper (e.g. `src/utils/openExternal.ts`) that opens the URL in a new tab, severs `opener` on the returned window, reports “blocked” **only** when the browser actually returned no window, and never relies on the `noopener` return value. Use it at the three call sites (ExamsView, CourseWorkspace, ExercisesView). `ResourceInspector.tsx` may use it only if needed for consistency (allowed).
3. **F-10 Past Paper question PDF.** Service rejects a `questionResourceId` whose Resource is not a PDF (by the Resource’s existing MIME/kind/extension fields — use what the Resource model already exposes; no new field). The picker offers only eligible Resources. Optional solution Resource: allow PDF only if the frozen §6 text requires it, otherwise unchanged — document the choice. Existing stored papers are **not** migrated or deleted; a non-PDF legacy paper stays readable with a visible note.
4. **Row 30 determinism.** Make the two month-sensitive Calendar tests (identify exactly) use a fixed clock / fixed demo dates. No assertion removed or loosened; the literal `npm test -- --run` must pass on any date.
5. **F-04.** Overview/summary “upcoming” uses the shared resolver’s effective date and excludes effective dates in the past (date-only compares by local date; exact by instant).
6. **F-05.** Disabled Open in the Past Paper Inspector shows a textual reason (title and visible/accessible text), wording consistent with `ResourceInspector`.

### 3.2 File allow-list

`src/data/persistence/repository.ts`, `src/data/persistence/Persistence.test.ts`, `src/utils/openExternal.ts` (new), `src/features/study/services/studyExamService.ts`, `src/features/study/components/ExamsView.tsx`, `src/features/study/components/CourseWorkspace.tsx`, `src/features/study/components/ExercisesView.tsx`, `src/features/research/resources/components/ResourceInspector.tsx` (only for 3.1.2), `src/features/study/StudyExams.test.tsx`, `src/features/study/Study.test.tsx`, `src/features/study/StudyLearning.test.tsx`, plus the test file(s) containing the two month-sensitive tests (clock fix only), `src/styles.css` (only if needed). Anything else → STOP. Not allowed: `types.ts`, schema/migrations, `package.json`/lockfile, CI workflow, smoke script, frozen design.

### 3.3 Required tests (new, named, no relaxed assertions)

- F11-A: N≥3 concurrent first `getState()` on v2 data → exactly 1 backup, 1 migration write, all callers get identical v3 state.
- F11-B: controlled interleaving: slow migration + `mutate()` issued during it → final storage **and** cache contain the mutation; reload confirms.
- F11-C: injected backup failure / write failure during initialization → error surfaced, no cache, next call retries and succeeds once storage recovers; still exactly one successful backup.
- F12: helper returns success when a window object is returned (even though `noopener` is applied), reports blocked only for a `null` return; each call site shows no false error.
- F10: non-PDF question Resource rejected by service and absent from picker; legacy non-PDF paper still readable.
- Row 30: the two tests pass under two different fixed system dates.
- F04 and F05 regression tests.
- All existing tests (202) still pass.

### 3.4 Execution deliverables

Exact-head CI (natural `pull_request` trigger; no reruns unless a run is infrastructure-failed — report it). Developer Evidence: PR #20 comment + new file `docs/handoffs/009/reports/MODULE_009_REV02_DEVELOPER_EVIDENCE.md` on `module-009-run-reports`. Then overwrite `docs/bus/EXECUTION_TO_QA.md` with PR, exact SHA, parent, changed files, CI run, test mapping, and the QA plan path **`docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`**. Then STOP. Any blocker → `status=STOP` and wait for Design.

### 3.5 Host testing

If Execution needs a manual check on the Windows host (e.g. F-12 real new-tab behaviour), it may operate the computer itself per PWS-GOV-01 §1 host-testing delegation (fresh Chrome Guest window, localhost preview only, no personal data/accounts/credentials), and label it `[HOST-AGENT]`. Developer host checks are evidence for G2 only, not QA.

## 4. Not authorized

Merge, Issue closure, PR ready-for-review, Module 010, I18N-01 implementation, F-03/F-06/F-07 changes, new dependencies, schema changes.
