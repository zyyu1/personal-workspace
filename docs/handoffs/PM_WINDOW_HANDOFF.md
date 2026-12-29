# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（四窗口星型架构：PM / Design / Execution / QA，2026-12-29 生效）
- **切流前父提交基准：** `main@00f6a4904a34f8b4ceb664b33d82d1ed71012ef2`
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）
- **阅读顺序：** 本文件 → [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md) → [`DECISION_BOARD.md`](../DECISION_BOARD.md) → 六条活动总线（`docs/bus/`）→ [`INDEX.md`](./INDEX.md) → 当前在途模块冻结文档与 `docs/product/`。

## 1. Current Project Snapshot

**截至 2026-12-29 17:32 +01（PWS-GOV-02 切流完成）。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08`（accepted `1c35753804e6b99f2dc620756e4a8dce70f7292c`） | **MERGED / FINAL ACCEPTED**（QA 24/0/0；Issue #14、#16 CLOSED） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773`（accepted `d366710e51f5f4ab1cb6a10cb2919c46549afaed`） | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0；Issue #17 CLOSED） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade`（accepted `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`） | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；带已知限制 `A11Y-SR-1`、`F-12` 残余、延期 P2 `F-03/F-06/F-07`；Issue #19 CLOSED） | 已知限制跟踪与后续规划 |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`5439bfe6ea81133b56ed14d05506d6cdcc93b985`；Issue #21 OPEN | **G1 FROZEN / IMPLEMENTATION RETURNED / G2 PENDING**（QA 未释放） | 依 `DEC-12=A` 落盘 `EXECUTION_AUTHORIZATION_ADDENDUM_01.md` 并派 Design G2 技术评审 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认 `dispatch_enabled=false`） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`；Rev01 修复未实施） | 维持暂停，未经用户明确恢复严禁重启 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **I18N-01：**
  - 设计冻结：[`docs/handoffs/I18N-01/DESIGN_APPROVED.md`](./I18N-01/DESIGN_APPROVED.md)
  - 原始执行授权：[`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`](./I18N-01/EXECUTION_AUTHORIZATION.md)
  - 冻结 QA 计划：[`docs/handoffs/I18N-01/QA_PLAN.md`](./I18N-01/QA_PLAN.md)
  - Developer Evidence：`i18n-01-run-reports@2899c804fde398353f99fd2ee926a718914c553b`（`docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md`）
  - 旧回传 CI：`I18N-01 CI` run `51604926292`（success，252/252 测试，lint 0 errors / 12 既有 warnings，待 G2 正式核验）
  - 已追认例外（`DEC-9=A`）：云端容器执行、新增只读 `.github/workflows/i18n-01-ci.yml`（须通过版本化附录落盘）
  - 待 Design G2 评审要点：PR #22 diff 合规性、CI 核验、`+49.7 kB gzip` 首屏预加载 JS 增长评估与处置建议、`QA_PLAN_ADDENDUM_01.md` 起草。
  - **独立 QA：** `NOT RELEASED`。

## 3. User Decisions and DEC Index

| DEC | 日期 | 来源窗口 | 决定摘要 |
| --- | --- | --- | --- |
| DEC-1=A | 2026-12-06 | Design | 恢复 Module 009 QA Rev01 |
| DEC-2=A | 2026-12-06 | Design | 先设计 I18N-01（zh-CN 默认 + English，仅界面文字），009 合并后实现 |
| DEC-5=A | 2026-12-06 | Design | 批准 Module 009 Rev02 普通合并（`3ba8b1d` → `3742327`） |
| DEC-6=A | 2026-12-24 | Design | I18N-01 选用自建类型化字典 + `Intl`（零依赖） |
| DEC-7 | 2026-12-24 | Design | 冻结 I18N-01 设计并派发 Execution（Issue #21） |
| **DEC-8=A** | 2026-12-29 | PM | 先完成 PWS-GOV-02 治理升级与文件总线切流，再在新架构下推进 I18N-01 G2 与独立 QA |
| **DEC-9=A** | 2026-12-29 | PM | 正式追认 I18N-01 云端容器执行与新增只读 `.github/workflows/i18n-01-ci.yml`；`+49.7 kB` 交 Design G2 评估 |
| **DEC-10=A** | 2026-12-29 | PM | 先由 Design 产出 `GOV-02-DESIGN-01` 草案，PM 审校后呈用户最终确认 |
| **DEC-11=A** | 2026-12-29 | PM | 批准 PWS-GOV-02 全文，确认旧窗口停轮询/写入，授权 PM 执行一次性 21 文件切流提交 |
| **DEC-12=A** | 2026-12-29 | PM | 切流后 PM 建 `docs/product/` 四文件、发 I18N-01 DEC-9 授权附录，并经 `PM_TO_DESIGN.md (seq=1)` 派 I18N-01 G2 技术评审 |

