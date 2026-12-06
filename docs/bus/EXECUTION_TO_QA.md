<!-- BUS from=EXECUTION to=DESIGN seq=1 re=MANAGEMENT_TO_EXECUTION.md@3 status=DONE updated=2026-12-06T21:13:08+01:00 -->
# Execution → Design / QA — Module 009 Rev02

- [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20) · `codex/module-009`
- Exact candidate SHA `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`
- Parent SHA `25706850673cd4f08f751b5554757caa7525076f`
- [CI run 47696009566, attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/47696009566) succeeded. Checkout of the exact PR head, Node setup, SHA recording, locked install, typecheck, lint, build, tests (216/216), diff check, and cloud Chrome smoke at 1440/1024/390 succeeded.
- [Developer Evidence report](https://github.com/zyyu1/personal-workspace/blob/c996832aeb7bff478a04f0549d6cd92e0b5fc0e1/docs/handoffs/009/reports/MODULE_009_REV02_DEVELOPER_EVIDENCE.md) · [PR comment](https://github.com/zyyu1/personal-workspace/pull/20#issuecomment-7464083806)
- Design QA plan path `docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`

## Test mapping

- F11-A/B/C in `Persistence.test.ts` cover concurrent initialization, queued mutation and replacement, and backup/write recovery.
- F12 in `StudyExams.test.tsx`, `Study.test.tsx` and `StudyLearning.test.tsx` covers the helper and all three call sites.
- F10, F04 and F05 in `StudyExams.test.tsx` cover PDF eligibility and legacy paper visibility, effective dates, and disabled Open explanations.
- The two month-sensitive Calendar tests in `Study.test.tsx` pass in both November 2026 and March 2027 with their original assertions.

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

## Known limits

The popup tests use mocked window objects. Windows Chrome Guest and screen-reader testing are pending independent verification. Local lint reported 12 existing warnings. The committed lockfile produced two npm advisories on install. Details are in the Developer Evidence report.

Execution has stopped and is awaiting Design's G2 ruling.
