# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **本轮执行授权：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-30 01:06 +01（R2 原隔离 Antigravity 执行会话 Gemini 额度中断 `STOP-05`；Board R20 批准同一会话切换可用 Claude 模型原地续作，`PM_TO_EXECUTION` `seq=6` 不变；远端候选 `cd95f29` 零变动；3B / 最终 G3 / G4 / G5 严格 HOLD）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 新 SHA 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）返修起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未动）；Issue #21 OPEN | **STAGE 3A REMEDIATION — RE-DISPATCHED (`I18N-01-3A-REWORK-01R2`)**（3B / 最终 G3 / G4 / G5 **HOLD**） | 全新独立 Antigravity Linux Node 24 会话（或 02:31 后 Codex Cloud）修复 5 P2 → 新 SHA G2 复审与 `QA_PLAN_ADDENDUM_04.md` 重锚 → 重跑 3A & 3B |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-3A-REWORK-01R2`（PM → Execution，`PM_TO_EXECUTION.md` `seq=6 OPEN`）：**
  - 取代因平台额度中止（零副作用）的 `seq=5` `I18N-01-3A-REWORK-01`。
  - 授权全新独立 Antigravity Linux Node 24 对话/VM（或额度恢复后的 Codex Cloud）按 `Addendum 03` + `Addendum 03A` + `I18N-01_STAGE3A_REMEDIATION_DESIGN.md` 执行 5 项 P2 返修，全部门禁、白名单、Node 24、无头浏览器、exact-head CI 与证据规则不变。
  - **阶段 3B、最终 G3、G4 与合并：** 严格 `HOLD`。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A` ~ `DEC-15=A` + 23:55:57 委托 + 00:25 等效执行容器裁定请求

## 4. Pending Decisions

- I18N-01 新 SHA 返修完成后，经 G2 复审 → 重跑阶段 3A & 3B → G4 验收 → 呈用户 G5 合并决定。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`，本轮返修起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `I18N-01-3A-REWORK-01R2`（独立隔离 Linux Node 24 Execution 容器；Design 与 QA 均空闲）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01`（`4ec760c`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已纳入 `I18N-01-3A-REWORK-01R2` 诊断与修复** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01`（`150e23a`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | 阶段 3A 已检出 5 P2，正返修；新 SHA 后重跑 3A & 3B |
| **STOP-04** | 2026-12-29 | `I18N-01-3A-REWORK-01`（`74473ef` / Codex `thread 6b343bf6`） | Codex Cloud 平台使用额度耗尽系统级终止（至 Dec 30 02:31 AM），无输出、无提交、PR #22 未动 | **已协调重派（非技术失败、非 PASS）**：发布 `Addendum 03A` 与 `I18N-01-3A-REWORK-01R2`（`seq=6`），授权全新独立隔离 Antigravity Linux Node 24 容器或恢复后 Codex Cloud |
| **STOP-05** | 2026-12-30 | `I18N-01-3A-REWORK-01R2`（原隔离 Antigravity Execution 会话，UI 3/7） | Gemini 模型额度耗尽中断；本地未提交改动（UI 自述 12 files +963/-95），远端仍 `cd95f29`，`EXECUTION_TO_PM` 仍 `seq=3` | **Board R20 裁定**：同一会话/VM/工作区切换可用 Claude 模型原地续作，`seq=6` 不变；先全量核对 diff ⊆ 白名单（禁 `LearningProgressView.tsx`）、进程与仓库外原始日志，现场丢失或边界不符即 `STOP` |

## 9. File Bus Watermarks

- **PM → Design：** `seq=8 WAITING`（`task_id=I18N-01-3A-FIX-DESIGN`），消费水位 `DESIGN_TO_PM.md@4`。
- **PM → Execution：** `seq=6 OPEN`（`task_id=I18N-01-3A-REWORK-01R2`），消费水位 `EXECUTION_TO_PM.md@3`。
- **PM → QA：** `seq=4 WAITING`（`task_id=I18N-01-QA-3A-01`），消费水位 `QA_TO_PM.md@2`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29 ~ 12-30：`PWS-GOV-02` 切流（`a2c2392`）→ 阶段 3A 云端 QA 检出 5 P2（`3889bc46`）→ Design 方案 A（`c0f0b45`）→ PM 派 `I18N-01-3A-REWORK-01`（`74473ef`）→ Codex 额度中止 `STOP-04`（零副作用）→ PM 发布 `Addendum 03A` 并重派 `I18N-01-3A-REWORK-01R2`（`seq=6`）授权全新独立隔离 Antigravity Linux Node 24 容器。

## 12. Next Authorized Actions

1. 用户新开一个独立的 Antigravity Linux Execution 会话（或在 02:31 后用 Codex Cloud）执行 `PM_TO_EXECUTION.md` `seq=6`（`I18N-01-3A-REWORK-01R2`）。
2. Execution 回报 `EXECUTION_TO_PM.md` `seq=4 DONE` 与新 SHA exact-head CI 后，PM 派 Design G2 复审并发布 `QA_PLAN_ADDENDUM_04.md`，随后重跑阶段 3A & 3B。
