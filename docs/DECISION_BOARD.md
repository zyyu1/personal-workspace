<!-- BOARD from=PM to=ALL seq=15 re=DECISION_BOARD.md@14 status=OPEN updated=2026-12-29T22:48:00+01:00 task_id=I18N-01-QA-ADDENDUM-03 -->
# Decision Board — R15（记录 DEC-15=A 两段式 G3 拆解，派 Design 起草 QA 附录 03）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **前序 STOP 登记：** `main@f9fcbea`（`STOP-03`：本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES`，`PM_TO_QA.md@2 WAITING`）

## 1. 本轮用户决定（2026-12-29，PM 窗口）

- **DEC-15=A（两段式拆解，零降标）：**
  - 先经 Design 发布 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`，授权**阶段 3A**在独立云端 Codex Linux Node 24 QA 会话完成全部构建、测试、`StudyLearning.test.tsx` 稳定性、gzip、1608 键、28 路由、40+ 中文文案与冻结矩阵第 1–17、20 行验证；
  - 第 18 行（真实 Windows Chrome Guest）与第 19 行（真实读屏）在阶段 3A 必须如实标 `NOT VERIFIED`，留待**阶段 3B**（待用户方便手动恢复环境后再派发）在同一 exact SHA 上补验完毕，方可进入 G4 / G5。
  - **严格约束：** 保持 G3 与合并 HOLD，不自动执行 `wsl --shutdown` 或更改用户系统。

## 2. 当前活动任务与门禁状态

- **活动任务：** `I18N-01-QA-ADDENDUM-03`（Design 起草 `QA_PLAN_ADDENDUM_03.md`），经 `docs/bus/PM_TO_DESIGN.md` `seq=5 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 PASS / G3 HOLD (SPLIT 3A/3B PLANNING)`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 精确候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未变更）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`（Execution 与 QA 均空闲；Design 仅做规范文档设计）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| **PM → Design** | `docs/bus/PM_TO_DESIGN.md` | **5** | `DESIGN_TO_PM.md@2` | **`OPEN`** | **`I18N-01-QA-ADDENDUM-03`** |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 2 | `PM_TO_DESIGN.md@3` | `DONE` | `I18N-01-G2-REV-02` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 2 | `QA_TO_PM.md@1` | `WAITING` | `I18N-01-QA-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 1 | `PM_TO_QA.md@1` | `STOP` | `I18N-01-QA-01` |

## 4. 风险与边界

- 阶段 3A 与阶段 3B 必须使用独立于 Execution 的 QA 会话，且严禁将阶段 3A 的云端结果当作第 18 行真机通过或提前放行 G4/G5。
- 禁止事项：不改候选代码、不自动 `wsl --shutdown` 或改系统、不提前释放 G3、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

等待 Design 发布 `QA_PLAN_ADDENDUM_03.md` 并回报 `DESIGN_TO_PM.md` `seq=3 DONE` → PM 发布阶段 3A 授权并经 `PM_TO_QA.md` `seq=3 OPEN` 派发独立云端 Codex Linux Node 24 QA 会话。
