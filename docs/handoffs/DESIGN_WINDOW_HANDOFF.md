# Design Window — Canonical Technical Handoff / 设计与架构交接主文件

> **唯一 Design 跨窗口技术接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**Design**（2026-12-29 治理切流提交中依 `DEC-11=A` 由 PM 按 Design 批准的拆分方案一次性更新；提交后恢复 Design 单写）。
> 项目进度、门禁调度、用户决策与任务派发已移交 [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md) 与 [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)。新 Design 会话必须先 fetch 最新 `main`、核对最新代码与相关 PR exact HEAD，再将本文件中的时间敏感信息视为当前事实。

## 0. Architecture Baseline

- **治理版本：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（四窗口星型架构，Design 专注架构与技术设计）
- **切流基准：** `main@00f6a4904a34f8b4ceb664b33d82d1ed71012ef2`
- **技术栈基线：** React + React Router + TypeScript + Vite SPA + TanStack Table + `@zip.js/zip.js` + `lucide-react`；本地优先（IndexedDB + `localStorage` UI 偏好），无后端渲染；测试使用 Vitest + Testing Library + jsdom；Node v24（与 CI 一致）。

## 1. Governance and Technical Responsibilities

- **唯一总线路由：** inbox = [`docs/bus/PM_TO_DESIGN.md`](../bus/PM_TO_DESIGN.md)；outbox = [`docs/bus/DESIGN_TO_PM.md`](../bus/DESIGN_TO_PM.md)。
- **核心职责：** 系统整体架构、模块边界与接口契约、数据模型与版本迁移、OSS 复用评审、冻结设计（`DESIGN_APPROVED.md`）、技术白名单建议、技术 QA 计划（`QA_PLAN*.md`）、G2 架构符合性评审（`*TECHNICAL_REVIEW*.md`）、G4 技术风险意见及技术债维护。
- **边界与回流：** 不直接向 Execution/QA 派单，不写 Board/产品文档/PM 授权文件，不向用户直接发起项目决策；遇阻塞写 `status=STOP` 回流 PM。

## 2. System Architecture and Module Boundaries

- **Global Shell & Services：** `src/components/AppShell.tsx`、`GlobalTasksPage.tsx`、`GlobalCalendarPage.tsx`、`InspectorShell.tsx`、`TaskInspector.tsx`；共享服务位于 `src/services/`（全局任务、日历、资源、计时器、外部链接安全校验、恢复服务）。
- **Research Workspace：** `src/features/research/`（Overview、Literature、Experiments、Planning、Resources、Submissions）。
- **Study Workspace：** `src/features/study/`（007 Course Overview & Materials 导入 → 008 Learning Progress & Exercises → 009 Exams & Past Papers；Module 010 预留给 Labs/Testat，尚未授权）。
- **I18N 层（PR #22 候选中）：** `src/i18n/`（无新依赖的类型化字典 + `Intl`；仅翻译界面文本，不触碰领域数据与持久化 schema）。
- **Dispatch 工具链：** `tools/dispatch-inbox/`（B0/B1/B2A 已验收，默认禁用；B2B 暂停；B3 未授权）。

## 3. Data Model and Persistence Contracts

- 持久化核心位于 `src/data/persistence/`（`contracts.ts`、`adapters.ts`、`repository.ts`），本地优先 IndexedDB。
- 009 Rev02 确立并由独立 QA 验证的并发契约：四并发首次加载仅生成一次备份与一次迁移写入；迁移期间排队写入在存储/缓存/刷新后保持不丢失；备份或写入失败后可显式暴露并恢复为单次成功备份（F-11 关闭）。
- I18N-01 语言偏好存于 `localStorage` 键 `pws.locale`（UI 偏好，非领域数据；读写需 `try/catch`；缺失或非法值回退 `zh-CN`），严禁修改 IndexedDB schema 或执行数据迁移。

## 4. Schema Versions and Migration Contracts

- 当前 `main` 领域存储已完成 `v1/v2 → v3` 迁移（Module 009 合并引入）。
- I18N-01 禁止任何 schema 版本变更、迁移逻辑变更或演示/种子数据翻译。