## 4. Pending Decisions

- I18N-01 首屏 JS `+49.7 kB gzip` 处置方案（待 Design G2 技术评审返回建议后，由 PM 视需要呈用户决定：拆分懒加载返工 vs 接受并进入独立 QA）。
- I18N-01 合并与发布（须待 G2 PASS、G3 独立 QA、G4 验收完成后，由用户明确 G5 批准）。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，start `cec428511eec1060f838feece68f8c32cc83e74d`，exact head `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，exact head `650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** 用户于 2026-11-21 明确暂停（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）；PR #13 非 DRAFT，必须以本治理记录严格控制，禁止误合并或自动恢复。
- **Module 010（Labs/Testat，009 预留）、B3、Real Codex Queue、后台常驻监听/定时任务：** 均 `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **WSL OOM 防护：** 2026-12-06 曾因 Windows 主机（DESKTOP-M70S9LP）+ WSL Ubuntu（Node v24.23.0）同时运行 CLI、vite preview 与 Chrome DevTools 触发内存耗尽 ⇒ **同一时间仅派发一个重负载任务**（Execution 或 QA 二选一）。
- **STATUS 冲突约束：** PR 开放期间不在 `main` 上修改与候选分支存在并发冲突的模块 `STATUS.md`。
- **Active heavy task：** `NONE`。

## 8. STOP Register and Escalation

- 当前无活动 STOP 阻塞。
- 历史归档文件 `docs/bus/MANAGEMENT_TO_EXECUTION.md`、`EXECUTION_TO_QA.md`、`QA_TO_DESIGN.md` 的封存 `status=STOP` 为一次性归档元数据，**不计入活动阻塞**。

## 9. File Bus Watermarks

- **活动六通道（切流初始态）：** 全部 `seq=0`、`status=WAITING`、`task_id=NONE`；PM 三个独立消费水位均为 `0`。
- **旧通道审计水位（只读归档，不写入新通道 `re`）：** `DECISION_BOARD.md@6`、`MANAGEMENT_TO_EXECUTION.md@7`、`EXECUTION_TO_QA.md@4`、`QA_TO_DESIGN.md@2`。

## 10. Product Roadmap and Backlog References

- 产品记忆目录 `docs/product/`（`PRODUCT_VISION.md`、`PRODUCT_ROADMAP.md`、`REQUIREMENTS_BACKLOG.md`、`PRODUCT_DECISIONS.md`）由 PM 在本次治理切流验证通过后按单写者权限建立（`DEC-12=A`）。

## 11. Historical Project Events

> 以下为 `PWS-GOV-01` 时期关键项目管理事件摘要（原始完整只追加记录保留在 [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md) §11）。

- 2026-11-21 ~ 2026-11-22：Module 007（PR #15，`cd2c714`）、Module 008（PR #18，`48558a8`）完成独立 QA 与合并；B2B V1.1 经用户暂停。
- 2026-12-06：启用 `PWS-GOV-01` 四窗口总线；Module 009 经 Rev01 拒收与 Rev02 修复后通过独立 QA（29/1/0），用户 `DEC-5=A` 批准合并（PR #20，`3742327`），关闭 Issue #19；确立 I18N-01 需求（`DEC-2=A`）。
- 2026-12-24：用户 `DEC-6=A` / `DEC-7` 冻结 I18N-01 并派 Execution（Issue #21）；停用 Management 窗口（§9）；Execution 完成实现并回传 PR #22（`5439bfe`，CI run `51604926292` success）；用户要求暂停。
- 2026-12-29：用户决定组织架构升级为 PM 中心的四窗口架构；`DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A` 确认通过；Design 交付 `GOV-02-DESIGN-01` 并经 PM 审校；PM 执行一次性 21 文件切流提交启用 `PWS-GOV-02`。

## 12. Next Authorized Actions

1. 核验本次 21 文件切流提交已安全进入 `origin/main`（M01–M20 全项通过），撤销 PM 跨文件初始化例外。
2. 依 `DEC-12=A`：创建 `docs/product/` 四份初始产品文档与 `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`。
3. 依 `DEC-12=A`：通过 `docs/bus/PM_TO_DESIGN.md`（`seq=1`）向 Design 正式派发 I18N-01 G2 技术符合性评审任务。
