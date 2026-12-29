# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **阶段 3A 确认提交：** `main@957fe2de48786ce490d33d67310e0bc77fadd281`（`PM_TO_QA.md@4 WAITING`，消费 `QA_TO_PM.md@2 DONE` `1a62ca9`）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-29 23:26 +01（阶段 3A 云端独立 QA 已完成并检出 5 FAIL / 3 PARTIAL / 5 P2；PM 已登记结果并先派 Design 出具返修技术方案 `I18N-01-3A-FIX-DESIGN`；3B、最终 G3、G4 与合并严格 HOLD）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；Issue #21 OPEN | **STAGE 3A DEFECTS FOUND (10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED; 5 P2) — REMEDIATION DESIGN**（3B / 最终 G3 / G4 / G5 **HOLD**） | Design 出具 `I18N-01_STAGE3A_REMEDIATION_DESIGN.md` → PM 发 Addendum 03 并派 Execution 修复 → G2 复审 → 重锚 3A & 3B |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-3A-FIX-DESIGN`（PM → Design，`PM_TO_DESIGN.md` `seq=7 OPEN`）：**
  - 输入：阶段 3A 独立 QA 报告 `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`（`I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`）。
  - 5 项 P2 缺陷：① 打开详情时 Tab 陷阱阻断到达语言切换器（行 2、15）；② `MaterialImportWizard` 成功提示滞留中文（行 3、20）；③ 390px 时间线整页溢出 + 1024px 英文 `Venue Explorer` 越界（行 14）；④ 英文 Progress 已有单元打开后立即 Escape 未关闭（行 15、20，并核查行 17 CI attempt 1 焦点问题）；⑤ 中文 `Venue Explorer` 表头 `Track` 未译 + 扫描器编号 10–12 无效路径（行 5、12）。
  - 要求产出：`docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（技术根因、修复方案、精确白名单与回归测试清单）。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`、`DEC-15=A`

## 4. Pending Decisions

- 若 Design 对缺陷 1（`InspectorShell` 焦点陷阱与语言切换器键盘可达性）提出交互取舍方案，由 PM 呈报用户确认后下发 Execution。
- 阶段 3B、G4 验收与 G5 合并发布继续维持 HOLD。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，当前阶段 3A 受检候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（阶段 3A 报告 `3889bc46`，PR 评论 `8201729902`，Issue 简评 `8201730455`）；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** `NONE`（Execution 与 QA 均空闲；Design 只读分析）。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01` / `EXECUTION_TO_PM.md@1`（`4ec760c`） | 本机 WSL Ubuntu `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2` / `EXECUTION_TO_PM.md@2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已并入缺陷 4 根因分析（`I18N-01-3A-FIX-DESIGN`）** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01` / `QA_TO_PM.md@1`（`150e23a`） | 本机 WSL Ubuntu `HCS/ERROR_NO_SYSTEM_RESOURCES` | **阶段 3A 已在云端跑完并检出 5 P2**；阶段 3B 仍待返修并恢复真机环境后执行 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=7 OPEN`（`task_id=I18N-01-3A-FIX-DESIGN`），消费水位 `DESIGN_TO_PM.md@3`。
- **PM → Execution：** `seq=4 WAITING`（`task_id=I18N-01-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@3`。
- **PM → QA：** `seq=4 WAITING`（`task_id=I18N-01-QA-3A-01`），消费水位 `QA_TO_PM.md@2`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29：`PWS-GOV-02` 切流（`a2c2392`）→ Design G2 初审/返工/复审（`d1d2fa5`）→ PM 裁定 `G2 = PASS`（`10c29f9`）→ QA 本机 WSL `STOP-03`（`150e23a`）→ 用户 `DEC-15=A` 两段式拆解 → Design 附录 03（`1b2f8a2`）→ 独立云端 QA 阶段 3A 完成（`3889bc46`、`1a62ca9`），矩阵 10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED（5 P2）→ PM 确认消费（`957fe2d`）并先派 Design 出具返修技术方案 `I18N-01-3A-FIX-DESIGN`。

## 12. Next Authorized Actions

1. 用户通知 Design 窗口拉取 `main` 并执行 `PM_TO_DESIGN.md` `seq=7`（`I18N-01-3A-FIX-DESIGN`）。
2. Design 返回 `I18N-01_STAGE3A_REMEDIATION_DESIGN.md` 后，PM 审校并发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md` 派发 Execution 实施修复，随后重走 G2 与重锚 3A/3B。
