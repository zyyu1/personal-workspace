# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **产品文档与 DEC-9 附录基线：** `main@35b9ff5ec4bdf4f4279a237718c24a17f97aa165`
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）
- **阅读顺序：** 本文件 → [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md) → [`DECISION_BOARD.md`](../DECISION_BOARD.md) → 六条活动总线（`docs/bus/`）→ [`INDEX.md`](./INDEX.md) → 当前在途模块冻结文档与 `docs/product/`。

## 1. Current Project Snapshot

**截至 2026-12-29 17:37 +01（`PWS-GOV-02` 已切流；`docs/product/` 与 DEC-9 附录已发布；`I18N-01-G2-REV-01` 已派发 Design）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08`（accepted `1c35753804e6b99f2dc620756e4a8dce70f7292c`） | **MERGED / FINAL ACCEPTED**（QA 24/0/0；Issue #14、#16 CLOSED） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773`（accepted `d366710e51f5f4ab1cb6a10cb2919c46549afaed`） | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0；Issue #17 CLOSED） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade`（accepted `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`） | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；带已知限制 `A11Y-SR-1`、`F-12` 残余、延期 P2 `F-03/F-06/F-07`；Issue #19 CLOSED） | 已知限制跟踪与后续规划 |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`5439bfe6ea81133b56ed14d05506d6cdcc93b985`；Issue #21 OPEN | **G1 FROZEN / IMPLEMENTATION RETURNED / G2 IN REVIEW**（`I18N-01-G2-REV-01` 已派 Design；QA 未释放） | 等待 Design 回传 `DESIGN_TO_PM.md` `seq=1`（技术评审报告 + `QA_PLAN_ADDENDUM_01.md`） |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认 `dispatch_enabled=false`） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`；Rev01 修复未实施） | 维持暂停，未经用户明确恢复严禁重启 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **活动任务 `I18N-01-G2-REV-01`（PM → Design，`PM_TO_DESIGN.md` `seq=1 OPEN`）：**
  - 设计冻结：[`docs/handoffs/I18N-01/DESIGN_APPROVED.md`](./I18N-01/DESIGN_APPROVED.md)
  - 原始执行授权：[`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`](./I18N-01/EXECUTION_AUTHORIZATION.md)
  - DEC-9 追认附录（已发布）：[`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md)
  - 冻结 QA 计划：[`docs/handoffs/I18N-01/QA_PLAN.md`](./I18N-01/QA_PLAN.md)
  - Developer Evidence：`i18n-01-run-reports@2899c804fde398353f99fd2ee926a718914c553b`
  - 待 Design 返回：`I18N-01_G2_TECHNICAL_REVIEW.md`（diff/CI 合规审计、`+49.7 kB` 评估建议、已知限制评估）+ `QA_PLAN_ADDENDUM_01.md` + `DESIGN_TO_PM.md` `seq=1`。
  - **独立 QA：** `NOT RELEASED`。

## 3. User Decisions and DEC Index

完整决策账本见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)（与 `DECISION_BOARD.md` 共享唯一 `DEC-n` 编号）：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`

## 4. Pending Decisions

- I18N-01 首屏 JS `+49.7 kB gzip` 处置方案（待 Design `I18N-01-G2-REV-01` 返回建议后，视需要呈报用户决定）。
- I18N-01 G5 合并与发布（须待 G2 PASS、G3 独立 QA、G4 验收完成后，由用户明确批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，exact head `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，exact head `650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** 用户于 2026-11-21 明确暂停（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）；PR #13 非 DRAFT，必须以治理记录严格控制。
- **Module 010（Labs/Testat，009 预留）、B3、Real Codex Queue、后台常驻监听/定时任务：** 均 `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **WSL OOM 防护：** 同一时间仅派发一个重负载任务（Execution 或 QA 二选一）。
- **STATUS 冲突约束：** PR 开放期间不在 `main` 修改与候选分支并发冲突的模块 `STATUS.md`。
- **Active heavy task：** `NONE`。

## 8. STOP Register and Escalation

- 当前无活动 STOP 阻塞。旧总线归档文件上的 `status=STOP` 为只读归档元数据，不计入活动阻塞。

## 9. File Bus Watermarks

- **PM → Design：** `seq=1 OPEN`（`task_id=I18N-01-G2-REV-01`），消费水位 `DESIGN_TO_PM.md@0`。
- **PM → Execution：** `seq=0 WAITING`，消费水位 `EXECUTION_TO_PM.md@0`。
- **PM → QA：** `seq=0 WAITING`，消费水位 `QA_TO_PM.md@0`。
- **旧通道审计水位（只读归档）：** `DECISION_BOARD.md@6`、`MANAGEMENT_TO_EXECUTION.md@7`、`EXECUTION_TO_QA.md@4`、`QA_TO_DESIGN.md@2`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md)
- [`docs/product/PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md)
- [`docs/product/REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md)
- [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-11-21 ~ 2026-11-22：Module 007（PR #15、`cd2c714`）、Module 008（PR #18、`48558a8`）完成验收合并；B2B V1.1 经用户暂停。
- 2026-12-06：启用 `PWS-GOV-01`；Module 009 合并（PR #20、`3742327`），关闭 Issue #19；确立 I18N-01 需求（`DEC-2=A`）。
- 2026-12-24：`DEC-6=A` / `DEC-7` 冻结并派发 I18N-01（Issue #21）；停用 Management 窗口；Execution 回传 PR #22（`5439bfe`，CI run `51604926292` success）；用户要求暂停。
- 2026-12-29：用户批准 `DEC-8=A` ~ `DEC-12=A`；PM 执行 21 文件一次性切流提交（`a2c2392`）启用 `PWS-GOV-02`；PM 发布 `docs/product/` 四文件与 `I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`（`35b9ff5`）；PM 通过 `PM_TO_DESIGN.md` `seq=1` 派发 `I18N-01-G2-REV-01`。

## 12. Next Authorized Actions

1. 用户使用 [`docs/windows/DESIGN_WINDOW_START.md`](../windows/DESIGN_WINDOW_START.md) 提示/通知 Design 窗口拉取 `main` 并处理 `PM_TO_DESIGN.md` `seq=1`（`I18N-01-G2-REV-01`）。
2. Design 回写 `DESIGN_TO_PM.md` `seq=1` 后，PM 审核技术意见并视需要提交用户决定（尤其是 `+49.7 kB` 体积权衡）；待 `G2 PASS` 后再派发独立 G3 QA。
