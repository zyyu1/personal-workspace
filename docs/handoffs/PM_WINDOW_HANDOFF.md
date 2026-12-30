# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **本轮执行授权：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03B.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03B.md)（用户批准唯一接替，待 seq4 STOP 消费后 seq7 OPEN）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2026-12-30 01:59 +01：R21 STOP-06，用户 01:57:49 批准唯一新执行接替；原 R2 已撤权、未交付；旧 VM 的本地 diff/trace 未核实，不再运行；待唯一新执行继任者 seq4 STOP 回报及 PM 消费后发布 seq7 OPEN。远端 cd95f29 不变，3B／最终 G3／G4／G5 HOLD。临时接替 PM（Dot GPT-6.2 Sol High），非原 PM 或 Execution。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 新 SHA 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）返修起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未动）；Issue #21 OPEN | **STAGE 3A REMEDIATION — STOP-06，等待唯一继任者**（3B / 最终 G3 / G4 / G5 **HOLD**） | 03B：先 seq4 STOP；PM 消费后 seq7 OPEN 新独立 Linux Node24 → 完整验收 → G2 复审与重锚 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **旧任务 `I18N-01-3A-REWORK-01R2`，seq6：撤权，STOP，未交付，等待唯一新执行继任者以自身身份登记 `seq4 STOP re6`；不得再执行或推送旧任务。** 原 Antigravity VM 现场、未提交 diff 及原始 trace 未核验；不得删除或覆盖旧证据。
- **拟新任务 `I18N-01-3A-REWORK-01R3`，seq7：尚未生效，必须等 PM 消费 seq4 STOP 后正式派发。** 03B 接替条件、12 直接路径、全部原验收、Node24、自然 exact-head CI（失败即 STOP，不重跑）不变；严格禁改 LearningProgressView.tsx。
- **3B、最终 G3、G4、G5：** HOLD。不启动其他重负载、无 merge。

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

- **Active heavy task：** 无获准重负载；仅唯一 Execution 继任者轻量、只读接替总线登记。seq7 OPEN 前不实现、构建或测试。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01`（`4ec760c`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已纳入 `I18N-01-3A-REWORK-01R2` 诊断与修复** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01`（`150e23a`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | 阶段 3A 已检出 5 P2，正返修；新 SHA 后重跑 3A & 3B |
| **STOP-04** | 2026-12-29 | `I18N-01-3A-REWORK-01`（`74473ef` / Codex `thread 6b343bf6`） | Codex Cloud 平台使用额度耗尽系统级终止（至 Dec 30 02:31 AM），无输出、无提交、PR #22 未动 | **已协调重派（非技术失败、非 PASS）**：发布 `Addendum 03A` 与 `I18N-01-3A-REWORK-01R2`（`seq=6`），授权全新独立隔离 Antigravity Linux Node 24 容器或恢复后 Codex Cloud |
| **STOP-05** | 2026-12-30 | `I18N-01-3A-REWORK-01R2`（原隔离 Antigravity Execution 会话，UI 3/7） | Gemini 模型额度耗尽中断；本地未提交改动（UI 自述 12 files +963/-95），远端仍 `cd95f29`，`EXECUTION_TO_PM` 仍 `seq=3` | **Board R20 裁定**：同一会话/VM/工作区切换可用 Claude 模型原地续作，`seq=6` 不变；先全量核对 diff ⊆ 白名单（禁 `LearningProgressView.tsx`）、进程与仓库外原始日志，现场丢失或边界不符即 `STOP` |
| **STOP-06** | 2026-12-30 01:57:49 Berlin | 同一原 Antigravity 会话 Sonnet 恢复中断，用户批准接替 | 旧 VM 原始证据及未提交改动未核验，远端未变 | **R21：撤权、未交付、STOP—PENDING DELIVERY**；唯一继任者 seq4 STOP 后 PM 消费，seq7 OPEN |

## 9. File Bus Watermarks

- **PM → Design：** `seq=8 WAITING`（`task_id=I18N-01-3A-FIX-DESIGN`），消费水位 `DESIGN_TO_PM.md@4`。
- **PM → Execution：** `seq=6 OPEN`（原任务已撤权，历史水位待结案，严禁按此启动），消费水位 `EXECUTION_TO_PM.md@3`；待接替 Execution seq4 STOP，才发 seq7。
- **PM → QA：** `seq=4 WAITING`（`task_id=I18N-01-QA-3A-01`），消费水位 `QA_TO_PM.md@2`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29 ~ 12-30：`PWS-GOV-02` 切流（`a2c2392`）→ 阶段 3A 云端 QA 检出 5 P2（`3889bc46`）→ Design 方案 A（`c0f0b45`）→ PM 派 `I18N-01-3A-REWORK-01`（`74473ef`）→ Codex 额度中止 `STOP-04`（零副作用）→ PM 发布 `Addendum 03A` 并重派 `I18N-01-3A-REWORK-01R2`（`seq=6`）授权全新独立隔离 Antigravity Linux Node 24 容器。

## 12. Next Authorized Actions

1. 唯一独立 Execution 继任者先核验原案与两远端引用，依据 R21 与 Addendum 03B §1 以自身身份仅写 seq4 STOP re6；不触旧 VM、不冒充旧执行、不运行或写产品代码。
2. 接替 PM 核验 seq4 STOP 后发唯一 seq7 OPEN，方可在经核实合规的独立 Linux Node24 会话从冻结候选重新实现；全程原门禁，不改 LearningProgressView.tsx。
3. 新执行回报 seq5 re7 与新 SHA exact-head CI 后，PM 派 Design G2 复审及 QA_PLAN_ADDENDUM_04 重锚；3B／最终 G3／G4／G5 在各自新授权前继续 HOLD。
