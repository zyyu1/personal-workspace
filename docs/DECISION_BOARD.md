<!-- BOARD from=PM to=ALL seq=16 re=DESIGN_TO_PM.md@3 status=OPEN updated=2026-12-29T22:55:00+01:00 task_id=I18N-01-QA-3A-01 -->
# Decision Board — R16（发布阶段 3A 明确授权，派发独立云端 Codex Linux QA `I18N-01-QA-3A-01`）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **Design 附录 03 提交：** `main@1b2f8a2`（`DESIGN_TO_PM.md@3 DONE`，已由 `PM_TO_DESIGN.md@6 WAITING` `4dd9f1f` 确认消费）
> **阶段 3A 正式授权：** [`I18N-01_INDEPENDENT_QA_STAGE3A_AUTHORIZATION.md`](./handoffs/I18N-01/I18N-01_INDEPENDENT_QA_STAGE3A_AUTHORIZATION.md)（`main@4dd9f1f`）

## 1. 阶段 3A 派单与门禁边界

- **决定依据：** `DEC-15=A`（两段式拆解，零降标）与 Design 规范 [`QA_PLAN_ADDENDUM_03.md`](./handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md)。
- **本次授权：** 仅派发 **阶段 3A（`I18N-01-QA-3A-01`）** 至**独立云端 Codex Linux（Node 24）只读 QA 会话**（独立于 Execution 会话与工作区），核验精确候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 的矩阵第 1–17 行与第 20 行、5 轮 `StudyLearning.test.tsx` 稳定性、精确 gzip 与 `dist/` 逐文件 SHA-256 清单。
- **强制诚实与 HOLD 边界：** 第 18、19 行在阶段 3A 必须标 `NOT VERIFIED` 留待阶段 3B 真机补验；**阶段 3B、最终 G3 结论、G4 验收与 G5 合并继续严格 HOLD**；不自动执行 `wsl --shutdown` 或改系统。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-QA-3A-01`（独立云端 Codex Linux Node 24 只读 QA，阶段 3A），经 `docs/bus/PM_TO_QA.md` `seq=3 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 PASS / G3 STAGE 3A IN PROGRESS (3B & MERGE HOLD)`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 精确候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未变更）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-QA-3A-01`（独立云端 QA；Design 与 Execution 均空闲）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 6 | `DESIGN_TO_PM.md@3` | `WAITING` | `I18N-01-QA-ADDENDUM-03` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 3 | `PM_TO_DESIGN.md@5` | `DONE` | `I18N-01-QA-ADDENDUM-03` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| **PM → QA** | `docs/bus/PM_TO_QA.md` | **3** | `QA_TO_PM.md@1` | **`OPEN`** | **`I18N-01-QA-3A-01`** |
| QA → PM | `docs/bus/QA_TO_PM.md` | 1 | `PM_TO_QA.md@1` | `STOP` | `I18N-01-QA-01` |

## 4. 风险与边界

- 仅有 3A 报告不得进入 G4 最终验收或 G5 合并；若 3A 发现需改码缺陷并产生新 SHA，须重锚 3A 与 3B。
- 禁止事项：不改候选代码、不复跑远端 CI、不复用 Execution 会话/产物、不自动改宿主系统、不宣称最终 G3 PASS、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

用户在新开/独立的 Codex Cloud QA 会话启动 `PM_TO_QA.md` `seq=3`（`I18N-01-QA-3A-01`）→ QA 回传 `QA_TO_PM.md` `seq=2 DONE` 与 `I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex` → PM 核验后在用户准备好 Windows 宿主环境时另行派发阶段 3B。
