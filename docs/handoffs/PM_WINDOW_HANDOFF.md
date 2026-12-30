# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **本轮执行授权：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03B.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03B.md)（seq4 STOP 已消费、R3 seq7 因 STOP-07 结束，seq8 WAITING）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-30 02:07 +01：R23 消费唯一独立 Execution seq5 STOP（独立环境未证实，不是技术失败），当前 seq8 WAITING。PR #22 / i18n-01 旧 SHA 不变，等待实际 Codex 额度恢复后 PM 正式派发新独立 Linux Node24 工作。原 VM/diff/trace NOT VERIFIED，3B／最终 G3／G4／G5 HOLD。临时接替 PM（Dot GPT-6.2 Sol High），非原 PM 或 Execution。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 新 SHA 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）返修起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未动）；Issue #21 OPEN | **STAGE 3A REMEDIATION — STOP-07 / WAITING**（3B / 最终 G3 / G4 / G5 **HOLD**） | 等实际 Codex 恢复 → 唯一新独立执行派单 → Linux Node24/Chromium 预检 → 完整验收 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- 旧 R2 seq6 已撤权、STOP、未交付；继任者自身 seq4 STOP 已消费。不触碰旧 VM、不引用未核验证据、不继续旧任务。
- R3 seq7 `I18N-01-3A-REWORK-01R3` 因独立环境未证实发生 STOP-07，seq5 STOP (`dcf6d3ac4380748d9802333f1ac46a49b6deee06`) 已消费；[seq8 WAITING re5](https://github.com/zyyu1/personal-workspace/blob/94e7b8f1dfd2a4299e09e6a0c2b4b08039b827df/docs/bus/PM_TO_EXECUTION.md)。未产生新候选、未执行测试或 CI，不是技术失败或 PASS。
- 无活动重负载。等实际 Codex 额度恢复，PM 核对全新独立 Codex Cloud（Default 配置）与唯一 Execution 角色连续性后正式派新任务。03B 及原技术门禁不变（尤其禁改 LearningProgressView.tsx）。
- **3B、最终 G3、G4、G5：** HOLD。不启动其他任务、无 merge。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A` ~ `DEC-15=A` + 23:55:57 委托 + 00:25 等效执行容器裁定请求；2026-12-30 01:57:49 Berlin 用户选择“批准两项独立接替（推荐）”，见 R21 与 Addendum 03B

## 4. Pending Decisions

- I18N-01 新 SHA 返修完成后，经 G2 复审 → 重跑阶段 3A & 3B → G4 验收 → 呈用户 G5 合并决定。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`，本轮返修起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** 无；seq8 WAITING，须实际额度恢复并正式发布新任务，独立环境预检不可省略。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01`（`4ec760c`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已纳入 `I18N-01-3A-REWORK-01R2` 诊断与修复** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01`（`150e23a`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | 阶段 3A 已检出 5 P2，正返修；新 SHA 后重跑 3A & 3B |
| **STOP-04** | 2026-12-29 | `I18N-01-3A-REWORK-01`（`74473ef` / Codex `thread 6b343bf6`） | Codex Cloud 平台使用额度耗尽系统级终止（至 Dec 30 02:31 AM），无输出、无提交、PR #22 未动 | **已协调重派（非技术失败、非 PASS）**：发布 `Addendum 03A` 与 `I18N-01-3A-REWORK-01R2`（`seq=6`），授权全新独立隔离 Antigravity Linux Node 24 容器或恢复后 Codex Cloud |
| **STOP-05** | 2026-12-30 | `I18N-01-3A-REWORK-01R2`（原隔离 Antigravity Execution 会话，UI 3/7） | Gemini 模型额度耗尽中断；本地未提交改动（UI 自述 12 files +963/-95），远端仍 `cd95f29`，`EXECUTION_TO_PM` 仍 `seq=3` | **Board R20 裁定**：同一会话/VM/工作区切换可用 Claude 模型原地续作，`seq=6` 不变；先全量核对 diff ⊆ 白名单（禁 `LearningProgressView.tsx`）、进程与仓库外原始日志，现场丢失或边界不符即 `STOP` |
| **STOP-06** | 2026-12-30 01:57:49 Berlin | 同一原 Antigravity 会话 Sonnet 恢复中断，用户批准接替 | 旧 VM 原始证据及未提交改动未核验，远端未变 | **R21：撤权、未交付；R22 已消费独立继任者 seq4 STOP，seq7 OPEN**；旧现场未核实 |
| **STOP-07** | 2026-12-30 02:05:31 Berlin | R3 seq7 独立环境强制预检未满足 | 无合规独立 Linux 工作区证据、额度尚未恢复；未附着/clone/test/CI | **R23 已消费 seq5 STOP，seq8 WAITING**；不是技术失败 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=8 WAITING`（`task_id=I18N-01-3A-FIX-DESIGN`），消费水位 `DESIGN_TO_PM.md@4`。
- **PM → Execution：** `seq=8 WAITING`（`I18N-01-3A-REWORK-01R3`），消费水位 `EXECUTION_TO_PM.md@5`；唯一继任者 `seq=5 STOP re7` 已消费。
- **PM → QA：** `seq=4 WAITING`（`task_id=I18N-01-QA-3A-01`），消费水位 `QA_TO_PM.md@2`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29 ~ 12-30：`PWS-GOV-02` 切流（`a2c2392`）→ 阶段 3A 云端 QA 检出 5 P2（`3889bc46`）→ Design 方案 A（`c0f0b45`）→ PM 派 `I18N-01-3A-REWORK-01`（`74473ef`）→ Codex 额度中止 `STOP-04`（零副作用）→ PM 发布 `Addendum 03A` 并重派 `I18N-01-3A-REWORK-01R2`（`seq=6`）授权全新独立隔离 Antigravity Linux Node 24 容器。

## 12. Next Authorized Actions

1. 等实际额度恢复后 PM 核实可用资源并正式指定新唯一隔离执行窗口及身份连续性；现在不执行、不要重派旧共享环境或访问旧 VM。
2. 新 OPEN 发布后，执行者先验独立 Linux Node24 和仓外 Chromium，不符 STOP；合规才从旧固定 SHA 自身 40 轮诊断再实施 5 P2、12 直接路径、全部原验收、自然 exact-head CI 一次（失败 STOP），禁改 LearningProgressView.tsx。
3. 新执行回报和新 SHA exact-head CI 如通过，PM 核验并派 Design G2 技术复审及 QA_PLAN_ADDENDUM_04；3B／最终 G3／G4／G5 在各自新授权前继续 HOLD。
