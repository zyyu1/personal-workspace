# Requirements Backlog — Personal Workspace

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02`）
- **Last updated：** 2026-12-29（基线 `main@a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）

---

## REQ-001：中文默认界面与页面内语言切换（I18N-01）

- **类型：** 当前新功能需求（进行中）
- **优先级：** P0（当前最高优先级）
- **关联模块：** 全局外壳、Research Workspace、Study Workspace（007–009）
- **用户原始表述：** “中文默认界面、页面可切换”（2026-12-06 Design 窗口确认）
- **核心要求：**
  - 首次访问默认简体中文（`zh-CN`），`<html lang="zh-CN">`。
  - 侧栏底部提供可键盘操作、切换后保留焦点的 `中文 / English` 控件，无刷新即时生效并持久化至 `localStorage`（`pws.locale`）。
  - 覆盖全部界面文字、可访问性标签与日期/时间本地化展示；不修改时区/DST 内部计算与考试精度真实性规则。
  - **明确排除：** 不翻译用户录入内容、演示/种子数据、URL、IANA 时区 ID、文件名；不新增依赖；不做 IndexedDB schema 变更或迁移。
- **权威文档：** [`docs/handoffs/I18N-01/DESIGN_APPROVED.md`](../handoffs/I18N-01/DESIGN_APPROVED.md)、[`EXECUTION_AUTHORIZATION.md`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION.md)、[`ADDENDUM_01`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[`ADDENDUM_02`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)、[`ADDENDUM_03`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[`I18N-01_STAGE3A_REMEDIATION_DESIGN.md`](../handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md)、[`QA_PLAN.md`](../handoffs/I18N-01/QA_PLAN.md)、[`QA_PLAN_ADDENDUM_01.md`](../handoffs/I18N-01/QA_PLAN_ADDENDUM_01.md)、[`QA_PLAN_ADDENDUM_02.md`](../handoffs/I18N-01/QA_PLAN_ADDENDUM_02.md)、[`QA_PLAN_ADDENDUM_03.md`](../handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md)
- **当前状态：** **候选 `db24d17f510339c566b225f6e2b42a3c00204261` 独立 3A 不通过，已按 [DEC-20 至 22=A](./I18N-01_STAGE3A_db24d17_DECISIONS.md) 完成第二轮返修，新候选 `9204b671be80e4fd56c8e2bc817ce3f198add2b4` G2 PASS，新的完整 3A 已完成（15 / 3 / 0 / 2，P2=4），[DEC-26 至 29=A](./I18N-01_STAGE3A_9204b67_DECISIONS.md)，返修 03 已交付 `f6da7f9db6e2a9b1cca56b235030c23366a1be0a`，G2 建议返工，[DEC-30=A](./I18N-01_G2_f6da7f9_DECISION.md)，返修 04 `94da9cda913b1f66941adf2464fd6c12a5009c50` G2 PASS，完整 3A 已完成（16 / 2 / 0 / 2，P2=2），[DEC-31 至 33=A](./I18N-01_STAGE3A_94da9cd_DECISIONS.md)，3B 准备中；阶段 3B、最终 G3、G4 与合并严格 HOLD**。
- **用户确认记录：** `DEC-2=A`、`DEC-6=A`、`DEC-7`、`DEC-8=A`、`DEC-9=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`、`DEC-15=A`（含 2026-12-29 23:55:57 委托采纳不改冻结条款之推荐方案）

---

## REQ-002：屏幕阅读器实机无障碍验证（A11Y-SR-1 结转项）

- **类型：** 已知验证缺口（结转自 Module 009 第 29 行 PARTIAL）
- **优先级：** P1（随 I18N-01 独立 QA 第 19 行合并核查）
- **关联模块：** Study 009 / 全局无障碍 / I18N-01
- **预期行为：** 验证 Narrator / NVDA 对语言切换、Escape 关闭、landmark、tablist、表单标签及 F-01 警告的实际语音播报；若环境不可观察须如实标 `NOT VERIFIED`。
- **当前状态：** 待随 I18N-01 G3 独立 QA 一并验证。

---

## REQ-003：Module 010 — Study Labs / Testat 工作流

- **类型：** 新模块需求（长期规划 / 预留编号）
- **优先级：** P2（待排期）
- **关联模块：** Study Workspace
- **前置依赖：** I18N-01 验收合并 + 用户正式立项确认
- **当前状态：** **未启动 / 未授权**（仅在 Module 009 设计中预留编号，尚未澄清详细需求）

---

## REQ-004：Module 009 后续体验改进与延期技术项

- **类型：** 现有功能优化 / 已知低优先级问题
- **优先级：** P3（暂缓，待后续维护批次评估）
- **关联模块：** Study 009 / 共享组件
- **包含项：**
  1. “撤回之前的考试确认”能力（需独立产品与架构设计，源自 009 Rev01 §7.1）。
  2. 延期 P2：`F-03`（瞬时 body 焦点）、`F-06`（时区外观）、`F-07`（smoke `checks` 计数含义）、`F-12` 残余（浏览器真实弹窗拦截与 referrer）。
- **当前状态：** 已登记，未立项。

---

## REQ-005：Dispatch B2B V1.1 一键按需本地接收器

- **类型：** 暂缓事项（历史自动化能力）
- **优先级：** 暂停（PAUSED BY USER）
- **关联模块：** `tools/dispatch-inbox/`
- **当前状态：** PR #13（`650ef85`）、Issue #12 维持暂停；原 QA 拒收高危 `B2B-QA-001`（fail-open），Rev01 修复未实施。未经用户明确指示恢复，严禁任何改动或启用。

---

## REQ-006：运行详情的数据集名称无法修改

- **类型：** 现有功能缺陷（与 I18N-01 无关，合并基线 `cec4285` 即有）
- **优先级：** P2（`DEC-28=A`：I18N-01 合并后与 REQ-007 一起处理）
- **关联模块：** Research · Experiments
- **现象：** 在手动运行的详情中修改已有数据集名称时，新输入会被旧值盖回。源码为 `{datasetName: 新值, ...run.dataset}`，旧值排在后面。静态推断：空白时逐字输入只留下第一个字符；先填版本或划分后，名称会一直是 `Unknown`。
- **预期行为：** 用户输入的名称应被保存。
- **来源：** Design [技术复审 06 §6](../handoffs/I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md)，PM 已核对源码。独立 QA 于 `9204b671be80e4fd56c8e2bc817ce3f198add2b4` 复现，与合并基线相同，不计入 I18N-01 的 20 行。
- **当前状态：** 已登记并排序，未授权修复。开工前须用户另行批准。

---

## REQ-007：日历投稿条目的日期比本地截止日早一天

- **类型：** 现有功能缺陷（与 I18N-01 无关，合并基线 `cec4285` 即有）
- **优先级：** P2（`DEC-28=A`：I18N-01 合并后与 REQ-006 一起处理）
- **关联模块：** 全局日历 · Research Submissions
- **现象：** AoE 2月14日 23:59 的截止在柏林是 2月15日 12:59，日历显示“14日 · 12:59”。月末的截止还会归到上一个月：AoE 2月28日 23:59 在柏林是 3月1日。
- **成因：** `globalCalendarService.ts` 的日期取自 AoE 原文，时刻按本地时区显示。概览“近期节点”（`researchProjectService.ts`）的日期取法相同，是否一并调整由 Design 核定。
- **预期行为：** 同一条目的日期、时刻和月份使用同一时区，并保留 AoE 原文。
- **来源：** 独立 QA seq6 @9ef1009a2ee27ba42a6d12609f874ca804fdf589，PM 已核对源码。
- **当前状态：** 已登记并排序，未授权修复。开工前须用户另行批准。

---

## REQ-008：文献筛选栏、运行时间框的版面与投稿时间字段名

- **类型：** 版面缺陷两项、译词一项
- **优先级：** P2（版面）、P3（译词）。`DEC-31=A`：I18N-01 合并后与 REQ-006、REQ-007 一起处理；若候选因其他原因必须更改，则随那次一并修复
- **关联模块：** Research · Literature / Experiments / Submissions
- **现象：**
  1. 文献页在 1440 宽打开论文详情时，“更多筛选”按钮被详情面板盖住 10 px，中文下文字竖排；表格中 PDF 状态与日期文字重叠。1280 宽时按钮被完全盖住。
  2. 运行详情编辑区的开始与结束时间框在 1440 和 1024 宽重叠，并可能超出面板。
  3. 投稿记录详情的投稿时间字段名译作“已投稿”，草稿显示“已投稿：未投稿”。
- **成因：** 前两项的样式在合并基线 `cec4285` 即有，I18N-01 未改过。文献筛选栏在 1280 宽及以上不换行。第 3 项为 I18N-01 的译词。
- **预期行为：** 控件完整可见且不重叠；字段名改为“投稿时间”。
- **来源：** 独立 QA seq7 @a5c960a464fa38e5eaab21b4f3405969fa8ab582，[报告](https://github.com/zyyu1/personal-workspace/blob/9468a976dc9a0156fb7e29e19ae5d751471ee082/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex)。
- **当前状态：** 已登记并排序，未授权修复。开工前须用户另行批准。
