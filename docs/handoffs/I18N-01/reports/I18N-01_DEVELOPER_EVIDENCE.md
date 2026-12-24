# I18N-01 — Developer Evidence (G2)

- Work order: MANAGEMENT_TO_EXECUTION seq 7; Issue #21
- PR: https://github.com/zyyu1/personal-workspace/pull/22 (DRAFT, not merged)
- Start: `cec428511eec1060f838feece68f8c32cc83e74d`
- Exact head: `5439bfe6ea81133b56ed14d05506d6cdcc93b985` (parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`)
- Commits: `93f9e89` batch 1 (core, shell, tasks, calendar, CI workflow) → `8f7fddc` batch 2 (Study) → `45af60d` batch 3 (Research, Resources, tests) → `5439bfe` fix-up (CSS only)
- 61 files changed, +4009 / −337. No dependency, `package.json`, lockfile, schema, version, seed, persistence or `src/services/**` change.

## Authorizations given by the user in the Execution chat (not by a dispatch ticket)

1. Run in a cloud container instead of WSL (answer "A" to the seq 2 STOP).
2. Add `.github/workflows/i18n-01-ci.yml`, a copy of the Module 009 read-only CI with the branch condition changed to `i18n-01` (answer to the seq 3 STOP). `module-009-ci.yml` is unchanged.

Design should record both on the Board.

## Exact-head CI

"I18N-01 CI", natural `pull_request` run `51604926292`: success.
https://github.com/zyyu1/personal-workspace/actions/runs/51604926292

Checkout exact head, record SHA, `npm ci`, typecheck, lint, build, test, diff check, browser smoke (1440/1024/390): all success. "Module 009 CI" shows skipped on this branch, as expected.

## Tests

Before: 12 files, 216/216. After: 13 files, 252/252. Existing assertions were not removed or changed; `src/setupTests.ts` starts them in `en`. Lint: 0 errors / 12 warnings before and after.

New file `src/i18n/i18n.test.tsx` (36 tests):

| Matrix row | Tests |
| --- | --- |
| 1 | first visit is zh-CN |
| 3 | switch updates text and `<html lang>` immediately, focus kept |
| 4 | choice persists across remount; invalid stored value → zh-CN |
| 8 | dates follow the active locale |
| 9 | unknown / date-only exam dates get no time; same instant across DST in both languages |
| 10 | a task titled with a UI word is shown verbatim; error messages keep their values |
| 12 | dictionary parity, no empty entry, same placeholders; scanner over 27 routes with zero untranslated text and zero fallback |
| 13 | the 216 existing tests |

Dialogs and inspectors were also swept once with a temporary click-through test (not committed): zero fallbacks after fixes.

## Dictionaries

1606 keys in `zh-CN`, 1606 in `en`. Keys are English source phrases.

## Bundle (vite gzip)

| Chunk | Before | After |
| --- | --- | --- |
| main `index-*.js` | 121.19 kB | 121.82 kB |
| `persistence-*.js` (preloaded on first load) | 6.59 kB | 55.64 kB |
| entry + all preloaded JS | 133.66 kB | 183.34 kB |

**The first-load JavaScript grows by about 49.7 kB gzip.** The main-chunk figure alone hides it: the bundler placed both dictionaries in the preloaded `persistence` chunk (the chunk name is incidental; persistence code is unchanged).

## Glossary

Assessment = 考核, Exam = 考试, Past Paper = 往年试卷, Inspector = 详情面板, Resource = 资料.

## Layout check (cloud headless Chrome, not [HOST-AGENT])

zh-CN screenshots at 1440 / 1024 / 390 on overview, resources, venues, calendar, timeline, course list and course exams.

- Fixed: at 768–1279px the Chinese sub-navigation wrapped one character per line (`5439bfe`).
- Still present: the project timeline scrolls sideways at 390px (57px in zh-CN, 73px in en).
- Still present: in en at 1024px "Venue Explorer / Submissions" overflows the collapsed rail; this change does not fix it.

## Not done

- Row 18 Windows walkthrough ([HOST-AGENT]) — not run.
- Row 19 screen reader — not run.

## Known limits

- Timer labels and follow-up task titles that the app composes (for example `Reading · <title>`) are stored in English as data.
- Demo / seed data stays in English, including requirement categories such as "Artifacts" and "Source".
- The scanner masks demo literals, so a UI word spelled exactly like demo data could go unnoticed.
