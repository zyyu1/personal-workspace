# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **最新 STOP 提交：** `main@150e23a839532dc4bbdcf190d2e68c766af6e861`（`QA_TO_PM.md@1 STOP`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 22:35 +01（`I18N-01-QA-01` 因 Windows WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` 触发 `STOP-03`，G3 与合并维持 HOLD；全项目窗口空闲，等待用户确认 `DEC-15` 合规环境方案）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 QA 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未动）；Issue #21 OPEN | **G2 PASS / G3 STOP (HOLD)**（`STOP-03`：WSL 资源不足；仅完成只读预检与 CI 核对，未判 PASS） | 等待用户拍板 `DEC-15`（A：云端 3A + Windows 3B 拆解 / B：手动恢复 WSL / C：Windows 原生 Node 24） |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **当前活动任务：** `NONE`（全窗口空闲；`I18N-01-QA-01` 已按 `STOP-03` 登记暂停）。
- **已由独立 QA 核验的只读预检事实（不构成 G3 PASS）：** PR #22 `cd95f29` 精确匹配、61/5 文件范围、`module-009-ci.yml` 原 blob 不变、`i18n-01-ci.yml` 三处差异与只读权限、CI `52572429917` attempt 1（257/258）与 attempt 2（258/258）原始日志。
- **未运行（NOT RUN / HOLD）：** 独立只读 checkout 本地构建/测试、精确 preload gzip、独立 `StudyLearning.test.tsx` 稳定性、冻结 20 行行为复核、真实 Windows Chrome Guest（第 18 行）与读屏（第 19 行）。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`

## 4. Pending Decisions

- **`DEC-15`（当前待决）：** I18N-01 G3 独立 QA 在本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` 阻塞下的合规环境推进方案（A 两段式云端 3A + 真机 3B / B 等待手动恢复 WSL / C Windows 原生 Node 24）。
- I18N-01 G4 验收与 G5 合并发布（维持 HOLD）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，G2 PASS 候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（parent `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `NONE`（所有工作窗口空闲；不自动 `wsl --shutdown` 或修改用户系统）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭**（改用云端容器完成） |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2` / `EXECUTION_TO_PM.md@2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已闭环转交 G3 重点复核** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01` / `QA_TO_PM.md@1`（`150e23a`） | 独立 QA 启动本机 WSL Ubuntu 再次报 `HCS/ERROR_NO_SYSTEM_RESOURCES`（exit `-1`），无法运行 Node 24 与完整 G3 | **处理中（G3 / 合并 HOLD）**：已确认消费 `QA_TO_PM.md@1`，正向用户呈报 `DEC-15` 合规环境方案 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=4 WAITING`（`task_id=I18N-01-G2-REV-02`），消费水位 `DESIGN_TO_PM.md@2`。
- **PM → Execution：** `seq=4 WAITING`（`task_id=I18N-01-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@3`。
- **PM → QA：** `seq=2 WAITING`（`task_id=I18N-01-QA-01`），消费水位 `QA_TO_PM.md@1`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ Design G2 初审（`94aa088`）→ 用户 `DEC-13=A`/`DEC-14=A` → Execution 返工 `cd95f29` + CI 受控复跑 attempt 2 全绿（`f10a025`）→ Design G2 Rev02 复审（`d1d2fa5`）→ PM 裁定 `G2 = PASS` 并派发 `I18N-01-QA-01`（`10c29f9`）→ QA 因本机 WSL 资源不足回报 `STOP-03`（`150e23a`）→ PM 确认消费并维持 G3 / 合并 HOLD，呈报用户 `DEC-15`。

## 12. Next Authorized Actions

等待用户拍板 `DEC-15` 后再决定是否请 Design 增补 `QA_PLAN_ADDENDUM_03.md` 或直接等待手动恢复 WSL 后重派 QA。
