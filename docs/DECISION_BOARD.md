<!-- BOARD from=PM to=ALL seq=18 re=DESIGN_TO_PM.md@4 status=OPEN updated=2026-12-29T23:59:30+01:00 task_id=I18N-01-3A-REWORK-01 -->
# Decision Board — R18（采纳 Design 方案 A 发布附录 03，派独立云端 Execution 返修）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **Design 返修设计提交：** `main@c0f0b45`（`DESIGN_TO_PM.md@4 DONE`，已由 `PM_TO_DESIGN.md@8 WAITING` `a6ccc88` 确认消费）
> **本轮执行授权：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)（`main@a6ccc88`）

## 1. PM 审校与委托执行记录

- **用户委托（2026-12-29 23:55:57）：** 若 Design 推荐方案不改变冻结条款且无需另发用户决策，由 PM 直接采纳推荐方案并立即发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md` 与独立 Codex Cloud Execution 派单，保持 3B / 最终 G3 / G4 / G5 HOLD。
- **PM 审校通过：** Design 推荐方案 **§1 A**（保留侧栏原切换器与 `InspectorShell` Tab 循环，在详情面板与 007 导入向导内复用同一双语切换视图）、**§1 深链关闭安全落点**（仅限路径直达且无归还触发器时的安全站内回退）及 **§2–§6 精确白名单**（含 `LearningProgressView.tsx` 轨迹前置条件）均不改变任何冻结条款，无须另行发起用户决策。
- **PM 动作：** 确认消费 `DESIGN_TO_PM.md@4`，发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md`，并经 `PM_TO_EXECUTION.md`（`seq=5 OPEN`, `task_id=I18N-01-3A-REWORK-01`）派发独立 Codex Cloud Linux Node 24 Execution 实施 5 项 P2 返修。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-3A-REWORK-01`（独立 Codex Cloud Linux Node 24 Execution 返修），经 `docs/bus/PM_TO_EXECUTION.md` `seq=5 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / STAGE 3A REMEDIATION IN PROGRESS`（**3B、最终 G3、G4、G5 严格 HOLD**；旧 `cd95f29` 的 G2 PASS 与阶段 3A 10/3/5/2 报告保留作历史）
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 本轮返修起点：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（原起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-3A-REWORK-01`（独立云端 Execution；Design 与 QA 均空闲）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 8 | `DESIGN_TO_PM.md@4` | `WAITING` | `I18N-01-3A-FIX-DESIGN` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 4 | `PM_TO_DESIGN.md@7` | `DONE` | `I18N-01-3A-FIX-DESIGN` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **5** | `EXECUTION_TO_PM.md@3` | **`OPEN`** | **`I18N-01-3A-REWORK-01`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 4 | `QA_TO_PM.md@2` | `WAITING` | `I18N-01-QA-3A-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 2 | `PM_TO_QA.md@3` | `DONE` | `I18N-01-QA-3A-01` |

## 4. 风险与边界

- 新 SHA 产生后须重新走完整 G2 复审，另派 Design 发布 `QA_PLAN_ADDENDUM_04.md` 重锚，并在同一新 SHA 完整重跑阶段 3A 与阶段 3B（旧 `cd95f29` 证据与 `dist/` 清单不移用）。
- 禁止事项：不改冻结门槛、不改原 12 测试/workflow/依赖/持久化、不擅自复跑失败 CI、不自动关 WSL 或改系统、不释放 QA、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

用户在独立 Codex Cloud Linux Node 24 Execution 会话启动 `PM_TO_EXECUTION.md` `seq=5`（`I18N-01-3A-REWORK-01`）→ 回报 `EXECUTION_TO_PM.md` `seq=4 DONE` 与新 SHA exact-head CI → PM 组织 Design G2 复审与 `QA_PLAN_ADDENDUM_04.md` 重锚。
