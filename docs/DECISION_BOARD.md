<!-- BOARD from=PM to=ALL seq=11 re=EXECUTION_TO_PM.md@2 status=OPEN updated=2026-12-29T18:20:00+01:00 task_id=I18N-01-REWORK-01R3 -->
# Decision Board — R11（登记 CI STOP-02 并派发 `cd95f29` 单次受控复跑 `I18N-01-REWORK-01R3`）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **前序 STOP 原始回报：** `main@24d4e5b2f038db03c75eb9a5746a0b865f0869db`（`EXECUTION_TO_PM.md@2 STOP`，`task_id=I18N-01-REWORK-01R2`）
> **现行授权附录：** [`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)（`DEC-13=A`、`DEC-14=A`）

## 1. STOP-02 核验与 PM 协调决定

- **STOP-02（CI 单例失败阻塞，已核验登记）：** Execution 在 Codex Cloud Linux（Node v24.22.3）完成 3 项定向修复并推送 `i18n-01` 新 HEAD `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，作者 `yu ziyi`）。PM 已独立核对 diff：仅改动 5 个白名单内文件（`ContinueResearch.tsx`、`Inspector.tsx`、`i18n.test.tsx`、`en.ts`、`zh-CN.ts`），本地 258/258 全通；但 `I18N-01 CI` run `52572429917` attempt 1 在未改动文件 `src/features/study/StudyLearning.test.tsx:200`（`toHaveFocus()` 收到 `Close learning unit inspector` 按钮而非 `New learning unit` 输入框）失败（257/258）。Execution 未盲目重试，严格按规 STOP。
- **最小合规协调方案（`I18N-01-REWORK-01R3`）：** 零代码改动，冻结候选 HEAD 为 `cd95f29`，授权 Execution 执行**唯一一次**受控 CI 复跑（`52572429917` attempt 2）+ 本地 5 次连续运行 `StudyLearning.test.tsx`。
  - 若 attempt 2 全绿（258/258）且本地 5/5 通过：**强制如实同时披露 attempt 1 FAIL 与 attempt 2 SUCCESS**，发布新证据报告与 PR 评论并交由 PM + Design 在 G2 复审中评估该焦点抖动与 5 文件改动；
  - 若 attempt 2 或本地 5 次复测再次失败：**严禁 attempt 3**，立即 STOP 升级交 Design 做根因分析。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-REWORK-01R3`（`cd95f29` 单次受控 CI 复跑与证据补齐），经 `docs/bus/PM_TO_EXECUTION.md` `seq=3 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 REWORK IN DIAGNOSTIC`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）
  - Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - Start：`cec428511eec1060f838feece68f8c32cc83e74d`；原候选：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`；现候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **I18N-01 独立 QA：** `NOT RELEASED`（须待 `cd95f29` 通过 Design G2 复审与 QA 附录重锚后释放）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-REWORK-01R3`（Execution，受控复跑）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 2 | `DESIGN_TO_PM.md@1` | `WAITING` | `I18N-01-G2-REV-01` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 1 | `PM_TO_DESIGN.md@1` | `DONE` | `I18N-01-G2-REV-01` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **3** | **`EXECUTION_TO_PM.md@2`** | **`OPEN`** | **`I18N-01-REWORK-01R3`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 2 | `PM_TO_EXECUTION.md@2` | `STOP` | `I18N-01-REWORK-01R2` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- `StudyLearning.test.tsx:200` 在 CI 高并发下出现 Escape 关详情后焦点仍停留在 Close 按钮的失败；即使 attempt 2 通过，也不得静默忽略，须由 Design 在 G2 复审评估是否属既有竞态/抖动并决定是否需后续处理。
- 禁止事项：不改代码、不试 attempt 3、不隐瞒 attempt 1 失败、不释放 QA、不合并 PR #22、不关 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

Execution 完成 `I18N-01-REWORK-01R3` 后回报 `EXECUTION_TO_PM.md` `seq=3`（`DONE` 或 `STOP`）→ PM 核验后派 Design 复审 `cd95f29`（含 `attempt 1` 失败技术意见与 QA 附录更新）或做根因诊断。
