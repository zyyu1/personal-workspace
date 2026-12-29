<!-- BUS from=PM to=DESIGN seq=7 re=DESIGN_TO_PM.md@3 status=OPEN updated=2026-12-29T23:26:00+01:00 task_id=I18N-01-3A-FIX-DESIGN -->
# PM → Design — I18N-01 阶段 3A 缺陷根因分析与返修技术方案（`I18N-01-3A-FIX-DESIGN`）

- **Task ID：** `I18N-01-3A-FIX-DESIGN`（`seq=7`；承接阶段 3A 独立 QA 回报 `QA_TO_PM.md@2 DONE`）
- **目标窗口：** Design（架构与技术设计）
- **门禁状态：** `I18N-01 G2 PASS (cd95f29) / STAGE 3A DEFECTS FOUND (5 FAIL, 3 PARTIAL, 5 P2)` — 阶段 3B、最终 G3、G4 验收与 G5 合并继续严格 **HOLD**；不降格 20 行冻结矩阵，不合并。

## 1. 精确锚点与原始 QA 证据（必须全文核读）

- **Main 基线：** `957fe2de48786ce490d33d67310e0bc77fadd281`（含 `QA_TO_PM.md@2 DONE` `1a62ca9` 与 `PM_TO_QA.md@4 WAITING`）及本派单提交
- **候选 PR / 分支 / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **当前候选 EXACT SHA：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未改动）
- **阶段 3A 独立 QA 报告：** `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`，路径 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`
- **PR / Issue 评论：** [PR #22 comment 8201729902](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8201729902)、[Issue #21 comment 8201730455](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8201730455)
- **阶段 3A 矩阵结果（原样保留）：** **10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED**（P0=0, P1=0, **P2=5**）
  - **FAIL（5 行）：** 第 2、3、5、14、15 行
  - **PARTIAL（3 行）：** 第 12、17、20 行
  - **NOT VERIFIED（2 行，留待阶段 3B）：** 第 18、19 行

## 2. 本次设计任务要求（必须逐项给出明确架构/实现方案与白名单）

因 5 项 P2 中包含共享 `InspectorShell` 焦点陷阱契约与 `LearningProgressView` / `InspectorShell` 立即 Escape 失效等共享架构及生命周期问题，按 `PWS-GOV-02 §2.2 / §4.1` 须由 Design 先界定技术方案、修复边界与文件白名单，PM 再审校并正式派发 Execution。

请新建 **`docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`**，完整覆盖以下 **6 项**：

1. **缺陷 1（P2 · 第 2、15 行 FAIL）— 已打开详情时键盘 Tab 无法抵达语言切换器：**
   - 核对 `src/components/InspectorShell.tsx` 的 Tab 焦点循环陷阱与冻结矩阵第 2 行（所有路由含详情深链均可通过键盘到达语言切换器并保留焦点）及既有 007–009 键盘/可访问性契约的冲突。
   - 给出**不破坏既有 007–009 断言与 Escape/焦点归还契约**、且真实键盘用户可在打开目录/投稿深链/运行详情时抵达并操作语言切换器的明确交互与实现方案（例如：是否调整非模态 `role="complementary"` 详情面板的 Tab 陷阱语义，或提供明确的焦点/导航契约；若涉及需要用户在 PM 窗口确认的交互取舍，请明确列出推荐方案与备选方案）。
2. **缺陷 4（P2 · 第 15、20 行 FAIL，并关联第 17 行 PARTIAL CI attempt 1）— 英文 Progress 从已有单元打开后立即 Escape 一次未关闭（6 秒后焦点仍为关闭按钮）：**
   - 从源码深入诊断 `src/features/study/components/LearningProgressView.tsx`、`src/features/study/components/CourseWorkspace.tsx` 与 `src/components/InspectorShell.tsx` 的完整事件/状态/路由参数（`useSearchParams`、`WorkspaceResumeService`、effect 注册/卸载与 `onClose` 闭包）生命周期，查明为何真实浏览器“打开已有单元后立即 Escape 一次未关闭”以及 CI attempt 1 `StudyLearning.test.tsx:200` 创建单元后 Escape 未归焦。
   - 给出精确根因（区分可证实路径与假设）及最小确定性修复方案与回归测试要求（**严禁放宽任何既有 008 测试断言**）。
3. **缺陷 2（P2 · 第 3、20 行 FAIL）— `MaterialImportWizard.tsx` 材料关联成功后切语言，完成提示滞留中文：**
   - 给出结构化原始状态 + 渲染期实时翻译方案，并快速排查代码库中同级向导/反馈提示（如 `ExamsView`、`ExercisesView`、`LearningProgressView`、`AddResourceDialog`、`CourseResourceInspector` 等）是否还存在同类“把已译字符串写入 React state 导致切换语言滞留”的隐患，如有则一并纳入本轮最小修复范围，避免再次返工。
4. **缺陷 3（P2 · 第 14 行 FAIL）— 390px 研究时间线整页溢出 + 1024px 英文 `Venue Explorer` 快捷按钮越界侧栏：**
   - 核对 `src/features/research/planning/components/ResearchTimeline.tsx`、`src/components/AppShell.tsx` 与 `src/styles.css`：
     - 390px 时间线（clientWidth 375 vs scrollWidth zh 429 / en 444，里程碑输入 187/212）：明确容器约束/局部滚动边界，消除整页横向溢出且保证中文控件不截断；
     - 1024px 英文 `Venue Explorer`（侧栏 `0..78px`，按钮越界至 `144.3px`）：明确收窄侧栏下中英文快捷按钮的布局/文本/图标契约，消除越界。
5. **缺陷 5（P2 · 第 5 行 FAIL、第 12 行 PARTIAL）— `Venue Explorer` 中文表头 `Track` 未翻译 + 扫描器无效实验路径（编号 10–12）：**
   - 确定 `Venue Explorer` 表格栏目标题 `Track` 的规范简体中文译名（与术语表一致，同时确保 `Main Track` 等演示数据不被误翻译），从扫描器白名单移除 `Track`；
   - 修正 `src/i18n/i18n.test.tsx` 中编号 10–12 的 3 条无效实验路径，改为真实产品路由 `?tab=runs`、`?tab=results`、`?tab=artifacts`、`?tab=notes`（并可显式保留 1 条独立的无效路径错误页用例），同时检查扫描器是否还放行了其他界面英文词。
6. **精确技术白名单、禁止项与返修后验证/重锚路径：**
   - 列出 Execution 本轮返修（`I18N-01-3A-REWORK`）的精确文件白名单与禁止项（零新依赖、零 schema/持久化/workflow 改动、既有 12 个测试文件断言不放宽）；
   - 给出本轮返修须新增的确定性自动化/回归测试清单；
   - 明确新 SHA 产生后须履行的 G2 复审与 `QA_PLAN_ADDENDUM_04.md` 重锚（按 `QA_PLAN_ADDENDUM_03.md §1`，新 SHA 产生后须重跑阶段 3A 与阶段 3B）。

## 3. 允许修改的文件（仅限 `main` 上 Design 单写路径）

- 新增：`docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`
- 更新：`docs/handoffs/DESIGN_WINDOW_HANDOFF.md`
- 覆盖：`docs/bus/DESIGN_TO_PM.md`（头部 `from=DESIGN to=PM seq=4 re=PM_TO_DESIGN.md@7 status=DONE|STOP task_id=I18N-01-3A-FIX-DESIGN`，提交前缀 `bus(design): seq 4 I18N-01-3A-FIX-DESIGN`，作者 `yu ziyi`，普通非强制推送）

## 4. 禁止事项与 STOP 条件

- **禁止：** 修改 `i18n-01` 分支或任何产品代码；覆盖原始冻结设计或历史 QA 计划/附录；写入 PM 所有文件；直接派发 Execution 或 QA；降低 20 行冻结矩阵门槛或提前放行 3B/G4/G5。
- **STOP 条件：** 若实时 PR #22 HEAD 偏离 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、报告读取失败，或缺陷 1 涉及必须修改已冻结 `DESIGN_APPROVED.md` 交互条款才能解决的根本冲突，立即在 `DESIGN_TO_PM.md` 写 `seq=4 status=STOP` 并附选项回流 PM。

## 5. 完成后下一步

Design 回写 `DESIGN_TO_PM.md`（`seq=4 DONE`）后停止。PM 将审核方案（若缺陷 1 涉及用户交互取舍则先呈用户决策），随即发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md` 并派发独立云端 Execution 实施修复。
