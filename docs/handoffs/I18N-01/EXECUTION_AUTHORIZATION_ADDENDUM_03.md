# I18N-01 — Execution Authorization Addendum 03（阶段 3A 缺陷返修授权）

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **Task ID：** `I18N-01-3A-REWORK-01`
- **Authorization Basis：** 用户 2026-12-29 23:55:57 委托（推荐方案不改冻结条款即直接采用并派单）；Design 技术方案 [`I18N-01_STAGE3A_REMEDIATION_DESIGN.md`](./I18N-01_STAGE3A_REMEDIATION_DESIGN.md)（`main@c0f0b45`）；阶段 3A 独立 QA 报告 `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`（10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED，5 P2，0 P0/P1）。
- **Amends（不覆盖原文）：** [`EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md)、[`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_02.md)
- **Target PR / Branch / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01` → `main`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Sole Rework Start Anchor（首次 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 必须一致）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（历史起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **Gate Boundary：** 阶段 3B、最终 G3、G4 验收与 G5 合并继续严格 **HOLD**；不改 20 行冻结矩阵门槛，不合并。

## 1. PM 审校裁定与采纳范围

PM 已完成对 Design 返修方案 `I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（§0–§6）的逐条审校，正式采纳以下全部技术决定（均不改变 `DESIGN_APPROVED.md` 任何冻结条款）：

1. **P2-1（行 2、15）：采纳 Design §1 推荐方案 A + 深链关闭安全回退：**
   - 保留侧栏底部原语言切换器与 `InspectorShell` 现有 Tab 双向循环（零破坏 007–009 键盘与聚焦契约）；
   - 在 `InspectorShell` sticky header 原关闭按钮之后内嵌紧凑版 `LanguageSwitcher`（组名“详情语言 / Inspector language”，可访问名称以可见文本开头并附本地化上下文，使用同一 `pws.locale` 与 `core.subscribe/getLocale` 的 `useSyncExternalStore` 兼容无 Provider 的旧单测），并在 007 `MaterialImportWizard` 关闭键后同样提供内部入口（组名“导入语言 / Import language”）；
   - **PM 明确批准 §1 深链关闭最小导航补充：** 仅对“路径直达且无可归还触发器”的两种情形——`VenueExplorer` 机会深链关闭 `replace` 到 `/research/venues`，`SubmissionDeepLinkPage` 依有效 `target.projectId` 返回对应项目 `submissions`（映射缺失回到 `/research/venues`，不猜项目、不跳外站、不用 `history.length` 推断同源）；已知站内来源保留原返回行为，落点聚焦可见对应条目或页面标题；普通查询选择、`closeRun` 与 Study 路由保持原语义。
2. **P2-4（行 15、20，关联行 17 CI attempt 1）：按 Design §2 执行诊断与修复：**
   - 先在旧 SHA `cd95f29` 以仓库外探针记录单调时间轴轨迹（区分无关闭请求、未提交与重开）；
   - 在 `InspectorShell` 使用有序 `useLayoutEffect`：提交后刷新 `onCloseRef` 与 `returnFocusTo`（移除 render 期写 ref），**先注册 `window` keydown 监听，再聚焦原关闭按钮，均在首次绘制前完成**；仅最上层可交互面板处理未消费 Escape，卸载清理先解绑再安全归焦，正确应对 StrictMode；禁止用延时、循环 focus、拉长 `waitFor` 或补发 Escape 掩盖失败；
   - **有条件允许修改 `LearningProgressView.tsx`：** 仅当修改前轨迹证实监听已收到 Escape 但路由选择仍回写或未清除 `unit` 时方可修改（保留 `unit` 查询参数为唯一选中来源，附修改前后轨迹；禁止引入第二长期状态或改 `WorkspaceResumeService`）。
3. **P2-2（行 3、20）：按 Design §3 消除状态缓存译文：**
   - `MaterialImportWizard.tsx` 的 `result` 改为局部判别联合（空 / `{kind:'linked', title}` / `{kind:'manifest', status, indexed, issues}`），仅在渲染 `role="status"` 时翻译，`onImported` 触发时机不变；
   - 同步修复同类命中 `ResourceInspector.tsx` 的 `copySafe`（改为结构化 `copied` 原始 link 与普通 `raw` 消息，不扩大剪贴板权限、不重复复制、拒绝/不可用不报成功）。
4. **P2-3（行 14）：按 Design §4 修复两处响应式布局：**
   - 390px 时间线（仅用 `.timeline-module` 作用域 CSS，不改 `ResearchTimeline.tsx` 业务代码，禁止全局 `overflow-x: hidden` / 裁切 / 缩放）：保证 `390×844` DPR 1 下根元素 `scrollWidth <= clientWidth`，里程碑标题输入与日期控件无溢出截断，桌面 `.stage-roadmap` 局部横滚不变；
   - 1024px 侧栏（`AppShell.tsx` + `styles.css`）：`768–1279px` 两语共用单列规则，去快捷区多余横向留白，复用现有 `lucide-react` 两个不同图标（如 `Compass` 与 `Send`，`aria-hidden`），保留完整本地化 `aria-label`/`title`、至少 `44×44` 点击区与键盘可见标签提示，两个按钮与图标边界严格在 sidebar rect 内；宽栏恢复完整标签。