## 5. Shared Services and Interface Contracts

- **时间与时区计算：** `src/features/study/services/examDates.ts` 与 `src/features/research/submissions/services/deadlineTime.ts` 内部使用 `Intl` 进行时区/DST 计算；展示格式化跟随当前 UI locale，但内部计算逻辑必须保持字节级语义不变。考试时间精度契约（`date-only` 不伪造时间、`exact` 显示本地时间 + IANA 时区、`unknown` 不展示时间）不可破坏。
- **外部链接安全：** 统一通过 `src/utils/openExternal.ts` 与 `src/services/safeExternalUrl.ts` 处理，防止误报拦截。
- **服务错误码：** 面向 UI 的文案迁移至字典键时，服务抛出的稳定错误码保持不变。

## 6. Frozen Module Design Index

| 模块 | 冻结设计 | OSS 评审 | QA 计划 | 架构状态 |
| --- | --- | --- | --- | --- |
| 007 Course Overview | [`007/DESIGN_APPROVED.md`](./007/DESIGN_APPROVED.md) | [`007/OSS_REUSE_REVIEW.md`](./007/OSS_REUSE_REVIEW.md) | [`007/MODULE_007_QA_HANDOFF.md`](./007/MODULE_007_QA_HANDOFF.md) | 已合并验收（`1c35753` → `cd2c714`） |
| 008 Learning Progress & Exercises | [`008/DESIGN_APPROVED.md`](./008/DESIGN_APPROVED.md) | [`008/OSS_REUSE_REVIEW.md`](./008/OSS_REUSE_REVIEW.md) | [`008/QA_HANDOFF.md`](./008/QA_HANDOFF.md) | 已合并验收（`d366710` → `48558a8`） |
| 009 Exams & Past Papers | [`009/DESIGN_APPROVED.md`](./009/DESIGN_APPROVED.md) | [`009/OSS_REUSE_REVIEW.md`](./009/OSS_REUSE_REVIEW.md) | [`009/REV02_INDEPENDENT_QA_PLAN.md`](./009/REV02_INDEPENDENT_QA_PLAN.md) | 已合并验收（`3ba8b1d` → `3742327`） |
| I18N-01 中文默认 + 切换 | [`I18N-01/DESIGN_APPROVED.md`](./I18N-01/DESIGN_APPROVED.md) | [`I18N-01/OSS_REUSE_REVIEW.md`](./I18N-01/OSS_REUSE_REVIEW.md) | [`I18N-01/QA_PLAN.md`](./I18N-01/QA_PLAN.md)，现行锚点为[附录 07](./I18N-01/QA_PLAN_ADDENDUM_07.md) | 冻结。PR #22 候选 `94da9cd`，[技术复审 08](./I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md) 建议 PASS，**G2 待 PM 裁定**。见 §9 |

## 7. Architecture Decision History

- **007–009 架构演进：** 保持零重型状态管理框架；007 引入本地文件夹/ZIP 索引导入与安全校验；008 扩展 Units/Sets/Items/Attempts；009 采用原生 `Intl` 替代 Temporal polyfill（零新依赖），实现并发安全的 `v2 → v3` 迁移与日历证据保护（F-01）。
- **I18N-01 选型（DEC-6=A）：** 经 [`I18N-01/OSS_REUSE_REVIEW.md`](./I18N-01/OSS_REUSE_REVIEW.md) 评估 `i18next`、`@lingui/react`、`react-intl` 后，采用无依赖类型化字典 + `Intl`，兼顾 TypeScript 编译期键/参数检查与零新增依赖。

## 8. Technical Debt and Known Limitations

- **009 遗留技术项（Rev02 QA `05806c6` 与 G4 裁定最终确认，F-01/F-02/F-04/F-05/F-10/F-11/F-12误报 均已关闭，不恢复为活动缺陷）：**
  - `A11Y-SR-1`：屏幕阅读器（Narrator/NVDA）实际语音播报未观察（原第 29 行 PARTIAL），计划随 I18N-01 第 19 行一并复核。
  - `F-12` 残余：浏览器真实弹窗拦截与目标页 referrer 未稳定观察（源码与单测已通过）。
  - 延期 P2：`F-03`（瞬时 body 焦点）、`F-06`（时区外观）、`F-07`（smoke `checks` 计数含义）。
  - 未来设计项：“撤回之前的确认”能力（需独立设计，不在 009 范围内）。
  - 基线环境限制：Node 22 下既有 3 个 ZIP 测试失败（与 009/I18N 无关）；eslint 既有 12 条 Research warnings；Windows/WSL 内存受限（需单重负载运行）。
