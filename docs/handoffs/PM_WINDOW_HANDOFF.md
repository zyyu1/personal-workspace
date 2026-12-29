# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **前序 STOP 提交：** `main@4ec760cf7b785830bf48a906aa5f4636b48826af`（`EXECUTION_TO_PM.md@1 STOP`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 18:04 +01（已登记 `I18N-01-REWORK-01` WSL 资源 STOP；已重派 `I18N-01-REWORK-01R2`，推荐以独立云端容器 Node 24 执行）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 QA 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）返工起点 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`（未动）；Issue #21 OPEN | **G2 = REWORK REQUIRED**（`I18N-01-REWORK-01R2` 已重派至 Execution；QA 未释放） | 以独立云端容器 Node 24（推荐）或恢复后的 WSL 承接 `PM_TO_EXECUTION.md` `seq=2` → 回传 `EXECUTION_TO_PM.md` `seq=2` → Design 复核与 QA 附录更新 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-REWORK-01R2`（PM → Execution，`PM_TO_EXECUTION.md` `seq=2 OPEN`）：**
  - 主授权：[`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)
  - 技术依据：[`docs/handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md`](./I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md)（Design `94aa088`）
  - 3 项定向修复（不变）：① 空项目 4 个资源按钮；② 详情面板切语言残留中文；③ 扫描器补齐深链/弹窗/错误态并更正报告计数。
  - 环境方案：首选独立云端容器（Node 24），备选恢复后的 WSL `~/pw-exec`（Node 24）。
  - **独立 QA：** `NOT RELEASED`。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`

## 4. Pending Decisions

- 若无可用云端容器且 WSL 无法短期恢复，需决定是否另行授权 Windows 原生 Node 24 执行附录（Addendum 03）。
- I18N-01 G5 合并与发布（待后续 G2 PASS → G3 独立 QA → G4 验收后由用户批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，当前返工起点 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `I18N-01-REWORK-01R2`（Execution，待承接）。建议优先使用独立云端容器执行，为后续 Windows 真机独立 QA 预留本机内存。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu 启动报 `HCS/ERROR_NO_SYSTEM_RESOURCES`，且原 Windows Execution 会话无可用独立云容器；候选代码零改动 | **已协调重派**：发布 `I18N-01-REWORK-01R2`（`PM_TO_EXECUTION.md@2`），推荐改由独立云端容器（Node 24）执行，或释放本机资源恢复 WSL 后执行 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=2 WAITING`（`task_id=I18N-01-G2-REV-01`），消费水位 `DESIGN_TO_PM.md@1`。
- **PM → Execution：** `seq=2 OPEN`（`task_id=I18N-01-REWORK-01R2`），消费水位 `EXECUTION_TO_PM.md@1`。
- **PM → QA：** `seq=0 WAITING`，消费水位 `QA_TO_PM.md@0`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ 产品文档与 DEC-9 附录（`35b9ff5`）→ 派发 Design G2（`91e319c`）→ Design 返回技术评审（`94aa088`）→ 用户拍板 `DEC-13=A`/`DEC-14=A` → 派发 `I18N-01-REWORK-01`（`aae2014`）→ Execution 因 WSL 资源不足回报 `STOP`（`4ec760c`）→ PM 登记 `STOP-01` 并重派 `I18N-01-REWORK-01R2`。

## 12. Next Authorized Actions

1. 用户在具备 Node 24 的独立云端 Execution 会话（推荐）或恢复后的 WSL Execution 会话中启动 `PM_TO_EXECUTION.md` `seq=2`（`I18N-01-REWORK-01R2`）。
2. Execution 回传 `EXECUTION_TO_PM.md` `seq=2 DONE` 后，PM 核验新 HEAD 与 CI，派 Design 复核并更新 QA 附录锚点。
