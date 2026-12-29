# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **G2 PASS 与 G3 授权基线：** `main@ace46a122197f7dffaff8b34c4169e5d137f9075`（含 `I18N-01_INDEPENDENT_QA_AUTHORIZATION.md` 与 `PM_TO_DESIGN.md@4 WAITING`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 19:06 +01（Design G2 Rev02 复审已完成；PM 正式裁定 `cd95f29` **`G2 = PASS`**，并已通过 `PM_TO_QA.md` `seq=1 OPEN` 正式释放独立 QA `I18N-01-QA-01`）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 QA 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；Issue #21 OPEN | **G2 PASS / G3 独立 QA 已派发**（`I18N-01-QA-01`） | 等待 QA 回传 `QA_TO_PM.md` `seq=1` 与 `I18N-01_INDEPENDENT_QA_cd95f29.tex` → 组织 G4 验收（含 Design 技术意见）→ 呈用户 G5 决定 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-QA-01`（PM → QA，`PM_TO_QA.md` `seq=1 OPEN`）：**
  - 唯一候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（PR #22 DRAFT，Issue #21）
  - 正式授权：[`docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`](./I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)
  - 验证计划：[`QA_PLAN.md`](./I18N-01/QA_PLAN.md) + [`QA_PLAN_ADDENDUM_01.md`](./I18N-01/QA_PLAN_ADDENDUM_01.md) + [`QA_PLAN_ADDENDUM_02.md`](./I18N-01/QA_PLAN_ADDENDUM_02.md)
  - 重点复核：CI `52572429917` attempt 1/2 原始日志、独立 `StudyLearning.test.tsx` 稳定性、Windows Chrome Guest 双语 Progress 建单元 Escape 焦点时序、3 项返工修复、1608 键、28 路由、183.43 kB gzip、第 1–20 行全矩阵及 `A11Y-SR-1`。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`（最新实测 `+49.77 kB / 183.43 kB gzip` 已按实更新登记）

## 4. Pending Decisions

- I18N-01 G4 验收与 G5 合并发布（待独立 QA 回报及 Design G4 技术风险意见后呈报用户批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，G2 PASS 候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（parent `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）；证据 `i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `I18N-01-QA-01`（QA 独立会话，涉及 WSL Node 24 与 Windows Chrome Guest；Execution 与 Design 均保持空闲）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2` / `EXECUTION_TO_PM.md@2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已闭环转交 G3 重点复核**：attempt 2 258/258、Design 复审通过并纳入 `QA_PLAN_ADDENDUM_02.md §2` |

## 9. File Bus Watermarks

- **PM → Design：** `seq=4 WAITING`（`task_id=I18N-01-G2-REV-02`），消费水位 `DESIGN_TO_PM.md@2`。
- **PM → Execution：** `seq=4 WAITING`（`task_id=I18N-01-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@3`。
- **PM → QA：** `seq=1 OPEN`（`task_id=I18N-01-QA-01`），消费水位 `QA_TO_PM.md@0`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ Design G2 初审（`94aa088`）→ 用户 `DEC-13=A`/`DEC-14=A` → Execution 返工 `cd95f29` + CI 受控复跑 attempt 2 全绿 258/258（`f10a025`）→ Design G2 Rev02 复审通过并发布 `QA_PLAN_ADDENDUM_02.md`（`d1d2fa5`）→ PM 正式裁定 `G2 = PASS`、发布 `I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`（`ace46a1`）并派发 `I18N-01-QA-01`。

## 12. Next Authorized Actions

1. 用户在独立 QA 会话启动 `PM_TO_QA.md` `seq=1`（`I18N-01-QA-01`），执行精确 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 的独立 Review Only QA。
2. QA 回写 `QA_TO_PM.md` `seq=1` 后，PM 核验原始报告并组织 G4 验收（含 Design 技术风险意见）。