- **I18N-01 已披露技术限制（保留至 G3 独立核验）：**
  - 应用拼装并持久化的计时器标签与后续任务标题（如 `Reading · <title>`）仍以英文持久化为领域数据。
  - 演示/种子数据保持英文；扫描器屏蔽演示字面量，拼写重合词存在漏检可能。
  - 390px 时间线页横向滚动（`5439bfe` 时 zh 57px / en 73px）与 en 下 1024px 收窄侧栏 `Venue Explorer` 溢出，已在 `cd289790643fd037614f04059839dc2657e37ea4` 修订，3A 真实浏览器复验通过。
  - 候选 `94da9cd` 首屏 JS 为 189.05 kB gzip（Vite 显示值之和），比 DEC-21=A 已接受的 184.59 kB 多 4.46 kB。只登记，留 G4 判定。
  - 快速离页、已知日历来源的投稿返回 NOT VERIFIED。历史 CI 257/258 与 311/312 的首败原因 NOT VERIFIED，记录保留。
  - 扫描测试在标题与操作换位后未重查四属性。3A 已补验 48/48，该证据缺口关闭。
  - 3A 的 P1-1（成功提示显示成失败）与 P2-1 至 P2-6 已在 `9204b67` 修复，并经独立 3A 复验通过。`tm()` 对未知句子仍加“操作未完成：”，并登记回退。
  - 复审 07 查出的运行状态、阅读状态和资料分类译词误导，以及考试结果用词不一，已在 `94da9cd` 修复，待独立 QA 复验。
  - 扫描测试只判断有没有译文，不判断译文是否适合语境。同一词典键用于多个含义时，须用 `原文|语境` 键区分，并人工核对。
  - 投稿状态 `Withdrawn`（已退考）、`Accepted`（通过）目前没有入口或数据，开放前须先补语境键。
  - 旧版课程记录的考试时间原文为用户已接受的已知限制（DEC-27=A）。修订历史时间已在 `f6da7f9` 修正。O-4（已存任务和计时标题）获授权不做。
  - “当前浏览器”标签以数据只存本机为前提。做跨设备同步前须改存设备标识。
  - 768 宽会议浏览主区横向溢出 32 px，返修前已有，不在冻结的三种宽度内。
  - 扫描测试不读输入框的值，R6 按函数名识别写入处。新增状态函数时须同步更新。
- **数据集名称输入框（合并基线 `cec4285` 即有，与 I18N 无关）：** PM 已登记为 REQ-006，上次 3A 已复现。 已有名称无法修改，`...run.dataset` 会把旧名称盖回。位置为 `RunInspector.tsx`，见复审 06 §6。

## 9. Pending Technical Review Topics

**截至 2027-01-02（Board R69，DEC-20 至 DEC-30 均为 A）。**

- **固定候选：** PR #22 OPEN / DRAFT，`94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`。CI run 53220584865 / job 164809989601 / attempt 1，469/469。
- **G2：** [技术复审 08](./I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md) 建议 PASS，仅限该 SHA。**正式 G2 待 PM 裁定。**
- **上次 3A：** [报告](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex)针对 `9204b67`，15 PASS / 3 PARTIAL / 0 FAIL / 2 NOT VERIFIED，P2=4。候选已变，结果不能沿用。返修 03、04 都没有独立 QA 证据。
- **QA 计划：** 现行[附录 07](./I18N-01/QA_PLAN_ADDENDUM_07.md)，只适用于 `94da9cd`。20 行、判据和阈值不变，第 18、19 行在 3A 为 NOT VERIFIED。
- **下一步（DEC-29=A 的顺序）：** PM 裁定 G2 → PM 派另一个全新 Claude 云窗口做完整 3A → 出结果后停下，由用户决定。任何 STOP、CI 失败或候选变化都停下回 PM。
- **HOLD：** 新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3。

