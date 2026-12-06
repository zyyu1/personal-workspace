# Module 009 Rev02 Developer Evidence

Execution · 2026-12-06 (Europe/Berlin) · Management task seq 3

- [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20) · `codex/module-009`
- Candidate `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`
- Parent and authorized starting point `25706850673cd4f08f751b5554757caa7525076f`
- [Evidence file on the report branch](https://github.com/zyyu1/personal-workspace/blob/module-009-run-reports/docs/handoffs/009/reports/MODULE_009_REV02_DEVELOPER_EVIDENCE.md)
- Design QA plan path `docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`

## CI

[Run 47696009566, attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/47696009566) passed on the natural `pull_request` trigger. The run metadata and checkout log both identify the candidate SHA above. Checkout, Node setup, SHA recording, locked install, typecheck, lint, build, tests (216/216), diff check, and cloud Chrome smoke at 1440/1024/390 all succeeded. [Job 146229028529](https://github.com/zyyu1/personal-workspace/actions/runs/47696009566/job/146229028529)

## Implementation and regression tests

| Finding | Change and test coverage |
| --- | --- |
| F-11 | First callers share repository initialization. Mutate and replace wait for migration to finish before writing. A failed initialization clears the in-flight promise and leaves the cache unset. A retry in the same repository instance reuses successful backups for the same stored envelope revision and adapter. `Persistence.test.ts` F11-A checks three concurrent reads, one backup and one migration write. F11-B stalls the migration write and checks both mutation and replacement through cache, storage and reload. F11-C injects a backup failure and a write failure as separate cases and checks recovery with one successful backup each. |
| F-12 | Study Exams, Materials and Exercises use a shared helper that opens a blank tab, clears its opener, and navigates with `noreferrer`. It reports a blocked popup when `window.open` returns `null`. F12 tests in `StudyExams.test.tsx`, `Study.test.tsx` and `StudyLearning.test.tsx` cover the helper and all three call sites. |
| F-10 | The service and picker share the question PDF predicate. It uses Resource MIME first and falls back to kind or filename when MIME is absent or generic. The inspector shows a note for existing non-PDF question resources. The frozen design §6.1 applies the PDF requirement to questions, so optional solutions keep existing Resource eligibility. The F10 test in `StudyExams.test.tsx` covers rejection, picker filtering and persisted legacy data. |
| Row 30 date tests | `Study.test.tsx` covers “offers Study CourseOfferings and assessment deadlines in Global Calendar” and “ignores a stale Calendar query after the user changes project” under fixed local clocks in November 2026 and March 2027, with corresponding dated fixtures. The existing assertions are preserved in both cases. |
| F-04 | Overview uses the shared resolver to exclude past effective exam dates. Legacy and exact milestone times compare by instant. Date-only values compare by local calendar day. The F04 test in `StudyExams.test.tsx` checks both sides of the time cutoff and keeps a same-day date-only assessment. |
| F-05 | Unavailable question and solution Open buttons show the ResourceInspector wording in a tooltip and visible text linked through `aria-describedby`. The F05 test in `StudyExams.test.tsx` checks both buttons, their descriptions and their visible reasons. |

## Development environment and limits

- WSL Ubuntu with Node v24.23.0 / npm v11.21.3. Local `npm ci`, typecheck, lint, build, literal `npm test -- --run`, and diff check passed. All 216 tests passed in 12 files. At the parent SHA the same Node major reproduced the two Calendar month failures (200/202).
- The local lint output had 12 existing Research warnings and zero errors. Local `npm ci` reported two advisories (one low, one critical) against the committed lockfile. Dependency updates are outside Rev02.
- The popup regressions use mocked browser windows. Windows Chrome Guest and screen-reader testing are pending independent verification. Repository concurrency coverage is within one repository instance. The schema, stored envelope and persistence adapter interfaces are unchanged.

## Changed files

- `src/data/persistence/Persistence.test.ts`
- `src/data/persistence/repository.ts`
- `src/features/study/Study.test.tsx`
- `src/features/study/StudyExams.test.tsx`
- `src/features/study/StudyLearning.test.tsx`
- `src/features/study/components/CourseWorkspace.tsx`
- `src/features/study/components/ExamsView.tsx`
- `src/features/study/components/ExercisesView.tsx`
- `src/features/study/services/studyExamService.ts`
- `src/utils/openExternal.ts`
