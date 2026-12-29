# Personal Workspace — GitHub Shared Handoffs

This directory is the durable handoff channel shared by the **PM**, **Design**, **Execution**, and **QA** windows under [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md). GitHub stores formal designs, authorizations, implementation evidence, and independent QA results; it does not itself enforce window-level permissions.

## Current Roles（PWS-GOV-02，2026-12-29 起生效）

### PM Window（Product Manager / Project Manager）

- Sole daily communication and user decision entry point; records `DEC-n` on `docs/DECISION_BOARD.md` and maintains `docs/product/**`.
- Owns `PM_WINDOW_HANDOFF.md`, `INDEX.md`, `README.md`, `EXECUTION_AUTHORIZATION*.md`, `*QA_AUTHORIZATION*.md`, `*G4_RULING*.md`, and `STATUS.md`.
- Dispatches all formal tasks via `docs/bus/PM_TO_DESIGN.md`, `PM_TO_EXECUTION.md`, and `PM_TO_QA.md`; coordinates G1–G5 gates and STOP escalations.

### Design Window（Architecture / Technical Design）

- Owns system architecture, module contracts, data models/migrations, `OSS_REUSE_REVIEW.md`, `DESIGN_DRAFT.md`, `DESIGN_APPROVED.md`, `QA_PLAN*.md`, `*TECHNICAL_REVIEW*.md`, and `DESIGN_WINDOW_HANDOFF.md`.
- Provides technical recommendations, whitelist/constraint definitions, G2 architecture compliance reviews, and G4 technical risk opinions back to PM via `docs/bus/DESIGN_TO_PM.md`.

### Execution Window（Implementation）

- Executes only authorized PM tasks from `docs/bus/PM_TO_EXECUTION.md` within the approved branch and file allow-list.
- Publishes Developer Evidence (PR comment + `*-run-reports` branch) and reports exact SHA, diff scope, CI run, and limitations via `docs/bus/EXECUTION_TO_PM.md`.
- Performs ordinary G5 merge only upon explicit user-approved PM G5 dispatch.

### QA Window（Independent Review Only）

- Runs in a separate session and separate read-only workspace on the exact candidate SHA dispatched via `docs/bus/PM_TO_QA.md`.
- Verifies against Design's frozen `QA_PLAN*.md` and acceptance matrix without editing candidate code, and reports independent evidence and verdict via `docs/bus/QA_TO_PM.md`.

## Handoff & Git Rules

1. Each module uses a directory such as `007/`, `008/`, `009/`, or `I18N-01/`.
2. Frozen documents (`DESIGN_APPROVED.md`, historical `EXECUTION_AUTHORIZATION.md`, `QA_PLAN.md`, completed `STATUS.md`) are never retroactively rewritten; approved changes use versioned addenda (`*_ADDENDUM_01.md`) or new revisions.
3. All formal reports append new files on `*-run-reports` branches without overwriting prior evidence.
4. Never force-push, `reset --hard`, or rebase shared history; commit author is `yu ziyi`; branch names never use a `claude` prefix.
5. While a feature PR is open, do not edit a module `STATUS.md` on `main` if it would conflict with the candidate branch; track live state in `docs/DECISION_BOARD.md` and `PM_WINDOW_HANDOFF.md`, and reconcile `STATUS.md` / `INDEX.md` safely.

## Historical Notes（保留）

- **2026-11：** 初始三窗口流程（Design / Development / QA）与模块 007–008 交接规范（旧文件命名如 `EXECUTION_INSTRUCTION.md`、`QA_HANDOFF.md` 保留历史兼容）。
- **2026-12-06（PWS-GOV-01）：** 引入四窗口文件总线（Design → Management → Execution / QA → Design）；2026-12-24 §9 临时将 Management 并入 Design。
- **2026-12-29（PWS-GOV-02）：** 正式启用 PM 中心六通道星型总线（见 [`docs/bus/README.md`](../bus/README.md)），项目交接入口为 [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md)，技术交接入口为 [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)。旧文件中角色与传输表述按 `PWS-GOV-02 §13` 兼容解释。
