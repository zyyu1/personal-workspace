# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **最新 STOP 提交：** `main@24d4e5b2f038db03c75eb9a5746a0b865f0869db`（`EXECUTION_TO_PM.md@2 STOP`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 18:20 +01（`cd95f29` 返工代码已推送，因 CI `52572429917` attempt 1 在未改动测试 `StudyLearning.test.tsx:200` 失败触发 `STOP-02`；PM 已派发零改码单次受控复跑 `I18N-01-REWORK-01R3`）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 QA 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）新候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父 `5439bfe`）；Issue #21 OPEN | **G2 REWORK — 受控 CI 诊断中**（`I18N-01-REWORK-01R3` 已派 Execution；QA 未释放） | 执行 `52572429917` attempt 2 + 本地 5 次 `StudyLearning.test.tsx` → 无论成败均经 Design 复审/诊断 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-REWORK-01R3`（PM → Execution，`PM_TO_EXECUTION.md` `seq=3 OPEN`）：**
  - 零代码改动，锚定 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（仅改 5 个白名单文件：ContinueResearch、Inspector、i18n.test、en、zh-CN）。
  - 授权至多 1 次受控复跑 `I18N-01 CI` run `52572429917`（`attempt 2`）+ 本地连续 5 次 `StudyLearning.test.tsx`；成功则强制双披露（attempt 1 FAIL + attempt 2 SUCCESS）并补齐证据报告与 PR 评论；失败则严禁 attempt 3，立即 STOP 升交 Design 根因诊断。
  - **独立 QA：** `NOT RELEASED`。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`

## 4. Pending Decisions

- I18N-01 G5 合并与发布（须待 `cd95f29` 解决 CI 诊断 → Design G2 复审 → G3 独立 QA → G4 验收后由用户批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，现候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（parent `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `I18N-01-REWORK-01R3`（Execution 云端受控复跑；完成前不派 QA）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu 启动报 `HCS/ERROR_NO_SYSTEM_RESOURCES`，且原 Windows Execution 会话无可用独立云容器；候选代码零改动 | **已关闭（重派解决）**：已于 Codex Cloud Linux 独立容器完成 `I18N-01-REWORK-01R2` 代码提交 `cd95f29` |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2` / `EXECUTION_TO_PM.md@2`（`24d4e5b`） | `cd95f29`（仅改 5 个白名单文件）本地 258/258 全通过，但 `I18N-01 CI` `52572429917` attempt 1 在未改动测试 `StudyLearning.test.tsx:200`（`toHaveFocus()` 收到 Close 按钮）失败（257/258） | **处理中**：已派发零改码单次受控复跑 `I18N-01-REWORK-01R3`（`attempt 2` 上限 + 本地 5 次定向复测 + 强制披露 attempt 1 失败），之后必交 Design G2 复审/诊断 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=2 WAITING`（`task_id=I18N-01-G2-REV-01`），消费水位 `DESIGN_TO_PM.md@1`。
- **PM → Execution：** `seq=3 OPEN`（`task_id=I18N-01-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@2`。
- **PM → QA：** `seq=0 WAITING`，消费水位 `QA_TO_PM.md@0`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ 派发 Design G2（`91e319c`）→ Design 返回技术评审（`94aa088`）→ 用户 `DEC-13=A`/`DEC-14=A` → 派 `I18N-01-REWORK-01`（`aae2014`）→ WSL `STOP-01`（`4ec760c`）→ 重派 `I18N-01-REWORK-01R2`（`fb2d14b`）→ Execution 推送 `cd95f29` 但 CI `52572429917` attempt 1 失败触发 `STOP-02`（`24d4e5b`）→ PM 派发零改码单次受控复跑 `I18N-01-REWORK-01R3`。

## 12. Next Authorized Actions

1. 用户在 Codex Cloud Execution 窗口发送下方口令，承接 `PM_TO_EXECUTION.md` `seq=3`（`I18N-01-REWORK-01R3`）。
2. Execution 回报 `EXECUTION_TO_PM.md` `seq=3`（`DONE` 或 `STOP`）后，PM 立即派发 Design 进行 G2 复审（含 `StudyLearning.test.tsx:200` 技术评估与 QA 附录重锚）或根因分析。
