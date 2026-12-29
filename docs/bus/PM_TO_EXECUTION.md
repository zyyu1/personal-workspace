<!-- BUS from=PM to=EXECUTION seq=5 re=EXECUTION_TO_PM.md@3 status=OPEN updated=2026-12-29T23:59:30+01:00 task_id=I18N-01-3A-REWORK-01 -->
# PM → Execution — I18N-01 阶段 3A 五项 P2 缺陷返修（`I18N-01-3A-REWORK-01`）

- **Task ID：** `I18N-01-3A-REWORK-01`（`seq=5`；承接阶段 3A 独立 QA 报告 `3889bc46` 与 Design 返修设计 `I18N-01-3A-FIX-DESIGN`）
- **目标窗口：** **独立 Codex Cloud Linux（Node 24）Execution 容器会话**（独立 clone，作者 `yu ziyi`，严禁复用 QA 会话/工作区）
- **授权来源：** 用户 2026-12-29 23:55:57 委托（不改冻结条款即采纳推荐方案 A）+ PM 正式授权 [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)（`main@a6ccc880f8314475404052163adbc73779c7c5b1`）+ Design 技术方案 [`docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`](../handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md)（`main@c0f0b45`）
- **当前门禁：** `I18N-01 STAGE 3A REMEDIATION`（唯一活动重负载任务；阶段 3B、最终 G3、G4 与合并继续严格 **HOLD**）

## 1. 精确锚点（预检不符立即 STOP）

