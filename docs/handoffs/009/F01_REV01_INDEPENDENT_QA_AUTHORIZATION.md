# Module 009 — F-01 Revision 01 Independent Review Only QA Authorization (WSL + Windows Host)

**Design Window · 2026-12-06 (Europe/Berlin)**
**Decision:** **F-01 REV01 DEVELOPER EVIDENCE RECEIVED / INDEPENDENT REVIEW ONLY QA AUTHORIZED AT `2570685` / LOCAL WSL REPRODUCTION + WINDOWS HOST BROWSER EVIDENCE IN SCOPE / PR #20 DRAFT / MERGE HOLD.**

- **Work Issue:** [#19](https://github.com/zyyu1/personal-workspace/issues/19), OPEN.
- **Candidate:** [Draft PR #20](https://github.com/zyyu1/personal-workspace/pull/20), branch `codex/module-009`.
- **Sole QA anchor:** `25706850673cd4f08f751b5554757caa7525076f`. Parent = previous QA anchor `a042be2304bee7ef56678d719ea3a09999a95cce`.
- **Developer evidence (not QA):** [`MODULE_009_F01_REMEDIATION_REV01.md`](https://github.com/zyyu1/personal-workspace/blob/21038df9a99d3c7a02b3acd2c1ae1e0d242fd88d/docs/handoffs/009/reports/MODULE_009_F01_REMEDIATION_REV01.md) on `module-009-run-reports` (`21038df`), plus the PR #20 Developer Evidence comment.
- **Developer-reported CI:** [run 45055399240](https://github.com/zyyu1/personal-workspace/actions/runs/45055399240), claimed SUCCESS at `2570685`, 202/202 tests. **Not yet independently verified by the Design Window** (this session had git read access only, no GitHub API). QA must verify it.
- **Binding contracts:** [DESIGN_APPROVED.md](./DESIGN_APPROVED.md) §5.1, §8, §10 (30 frozen rows); [F-01 ruling](./F01_LEGACY_VERIFIED_CALENDAR_PRESERVATION_RULING.md) §2–§4 (F01-01..F01-12 and release blockers); [F-01 remediation authorization](./F01_CODE_REMEDIATION_EXECUTION_AUTHORIZATION.md).
- **Previous independent QA:** [`MODULE_009_INDEPENDENT_QA_REVIEW_a042be2.tex`](https://github.com/zyyu1/personal-workspace/blob/720abcfa14c9d3cc69844240264415b62e6c8856/docs/handoffs/009/reports/MODULE_009_INDEPENDENT_QA_REVIEW_a042be2.tex) — 26 PASS / 4 PARTIAL / 0 FAIL / INSUFFICIENT EVIDENCE. **Its results do not carry over to `2570685`.**

## 0. Design Window verification performed before this authorization

Via anonymous git reads only (2026-12-06):

- `refs/pull/20/head` = `refs/heads/codex/module-009` = `2570685…`; `main` = `2f9d9578cb53738e0c180b7cf6b5330c238275c4`.
- `git diff --stat a042be2 2570685`: exactly 7 files, +225/−30 — `GlobalCalendarPage.tsx`, `StudyExams.test.tsx`, `CourseWorkspace.tsx`, `ExamsView.tsx`, `studyExamService.ts`, `globalCalendarService.ts`, `styles.css`. All inside the F-01 allow-list; `types.ts`, migration, `package.json`, lockfile, workflow and smoke script unchanged.
- No QA report exists for `2570685` on `module-009-run-reports` (latest commit `21038df` = developer evidence).

**User-provided local environment (observed by Design Window from the user's terminal, 2026-12-06):** Windows host with WSL Ubuntu; `nvm` installed; Node **v24.23.0** / npm **11.21.3** (default) and Node **v22.23.5** / npm **10.9.9**; clone `~/pw-qa` detached at exactly `2570685…`, `git status --short` empty. QA must re-check all of this itself.

## 1. QA operator and separation

A **QA window distinct from both the Development/Execution Window that authored `2570685` and this Design Window**. Recommended: a fresh Claude Code session running **inside WSL Ubuntu** in `~/pw-qa`, so that source review, CI-log verification and local command reproduction happen in one independent place. A cloud Review Only window may do Parts A–B instead, but Parts C–D then still require the WSL/Windows operator.

**Review Only:** no source/test/workflow/script edits, no commits or pushes to `codex/module-009`, no force/reset/rebase on shared refs, no PR ready-for-review, merge or Issue close. `~/pw-qa` stays a read-only review checkout: `git status --short` must be empty at the end (ignored `node_modules/`, `dist/` are fine). Any fixture or helper script lives **outside** the repository (e.g. `~/qa-009-rev01/`).

Windows host actions (keyboard, browser, file picker, screen reader) are performed physically by the **user as host operator**; the QA window directs them and records what is observed. Label such evidence honestly (see §6).

## 2. Part A — Preflight (STOP on any mismatch)

1. Re-fetch live PR #20: OPEN / DRAFT / UNMERGED, head exactly `25706850673cd4f08f751b5554757caa7525076f`; Issue #19 OPEN. If the head moved, **STOP** and request a new anchor — do not follow the branch.
2. Verify CI run `45055399240`: `head_sha`, `conclusion`, `run_attempt`, each step conclusion, test totals and smoke summary from the **decoded job log**, not the developer's table. If unreachable (no API/log access), mark `[CI-LOG] NOT VERIFIED` and rely on Part C.
3. Fully read the documents listed above and the F-01 PR #20 comments. Confirm the full CI chronology in the developer report against the Actions run list (F-02).

## 3. Part B — Independent source and test review

1. **Resolver correctness** (`resolveExamDate` in `studyExamService.ts`): independently reason through and, where useful, probe F01-01..F01-12, including edge cases the developer did not name: identical `createdAt` timestamps; cancellation ordering via `updatedAt` vs later creations; a pending proposal created **before** a later confirmed milestone; multiple pending proposals with one cancelled; legacy `verified=true` with invalid/missing `officialDateTime`; unverified milestones on a cancelled/archived assessment; cross-offering assessments with the same course.
2. **Single source of truth:** confirm Calendar, Exams card/inspector and Overview all derive from the same resolver output and cannot disagree; no second mutable store; no write-back to 007 fields or milestone records.
3. **Release blockers** from the ruling §4: none of F01-02/03/04 removes the event; no unverified projection as official; no resurrection after a later confirmation; no duplicate `assessment-deadline`; no provenance upgrade; no history overwrite; no contradictory status text.
4. **Tests:** read all 16 new tests; confirm assertions actually check the ruling's expectations (event count, id, date/time/zone, warning text/role, absence of `start/end` for date-only) and that no earlier assertion was relaxed (`git diff a042be2 2570685 -- '*.test.tsx'`).
5. Re-assess frozen rows **5–10, 25, 28** against the changed code.

## 4. Part C — Local WSL reproduction (closes the previous "not reproduced locally" gap)

Run in `~/pw-qa` at the anchor, recording exact command, exit code, timing and summary lines:

```bash
nvm use 24 && node -v && npm -v
git rev-parse HEAD                       # must be 2570685…
npm ci
npm run typecheck
npm run lint                             # expect 0 errors; list warnings
npm run build
npm test -- --run                        # expect 12 files / 202 tests if CI claim holds
git fetch origin main && git diff --check "$(git merge-base origin/main HEAD)"...HEAD
git status --short                       # must be empty
```

Then the Node 22 baseline question (pre-existing ZIP failures):

```bash
nvm use 22 && npm ci && npm test -- --run          # at 2570685
git worktree add ~/pw-qa-main 2f9d9578cb53738e0c180b7cf6b5330c238275c4
cd ~/pw-qa-main && npm ci && npm test -- --run       # same failures on main?
cd ~/pw-qa && git worktree remove ~/pw-qa-main && nvm use 24 && npm ci
```

Report whether the Node 22 failures are identical on `main` (pre-existing, not 009) or differ.

## 5. Part D — Windows host real-browser verification (rows 18, 25, 29, 30 + F-01 UI)

**Serve from WSL, test in Windows:**

```bash
cd ~/pw-qa && nvm use 24 && npm run build
npx vite preview --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://localhost:4173` in **Windows** Chrome (record exact version; Edge optional) in a **fresh Incognito/Guest profile** so no personal app data is touched. Viewports 1440×900, 1024×768 (window size) and 390×844 (DevTools device mode). Record Windows build and browser versions.

1. **Focus / keyboard (row 29):** per viewport, 5 cycles of real typing: create input → Enter → Inspector auto-opens → Tab / Shift+Tab around the trap → Escape → focus returns to the **same** create input. Also card → Enter → Escape → same card. Observe with a DevTools live expression `document.activeElement` (read-only; never call `focus()`). Note any visible focus loss to `body` (F-03).
2. **F-01 in the real UI:** at minimum F01-02 (legacy verified + unverified date-only), F01-05 (user-confirmed replacement), F01-08 (cancel pending) and F01-11 (newer confirmed wins, cancelling it resurrects nothing). For each check Calendar event count/text/warning, Exams card + Inspector (both dates, which is projected, accessible warning), Overview wording, the **save-time warning**, clicking the Calendar event lands in the correct Exams Inspector, and state after page reload.
   - **Fixture rule:** prefer creating legacy-verified state through existing 007 UI. If the UI cannot produce it, QA may load a v2 dataset into the fresh profile with a QA-authored DevTools snippet kept outside the repo; reproduce the snippet verbatim in the report and label the evidence `[HOST-FIXTURE]`. Do not modify app code to create fixtures.
3. **Past Paper file states (row 18):** create Past Papers whose Resources are another-device, permission-required and missing (and, if available, a provider-openable one). Check Inspector wording, Open button state/explanation (F-05), practice records retained, and any open-original denial/popup-blocked message. If a state cannot be produced on this host, mark it **NOT VERIFIED** with the reason — do not simulate.
4. **Overflow (row 29):** no horizontal overflow in list, Inspector, Past Papers, Overview and Calendar at all three sizes; 390 Inspector full-screen.
5. **Screen reader:** Narrator (built-in) or NVDA — announcement on Escape close, Inspector landmark name, tablist, form labels, the F-01 warning text. If the operator cannot run one, mark NOT VERIFIED.
6. Stop the preview server afterwards; `~/pw-qa` must be clean.

## 6. Evidence labels and deliverables

Labels: `[QA-RUN]` executed by the QA window · `[WSL-RUN]` QA-run in WSL with captured output · `[CI-LOG]` independently decoded exact-head CI log · `[SRC]` / `[TEST-SRC]` QA source/test reading · `[HOST-OPERATOR]` physical Windows action by the user, outcome observed/recorded by QA (screenshot or DevTools output preferred) · `[HOST-FIXTURE]` state produced by a QA fixture · `[DEV]` developer claim only.

Required output:

1. **Report (LaTeX):** `docs/handoffs/009/reports/MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex` on the existing `module-009-run-reports` branch — new file, normal commit, no force, no edits to earlier reports; author `yu ziyi`. If the branch cannot be written safely, publish the full report as a PR #20 comment and disclose why.
2. **Content:** exact anchor and environment (WSL/Ubuntu, Node/npm, Windows build, browser versions); preflight table; CI-log verification; **F01-01..F01-12 matrix**; **full 30-row frozen matrix** (PASS / PARTIAL / FAIL / NOT VERIFIED, with labels); status of findings F-01..F-09 (closed / still open / changed) and any new findings; F-02 factual assessment of the now-disclosed chronology (recommendation only — adjudication stays with Design Window); Node 22 conclusion; explicit list of remaining NOT VERIFIED items.
3. **PR #20 comment** with the verdict, counts and report link; **short Issue #19 comment** linking it.
4. **Final label:** ACCEPTED / ACCEPTED WITH FIXES / REJECTED / INSUFFICIENT EVIDENCE. ACCEPTED requires all 30 rows evidenced, including the Windows/permission parts of rows 18 and 29 — otherwise INSUFFICIENT EVIDENCE with precise remaining tasks.
5. **STOP** after publication and return to the Design Window.

## 7. Stop conditions

PR head ≠ anchor; dirty `~/pw-qa` before start; any need to edit source/tests/workflow to proceed; fixture requiring app-code change; access needed beyond the fresh browser profile, `~/pw-qa`, `~/qa-009-rev01/` and the read-only GitHub surfaces; any write to `codex/module-009` or `main`. On STOP, report evidence gathered so far.

## 8. Not authorized

Code fixes (including F-03/F-04/F-05/F-06/F-07), the "withdraw previous confirmation" capability, design changes, schema/migration changes, CI reruns or workflow changes, PR ready/merge, Issue closure, Module 010, B2B/B3, real Codex Queue, background services or schedulers.

**Current gate: F-01 REV01 IMPLEMENTED (DEV EVIDENCE) / INDEPENDENT QA AUTHORIZED AT `2570685`, PENDING / ROWS 18·29·30 WINDOWS EVIDENCE IN SCOPE / F-02 ADJUDICATION PENDING / PR #20 DRAFT / MERGE HOLD.**
