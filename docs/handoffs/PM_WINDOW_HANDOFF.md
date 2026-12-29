# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **前序 STOP 登记：** `main@f9fcbea`（`STOP-03`：`QA_TO_PM.md@1 STOP` 已消费）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 22:48 +01（用户已拍板 `DEC-15=A` 两段式拆解 G3；PM 已向 Design 派发 `I18N-01-QA-ADDENDUM-03` 起草 `QA_PLAN_ADDENDUM_03.md`，G3 与合并继续维持 HOLD）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未动）；Issue #21 OPEN | **G2 PASS / G3 HOLD（`DEC-15=A` 两段式拆解设计中）** | 等待 Design 发布 `QA_PLAN_ADDENDUM_03.md` → PM 派发阶段 3A 独立云端 Linux Node 24 QA → 后续阶段 3B 真机补验 → G4 / G5 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-QA-ADDENDUM-03`（PM → Design，`PM_TO_DESIGN.md` `seq=5 OPEN`）：**
  - 依 `DEC-15=A` 起草 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`，界定精确 `cd95f29` 的阶段 3A（独立云端 Codex Linux Node 24 只读 QA）与阶段 3B（真实 Windows Chrome Guest 补验）职责边界、诚实 `NOT VERIFIED` 规则与 G4 汇合门槛。
  - **G3 与合并状态：** 严格 `HOLD`，未启动 QA，不自动改系统。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`、`DEC-15=A`

## 4. Pending Decisions

- I18N-01 阶段 3B 实机窗口恢复时机（待用户方便手动恢复环境后再安排）。
- I18N-01 G4 验收与 G5 合并发布（维持 HOLD）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，G2 PASS 候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（parent `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `NONE`（Execution 与 QA 均空闲；Design 为只读文档起草）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2` / `EXECUTION_TO_PM.md@2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已闭环转交 G3 重点复核** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01` / `QA_TO_PM.md@1`（`150e23a`） | 独立 QA 启动本机 WSL Ubuntu 报 `HCS/ERROR_NO_SYSTEM_RESOURCES` | **方案已决（`DEC-15=A`）**：正由 Design 起草两段式 `QA_PLAN_ADDENDUM_03.md`，G3 暂维持 HOLD |

## 9. File Bus Watermarks

- **PM → Design：** `seq=5 OPEN`（`task_id=I18N-01-QA-ADDENDUM-03`），消费水位 `DESIGN_TO_PM.md@2`。
- **PM → Execution：** `seq=4 WAITING`（`task_id=I18N-01-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@3`。
- **PM → QA：** `seq=2 WAITING`（`task_id=I18N-01-QA-01`），消费水位 `QA_TO_PM.md@1`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ Design G2 初审（`94aa088`）→ 用户 `DEC-13=A`/`DEC-14=A` → Execution 返工 `cd95f29` + CI attempt 2 全绿（`f10a025`）→ Design G2 Rev02 复审（`d1d2fa5`）→ PM 裁定 `G2 = PASS` 并派发 `I18N-01-QA-01`（`10c29f9`）→ QA 报 WSL `STOP-03`（`150e23a`）→ PM 登记 HOLD（`f9fcbea`）→ 用户拍板 `DEC-15=A`（两段式拆解 3A/3B）→ PM 派发 Design `I18N-01-QA-ADDENDUM-03`。

## 12. Next Authorized Actions

1. 用户通知 Design 窗口拉取 `main` 并执行 `PM_TO_DESIGN.md` `seq=5`（`I18N-01-QA-ADDENDUM-03`）。
2. Design 回写 `DESIGN_TO_PM.md` `seq=3 DONE` 后，PM 立即发布阶段 3A 授权并经 `PM_TO_QA.md` `seq=3 OPEN` 派发独立云端 Codex Linux Node 24 QA 会话。
