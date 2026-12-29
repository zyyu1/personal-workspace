# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **最新授权基线：** `main@3a21dbdf35451a2301e9426c5721305168cfd01c`（含 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md` 与 `PM_TO_DESIGN.md@2 WAITING`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 17:50 +01（Design G2 评审已完成；PM 裁定 `G2 = REWORK REQUIRED`；已派发 `I18N-01-REWORK-01` 至 Execution）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 QA 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）返工起点 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`；Issue #21 OPEN | **G2 = REWORK REQUIRED**（`I18N-01-REWORK-01` 已派 Execution；QA 未释放） | 等待 Execution 回传 `EXECUTION_TO_PM.md` `seq=1`（新 HEAD + exact-head CI）→ Design 复核与 QA 附录更新 → G2 PASS → G3 独立 QA |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-REWORK-01`（PM → Execution，`PM_TO_EXECUTION.md` `seq=1 OPEN`）：**
  - 主授权：[`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)
  - 技术依据：[`docs/handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md`](./I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md)（Design `94aa088`）
  - 3 项定向修复：① 空项目 4 个资源按钮按存在性/原始状态码判定 + 双向与 `"No "` 前缀回归；② 详情面板保存原始状态、渲染时翻译 + 打开详情连续切换语言回归；③ 扫描器补齐 `venue opportunity`/`submission` 深链、代表性弹窗与错误态并更正路由计数。
  - 已采纳 `DEC-14=A`：接受首屏 `+49.68 kB gzip`，不异步化词典。
  - **独立 QA：** `NOT RELEASED`（`QA_PLAN_ADDENDUM_01.md` 锚定旧 `5439bfe`，返工后须重锚）。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`

## 4. Pending Decisions

- I18N-01 G5 合并与发布（须待 `I18N-01-REWORK-01` → G2 PASS → G3 独立 QA → G4 验收全部完成后，由用户明确批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，当前返工起点 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `I18N-01-REWORK-01`（Execution）。完成前不得派发第二个重负载任务（防止 WSL OOM）。

## 8. STOP Register and Escalation

- 当前无活动 STOP 阻塞。

## 9. File Bus Watermarks

- **PM → Design：** `seq=2 WAITING`（`task_id=I18N-01-G2-REV-01`），消费水位 `DESIGN_TO_PM.md@1`。
- **PM → Execution：** `seq=1 OPEN`（`task_id=I18N-01-REWORK-01`），消费水位 `EXECUTION_TO_PM.md@0`。
- **PM → QA：** `seq=0 WAITING`，消费水位 `QA_TO_PM.md@0`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：完成 `PWS-GOV-02` 切流（`a2c2392`）；发布产品文档与 `DEC-9` 附录（`35b9ff5`）；派发 `I18N-01-G2-REV-01`（`91e319c`）；Design 返回技术评审发现 3 项问题并推荐包体积方案 B（`94aa088`）；用户拍板 `DEC-13=A` / `DEC-14=A`；PM 确认消费 `DESIGN_TO_PM@1`、发布 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md`（`3a21dbd`），并向 Execution 派发 `I18N-01-REWORK-01`。

## 12. Next Authorized Actions

1. 用户使用 `docs/windows/EXECUTION_WINDOW_START.md` 通知 Execution 窗口拉取 `main` 并处理 `PM_TO_EXECUTION.md` `seq=1`（`I18N-01-REWORK-01`）。
2. Execution 回写 `EXECUTION_TO_PM.md` `seq=1` 后，PM 核验新 HEAD 与 CI，派 Design 复核新 SHA 及更新 `QA_PLAN_ADDENDUM`，随后释放独立 QA。