## 10. Design and QA Plan Authoring Rules

- `DESIGN_APPROVED.md` 冻结后不原地修改；任何设计变更另发版本化附录或新修订文档。
- `QA_PLAN.md` 与 `QA_PLAN_ADDENDUM_*.md` 由 Design 唯一维护，定义验证方法、冻结矩阵与技术例外核验口径；正式释放 QA 的时间、执行者与 exact SHA 由 PM 授权决定。
- 技术评审结论写入 `docs/handoffs/<MOD>/*TECHNICAL_REVIEW*.md` 并经 `docs/bus/DESIGN_TO_PM.md` 交回 PM。

## 11. Historical Technical Events

> **历史截止点说明（2026-12-29）：** 以下原样保留 `PWS-GOV-01` 时期 `DESIGN_WINDOW_HANDOFF.md` 的只追加事件记录；自 2026-12-29 起，项目管理事件记录在 [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md)，本节仅追加架构、设计与技术评审事件。

- 2026-12-06：Design 获得推送权限并通过 API 核验 CI run 45055399240（exact `2570685`，SUCCESS，202/202）。
- 2026-12-06：采用 PWS-GOV-01 四窗口文件总线；发布 QA Rev01 授权 `28f25ca`；QA 会话 Stage 1 中断（WSL OOM），无报告；用户要求暂停。
- 2026-12-06 19:15：用户恢复进程，DEC-1=A，Board seq 2 发布。
- 2026-12-06 20:05：用户新需求“中文默认界面、页面可切换”；DEC-2=A（009 合并后实现）、中文+English、只翻译界面文字；发布 I18N-01 DESIGN_DRAFT。未改 Board（避免 Management 覆盖在途的 to=QA 任务单）。
- 2026-12-06 20:34：QA Rev01 报告（`f1b828b`）REJECTED；20:37 用户委托 Design 按推荐方案直接派单（不含合并/关 Issue/新模块）；20:50 G4 裁定，F-01/F-02 CLOSED，Board seq 3 派 Rev02。
- 2026-12-06 21:13：Execution Rev02 回传 `3ba8b1d`；21:17 Design G2 ACCEPTED，Board seq 4 派 QA Rev02。
- 2026-12-06 22:40：QA Rev02 ACCEPTED WITH FIXES（`05806c6`）；22:45 Design G4 ACCEPTED，已知限制 A11Y-SR-1 / F-12 残留 / F-03/F-06/F-07。
- 2026-12-06 22:52：用户 DEC-5=A；Design 直接执行 G5 普通合并 `3ba8b1d` → `3742327`，STATUS/INDEX 对账，关闭 Issue #19。
- 2026-12-24：发布 I18N-01 OSS 评审与冻结候选（推荐：无依赖类型化字典 + Intl）。
- 2026-12-24：DEC-6=A、DEC-7；I18N-01 冻结，Issue #21，Board seq 6 派 Execution（分支 `i18n-01`）。
- 2026-12-24：用户指示停用 Management 窗口，Design 兼任派单（PWS-GOV-01 §9）。
- 2026-12-24 15:32：Execution 交回 I18N-01（seq 2、3 曾 STOP：执行环境、exact-head CI；用户在 Execution 聊天中直接授权云端容器执行和新增 `.github/workflows/i18n-01-ci.yml`——超出 §2 禁止项，需 Design 追认或处理）。首屏 JS +49.7 kB gzip（词典打进预加载的 persistence 分包）。用户 15:33 要求暂停。
- 2026-12-29（历史截止点 / PWS-GOV-02 切换）：Design 交付 `GOV-02-DESIGN-01`（PWS-GOV-02 规范草案、迁移与在途保护评审、Handoff 拆分设计、四窗口启动口令校对），用户经 PM 窗口批准 `DEC-11=A` 切流；项目管理与派单职责移交 PM，本文件聚焦技术与架构记忆。

- 2026-12-29：I18N-01-G2-REV-01 完成静态审计与 CI 日志核验，建议按原始资源状态控制交互、渲染时翻译，详见 §9。

