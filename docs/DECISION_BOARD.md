<!-- BOARD from=PM to=ALL seq=12 re=EXECUTION_TO_PM.md@3 status=OPEN updated=2026-12-29T18:36:30+01:00 task_id=I18N-01-G2-REV-02 -->
# Decision Board — R12（关闭 STOP-02，派发 Design G2 复审 `I18N-01-G2-REV-02`）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **Execution 交付提交：** `main@f10a025b6e00f6b1ebca56f5dbc0cdab05cefb9d`（`EXECUTION_TO_PM.md@3 DONE`，已由 `PM_TO_EXECUTION.md@4 WAITING` `ed7d4e8` 确认消费）
> **现行授权附录：** [`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)（`DEC-13=A`、`DEC-14=A`）

## 1. Execution R3 独立核验结果（STOP-02 闭环）

- **冻结候选 SHA：** PR #22（OPEN / DRAFT，`i18n-01`）实时 HEAD 仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，R3 零源码改动）。
- **Exact-head CI `52572429917`：**
  - attempt 1（job `162667741261`）：`failure`（257/258，`StudyLearning.test.tsx:200` 焦点断言失败）；
  - attempt 2（job `162678532026`）：`success`（14 步全绿，258/258），未触发 attempt 3。
- **本地定向复测与证据：** Codex Cloud Linux Node v24.22.3 `StudyLearning.test.tsx` 5/5（每次 24/24）；最新 Vite gzip 入口+预加载合计 `183.43 kB`（主包 `121.87`、`persistence` `55.68`）；报告追加于 `i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`（历史报告未覆盖），PR #22 评论 `8194110979` 已双披露 attempt 1 FAIL 与 attempt 2 SUCCESS。
- **PM 动作：** 确认消费 `EXECUTION_TO_PM.md@3`（`PM_TO_EXECUTION.md@4 WAITING`），关闭 `STOP-02`，现派发 Design 进行定向 G2 复审与 QA 附录重锚（`I18N-01-G2-REV-02`）。

## 2. 当前活动任务与门禁状态

- **活动任务：** `I18N-01-G2-REV-02`（Design 定向 G2 复审 + `QA_PLAN_ADDENDUM_02.md`），经 `docs/bus/PM_TO_DESIGN.md` `seq=3 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / REWORK RETURNED / G2 RE-REVIEW`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - Start：`cec428511eec1060f838feece68f8c32cc83e74d`；新候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **I18N-01 独立 QA：** `NOT RELEASED`（须待 Design 复审完成及 PM 裁定 `G2 PASS` 后释放）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`（所有执行/QA 窗口均空闲）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| **PM → Design** | `docs/bus/PM_TO_DESIGN.md` | **3** | `DESIGN_TO_PM.md@1` | **`OPEN`** | **`I18N-01-G2-REV-02`** |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 1 | `PM_TO_DESIGN.md@1` | `DONE` | `I18N-01-G2-REV-01` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- 待 Design 给出专业技术意见：`StudyLearning.test.tsx:200` 在 `52572429917` attempt 1 失败但 attempt 2 及本地 5/5 全通过，是否作为 QA 重点关注项放行至 G3。
- 禁止事项：不改候选代码、不释放 QA、不合并 PR #22、不关 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

等待 Design 完成 `I18N-01-G2-REV-02` 并经 `docs/bus/DESIGN_TO_PM.md`（`seq=2 DONE`）回报 → PM 裁定 G2（若 PASS 且无新阻断，立即通过 `PM_TO_QA.md` 释放独立 QA）。
