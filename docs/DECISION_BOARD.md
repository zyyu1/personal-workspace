<!-- BOARD from=PM to=ALL seq=19 re=DECISION_BOARD.md@18 status=OPEN updated=2026-12-30T00:27:00+01:00 task_id=I18N-01-3A-REWORK-01R2 -->
# Decision Board — R19（登记 Codex 额度中止 STOP-04，裁定等效隔离 Antigravity Linux Node 24 执行容器并重派 `seq=6`）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **等效容器附录：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)（补充 [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)，全部门禁与白名单逐字不变）

## 1. STOP-04 登记与等效执行容器裁定

- **STOP-04（平台额度中止，零副作用）：** `I18N-01-3A-REWORK-01`（`PM_TO_EXECUTION.md@5`，`74473ef`）派发至独立 Codex Cloud 会话（`thread 6b343bf6-8c78-83eb-adb6-b0d546705066`）后因平台使用额度耗尽系统级终止（提示 Dec 30 02:31 AM 恢复），无可见输出。PM 已独立复核：PR #22 仍为 OPEN / DRAFT 且停在 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，`EXECUTION_TO_PM.md` 仍为 `seq=3`，无新提交与新 CI。**严禁误判为技术失败或 G2/G3 PASS。**
- **PM 裁定（依据 `PWS-GOV-02 §6`“窗口所属会话或模型变化不改变文件所有权”）：** 发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03A.md` 与新派单 `I18N-01-3A-REWORK-01R2`（`PM_TO_EXECUTION.md` `seq=6 OPEN`，取代失效的 `seq=5`），授权用户新开**全新独立对话的隔离 Antigravity Linux（Node 24）容器**作为同等 Execution 容器（亦兼容额度恢复后的 Codex Cloud），**严禁在本 PM 会话内直接写代码**，且 Node 24.x、仓库外无头 Chromium、精确白名单、exact-head CI、证据报告及 **3B / 最终 G3 / G4 / G5 HOLD** 全部逐字不变。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-3A-REWORK-01R2`（独立隔离 Linux Node 24 Execution 容器：全新独立 Antigravity 会话或额度恢复后的 Codex Cloud），经 `docs/bus/PM_TO_EXECUTION.md` `seq=6 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / STAGE 3A REMEDIATION IN PROGRESS`（**3B、最终 G3、G4、G5 严格 HOLD**）
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 本轮返修起点：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未变更）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-3A-REWORK-01R2`（Execution，Design 与 QA 均空闲）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 8 | `DESIGN_TO_PM.md@4` | `WAITING` | `I18N-01-3A-FIX-DESIGN` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 4 | `PM_TO_DESIGN.md@7` | `DONE` | `I18N-01-3A-FIX-DESIGN` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **6** | `EXECUTION_TO_PM.md@3` | **`OPEN`** | **`I18N-01-3A-REWORK-01R2`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 4 | `QA_TO_PM.md@2` | `WAITING` | `I18N-01-QA-3A-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 2 | `PM_TO_QA.md@3` | `DONE` | `I18N-01-QA-3A-01` |

## 4. 风险与边界

- 若新开 Antigravity Execution 容器无法在不改动仓库锁文件的前提下备妥 Node 24.x 或仓库外无头 Chromium，必须立即 `STOP` 回流 PM，不得降级为 Node 22 或跳过浏览器核验。
- 禁止事项：不改冻结门槛、不由 PM 代写代码、不擅自复跑失败 CI、不自动关 WSL 或改系统、不释放 QA、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

用户新开独立 Antigravity Linux Execution 会话（或待 02:31 后用 Codex Cloud）执行 `PM_TO_EXECUTION.md` `seq=6`（`I18N-01-3A-REWORK-01R2`）→ 回报 `EXECUTION_TO_PM.md` `seq=4 DONE` 与新 SHA exact-head CI → PM 派 Design G2 复审与 `QA_PLAN_ADDENDUM_04.md` 重锚。