- 2026-12-29：I18N-01-G2-REV-02 完成五文件复审与 QA 附录重锚。原评审及附录 01 保留，见 §9。

- 2026-12-29：DEC-15=A 发布 [QA 附录 03](./I18N-01/QA_PLAN_ADDENDUM_03.md)。同一候选 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8 分两段独立验证。3A 云端 Linux Node 24 将第 18、19 行记 NOT VERIFIED。3B 在用户恢复环境后由 PM 单独派发 Windows 真机补验，含双语 Progress 归焦、渲染及读屏。保持 20 行，证据汇合前 G3 与合并 HOLD。不得自动关闭 WSL 或修改系统。

- 2026-12-29：I18N-01-3A-FIX-DESIGN 已交 PM，五项 P2 的修复边界和回归要求见 §9。未修改实现，未释放后续门禁。

- 2026-12-30：I18N-01-3A-G2-REV-03 完成 R4 的 12 路径和五项 P2 技术复审，核读 CI 52663157818，发布附录 04。独立 QA 尚未执行新候选。

- 2026-12-30：发布 [S1–S3 技术方案](./I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md)（日历返回、复制提示归属、扫描器）。用户以 DEC-16=A 批准五文件返修。

- 2026-12-30：[复审 04](./I18N-01/I18N-01_G2_REV04_TECHNICAL_REVIEW.md) 对 `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24` 建议 REWORK，原因是 S3 豁免范围过宽。补修后的 `c768c927e55f297127a693133c137a417d110b97` 首轮 CI 311/312，见[根因评审](./I18N-01/I18N-01_S3_CI_ROOT_CAUSE_01.md)和[精确字段契约](./I18N-01/I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md)。

- 2026-12-31：[复审 05](./I18N-01/I18N-01_G2_REV05_TECHNICAL_REVIEW.md) 对 `db24d17f510339c566b225f6e2b42a3c00204261` 建议技术符合性 PASS。PM 经用户一次性程序追认后裁定 G2 PASS。

- 2027-01-01：I18N-01-QA-ADDENDUM-05 发布 [QA 附录 05](./I18N-01/QA_PLAN_ADDENDUM_05.md)，重锚至 `db24d17f510339c566b225f6e2b42a3c00204261`，并更新本文件 §§6、8、9。未运行测试，未改候选。

- 2027-01-01：I18N-01-3A-REWORK-02-DESIGN 发布[返修方案 02](./I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md)，针对 3A 的 P1-1 与 P2-1 至 P2-6，并完成同类文案清点。未改候选，未运行产品测试。

- 2027-01-01：I18N-01-3A-REWORK-02-G2 完成[复审 06](./I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md)，对 `9204b671be80e4fd56c8e2bc817ce3f198add2b4` 建议 PASS，并发布 [QA 附录 06](./I18N-01/QA_PLAN_ADDENDUM_06.md)。未改候选，未运行产品测试。

- 2027-01-01：I18N-01-3A-REWORK-03-G2 完成[复审 07](./I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md)，对 `f6da7f9db6e2a9b1cca56b235030c23366a1be0a` 建议返工（三处译词误导）。未编写附录 07，未改候选，未运行产品测试。

- 2027-01-02：I18N-01-3A-REWORK-04-G2 完成[复审 08](./I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md)，对 `94da9cda913b1f66941adf2464fd6c12a5009c50` 建议 PASS，并发布 [QA 附录 07](./I18N-01/QA_PLAN_ADDENDUM_07.md)。未改候选，未运行产品测试。

## 12. Reading Order and Authoritative Sources

本文件 → [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md) → [`PM_TO_DESIGN.md`](../bus/PM_TO_DESIGN.md) / [`DESIGN_TO_PM.md`](../bus/DESIGN_TO_PM.md) → [`PM_WINDOW_HANDOFF.md`](./PM_WINDOW_HANDOFF.md)（只读）→ [`DECISION_BOARD.md`](../DECISION_BOARD.md)（只读）→ [`INDEX.md`](./INDEX.md) → 当前模块的冻结设计、OSS 评审与 QA 计划。