5. **P2-5（行 5、12）：按 Design §5 修正术语与扫描器可信度：**
   - 中文词典将 `Track` 统一译为 **“投稿方向”** 并同步更新 §5 表格全部 6 处相关译值（保留 `Main Track`、`Regular Articles` 等演示数据原值，不改 `time tracking` 等动词）；同步将标签占位符 `evaluation, robotics` 改为 `评估, 机器人`（保留 ASCII 逗号），将 `Uses one Module 008…` 说明译为“模块 008”；
   - 修正 `src/i18n/i18n.test.tsx` 编号 8、10、11、12 为真实产品路由 `?tab=runs`、`?tab=results`、`?tab=artifacts`、`?tab=notes`（逐条校验路由特有内容与无错误页），并单列 1 条 `/results` 负例断言无效路径错误页（不计入 28 条）；
   - 从扫描器豁免中移除 `Track` / `track`，收紧演示数据与 token 掩码（禁止仅因数字或 `_./-` 整段跳过），新增应命中负例与同名用户数据正例测试。

## 2. 本轮精确允许修改的文件白名单（仅限 `i18n-01` 分支）

| 路径 | 唯一允许用途 | 授权级别 |
| --- | --- | --- |
| `src/components/InspectorShell.tsx` | §1 面板语言入口、§2 有序 `useLayoutEffect` 监听/归焦 | **直接授权** |
| `src/components/LanguageSwitcher.tsx` | 同一双语纯视图、上下文名称、无 Provider 测试兼容 | **直接授权** |
| `src/components/AppShell.tsx` | §4 收窄侧栏两快捷入口图标与可访问名称 | **直接授权** |
| `src/features/study/components/MaterialImportWizard.tsx` | 结构化结果、渲染期翻译、向导内语言控件 | **直接授权** |
| `src/features/research/resources/components/ResourceInspector.tsx` | 仅安全链接消息及同一消息槽类型适配 | **直接授权** |
| `src/styles.css` | 面板/向导语言组、时间线、快捷栏局部样式 | **直接授权** |
| `src/i18n/locales/zh-CN.ts`、`src/i18n/locales/en.ts` | §1、§3、§5 必要 UI 模板与对等键，英语原键语义不变 | **直接授权** |
| `src/i18n/i18n.test.tsx` | 校正 URL（8、10–12）、收紧扫描及追加回归，不减原断言 | **直接授权** |
| `src/i18n/stage3a-remediation.test.tsx`（新增） | §1–§5 确定性组件与集成回归（含安装顺序合成用例） | **直接授权** |
| `src/features/research/submissions/components/VenueExplorer.tsx`、`src/App.tsx` | **PM 已批准 §1 深链关闭安全落点**（仅限机会直达与 `SubmissionDeepLinkPage` 无归还触发器关闭及归焦） | **直接授权（仅限该用途）** |
| `src/features/study/components/LearningProgressView.tsx` | **条件授权：** 仅当旧 SHA 轨迹证实监听已收到 Escape 但路由选择仍回写时，须附修改前后轨迹 | **条件授权** |

- **证据分支（`i18n-01-run-reports`）：** 追加新文件 `docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md`（普通提交，作者 `yu ziyi`，严禁覆盖任何历史报告）。
- **执行环境：** **独立 Codex Cloud Linux（Node 24）容器会话**（独立 clone，作者 `yu ziyi`，禁止复用 QA 会话/工作区）。

## 3. 严禁事项

- 严禁修改：原有 12 个测试文件、`src/setupTests.ts`、`tools/ci/module-009-browser-smoke.mjs`、`.github/workflows/**`、`package.json`、lockfile、Vite/TS 构建配置、`src/data/persistence/**`、schema/types/迁移/种子/服务、`CourseWorkspace.tsx`、`WorkspaceResumeService.ts`、`ResearchTimeline.tsx`、`examDates.ts`、`deadlineTime.ts`、同步词典加载方式及任何冻结/历史文档。
- 严禁将调试探针提交进候选分支；严禁合并 `main` 进 `i18n-01`、force push、重写历史；**若新 exact-head CI 失败，严禁自行复跑求绿，立即 `status=STOP` 保留完整日志回流 PM**。
- 严禁代写独立 QA verdict、宣称 G2/G3 通过、转 PR Ready、合并 PR #22 或关闭 Issue #21；严禁自动关闭 WSL 或改用户系统。

## 4. 退出与交付要求（须满足 Design §6 全部退出项）

1. 本地 Node 24 干净环境执行并记录完整原始输出与耗时：`npm ci`、`npm run typecheck`、`npm run lint`（0 errors / 仅既有 12 warnings）、`npm run build`（复算入口与 `modulepreload` JS gzip 对比 `133.66` / `183.43`）、原样 `npm test -- --run`、`git diff --check`、预固定 5 轮 `npx vitest run src/features/study/StudyLearning.test.tsx`（附逐轮原始结果与耗时）。
2. 仓库外无头 Chromium 自动化核验 §1–§5（1440×900 / 1024×768 / 390×844 双语，Progress 两入口 × 两时机每格至少 5 轮、009 各尺寸 5 轮创建与卡片回归、真实键盘 Tab/Space/Enter/Escape、布局数值；云端严禁标 `[HOST-AGENT]` Windows 标签）。
3. 推送普通提交至 `i18n-01`（作者 `yu ziyi`），确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success`（失败立即 STOP，不擅自复跑）。
4. 在 `i18n-01-run-reports` 追加 `docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md`，并在 PR #22 发表事实评论；最后覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=4 re=PM_TO_EXECUTION.md@5 status=DONE task_id=I18N-01-3A-REWORK-01`，提交 `bus(execution): seq 4 I18N-01-3A-REWORK-01` 到 `main`），随后 **STOP**。