- **Main 授权基线：** `a6ccc880f8314475404052163adbc73779c7c5b1`（含 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md`）及本派单提交
- **工作分支 / PR / Issue：** 现有分支 `i18n-01`、[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（保持 OPEN / DRAFT）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（保持 OPEN）
- **本次返修唯一起点（首次 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 必须一致）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（历史原起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **提交规则：** 在 `i18n-01` 上普通追加提交（作者 `yu ziyi`）；**严禁** force push、rebase、`reset --hard` 或将 `main` 合并进 `i18n-01`。

## 2. 权威文件（必须完整合读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）与 `docs/windows/EXECUTION_WINDOW_START.md`
2. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md`（**本轮主授权**）
3. `docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（**§1–§6 全部技术细节**）
4. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`ADDENDUM_01`、`ADDENDUM_02`
5. 阶段 3A 原始 QA 报告（定位缺陷）：`i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28:docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`
6. **冻结 QA 计划路径（仅抄路径，不执行独立 QA）：** `docs/handoffs/I18N-01/QA_PLAN.md`（及附录 01–03；新 SHA 后续由 Design 另发附录 04 重锚）

## 3. 详细返修任务（逐条按 Design §1–§5 与 Addendum 03 §1 执行）

1. **P2-1（行 2、15）— 方案 A 面板/向导内语言切换 + 深链关闭落点：**
   - 保留侧栏底部切换器与 `InspectorShell` 现有 Tab 循环；在 `InspectorShell` sticky header 原关闭按钮后嵌入紧凑版 `LanguageSwitcher`（组名“详情语言 / Inspector language”，以可见文本开头的可访问名称，使用 `core.subscribe/getLocale` 的 `useSyncExternalStore` 兼容无 Provider 旧单测）；在 007 `MaterialImportWizard` 关闭键后同样提供内部入口（组名“导入语言 / Import language”）；
   - PM 已批准 §1 深链关闭安全落点（`VenueExplorer.tsx`、`App.tsx`）：仅对“路径直达且无可归还触发器”情形，机会深链关闭 `replace` 到 `/research/venues`，`SubmissionDeepLinkPage` 依有效 `target.projectId` 返回对应项目 `submissions`（缺失回 `/research/venues`，不猜项目、不跳外站、不用 `history.length` 推断同源）；已知站内来源与其余路由保持原语义。
2. **P2-4（行 15、20，关联行 17）— 诊断轨迹 + 有序 `useLayoutEffect` 先注册后聚焦：**
   - 先在旧 SHA `cd95f29` 以仓库外探针记录时间轴轨迹；
   - 在 `InspectorShell` 用有序 `useLayoutEffect` 刷新 `onCloseRef`/`returnFocusTo`（移除 render 期写 ref），**先注册 `window` keydown 监听，再聚焦原关闭按钮，均在首次绘制前完成**；完善最上层面板处理、安全归焦与 StrictMode 清理；
   - 仅当修改前轨迹证实监听已收到 Escape 但路由选择仍回写/未清 `unit` 时，方可按 §2.2(3) 有条件修改 `LearningProgressView.tsx`（附修改前后轨迹）。
3. **P2-2（行 3、20）— 结构化结果消除缓存译文：**
   - 修复 `MaterialImportWizard.tsx` 的 `result`（空 / `linked` / `manifest` 判别联合，渲染期翻译，不重触发 `onImported`）；
   - 同步修复同类命中 `ResourceInspector.tsx` 的 `copySafe`（结构化 `copied` link / `raw` 消息，不扩大剪贴板权限、不重复复制）。
4. **P2-3（行 14）— 390px 时间线 + 1024px 侧栏快捷按钮：**
   - 仅以 `.timeline-module` 作用域 CSS 消除 `390×844`（DPR 1）整页横向溢出（`scrollWidth <= clientWidth`，不改 `ResearchTimeline.tsx`，禁止全局 `overflow-x: hidden` / 裁切 / 缩放）；
   - 修复 `AppShell.tsx` + `styles.css` 在 `768–1279px` 侧栏内两快捷按钮（复用现有 `lucide-react` 两不同图标，如 `Compass`/`Send`，≥ 44×44 点击区、完整本地化 `aria-label`/`title` 与键盘可见提示，严格留在 sidebar rect 内）。
5. **P2-5（行 5、12）— 投稿方向术语 + 校正实验路由 + 收紧扫描掩码：**
   - 中文词典将 `Track` 统一译为“投稿方向”并更新 §5 全部 6 处相关译值（保留 `Main Track` 等演示数据），同步将 `evaluation, robotics` 改为 `评估, 机器人`，`Uses one Module 008…` 译为“模块 008”；
   - 校正 `i18n.test.tsx` 编号 8、10、11、12 为 `?tab=runs`、`?tab=results`、`?tab=artifacts`、`?tab=notes`（校验目标标识且无错误页），并单列 1 条 `/results` 负例（不计入 28 条）；
   - 移除 `Track`/`track` 全局豁免，按 §5 收紧掩码与负例/正例测试，新增 `src/i18n/stage3a-remediation.test.tsx`。

## 4. 精确白名单与禁止项（完全同 Addendum 03 §2–§3）

- **直接授权修改（`i18n-01`）：** `src/components/InspectorShell.tsx`、`src/components/LanguageSwitcher.tsx`、`src/components/AppShell.tsx`、`src/features/study/components/MaterialImportWizard.tsx`、`src/features/research/resources/components/ResourceInspector.tsx`、`src/styles.css`、`src/i18n/locales/zh-CN.ts`、`src/i18n/locales/en.ts`、`src/i18n/i18n.test.tsx`、`src/i18n/stage3a-remediation.test.tsx`（新增）、`src/features/research/submissions/components/VenueExplorer.tsx`（仅直达机会关闭落点）、`src/App.tsx`（仅 `SubmissionDeepLinkPage` 关闭落点）。
- **条件授权修改：** `src/features/study/components/LearningProgressView.tsx`（仅当修改前轨迹证实需修选择/关闭，附前后轨迹）。
- **严禁修改：** 原 12 个测试文件、`setupTests.ts`、`module-009-browser-smoke.mjs`、`.github/workflows/**`、`package.json`、lockfile、构建配置、持久化、schema/types、迁移、种子、服务、`CourseWorkspace.tsx`、`WorkspaceResumeService.ts`、`ResearchTimeline.tsx`、时区计算、同步词典架构、冻结文档；禁止提交探针、禁止合并 `main` 进 `i18n-01`、禁止强推、禁止自行复跑失败 CI、禁止自动关 WSL/改系统、禁止代写独立 QA verdict / 转 Ready / 合并 / 关 Issue。

## 5. 验收条件、证据与回报

1. 独立 Linux Node 24 跑全套命令：`npm ci`、`typecheck`、`lint`（0 errors / 仅既有 12 warnings）、`build`（复算同口径入口+`modulepreload` JS gzip）、原样 `npm test -- --run`、`git diff --check`、预固定 5 轮 `StudyLearning.test.tsx`（附逐轮原始输出与耗时）。
2. 仓库外无头 Chromium 自动化核验 §1–§5（1440×900 / 1024×768 / 390×844 双语；Progress 两入口 × 两时机每格 ≥ 5 轮、009 各尺寸 5 轮；真实键盘输入与布局边界；严禁标 `[HOST-AGENT]` Windows 标签）。
3. 推送新普通提交至 `i18n-01`，确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success`（**若失败严禁擅自复跑，立即写 `STOP` 保留完整日志回流 PM**）。
4. 在 `i18n-01-run-reports` 追加新报告 `docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md`（不覆盖旧报告），在 PR #22 发表事实评论。
5. 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=4 re=PM_TO_EXECUTION.md@5 status=DONE task_id=I18N-01-3A-REWORK-01`，提交 `bus(execution): seq 4 I18N-01-3A-REWORK-01` 到 `main`），随后 **STOP**。

## 6. STOP 条件

若远端 `i18n-01` / PR #22 HEAD 不等于 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、需要白名单外文件、出现超出 §2 路径的并发导航问题、新 exact-head CI 失败或环境阻断，立即在 `docs/bus/EXECUTION_TO_PM.md` 写 `seq=4 status=STOP`（`re=PM_TO_EXECUTION.md@5`，`task_id=I18N-01-3A-REWORK-01`）附完整轨迹/证据回流 PM 并停止。
