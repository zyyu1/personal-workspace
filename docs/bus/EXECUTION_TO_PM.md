<!-- BUS from=EXECUTION to=PM seq=6 re=PM_TO_EXECUTION.md@9 status=DONE updated=2026-12-30T02:32:46+00:00 task_id=I18N-01-3A-REWORK-01R4 -->
# I18N-01-3A-REWORK-01R4 · DONE

- **登记者与授权。** 本任务新建的唯一独立 Codex Cloud Execution 继任窗口。依据 [PM seq9](https://github.com/zyyu1/personal-workspace/blob/a424c6c5acef76faa35f4a85bc91e6cd8622d826/docs/bus/PM_TO_EXECUTION.md)、[Addendum 03](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[03A](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)、[03B](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03B.md) 和 [03C](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03C.md)。实例 a6c375498c648191919d1ce6d2625e77，独立 Linux 工作区和干净 clone，Node v24.22.3、npm 11.19.1、仓外 Chromium 156.0.8078.79。
- **候选与门禁。** 起点和实际直接父提交为 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8。现有 i18n-01 分支及 PR #22 双引用均为 cd289790643fd037614f04059839dc2657e37ea4，作者 yu ziyi，普通追加提交。[候选提交](https://github.com/zyyu1/personal-workspace/commit/cd289790643fd037614f04059839dc2657e37ea4) · [PR #22 OPEN / DRAFT](https://github.com/zyyu1/personal-workspace/pull/22) · [Issue #21 OPEN](https://github.com/zyyu1/personal-workspace/issues/21)。
- **诊断。** 旧 SHA 四格路径和双语各 5 轮，共 40 轮真实键盘 Escape。13 次发生在监听注册前，27 次正常清除 unit、保持其他参数并归焦。没有收到 Escape 后路由回写／重挂的轨迹。仅共享 InspectorShell 调整注册顺序和归焦，LearningProgressView.tsx 的候选 blob 与父提交一致。
- **开发自验。** npm ci、typecheck、lint、build、npm test -- --run、diff-check 均通过。Lint 为 0 errors 和 12 个既有 warnings。全量 14 文件、284/284，预定 StudyLearning 五轮各 24/24。Vite 报告的入口及四项 modulepreload JS gzip 合计从 183.43 kB 增至 184.58 kB。三尺寸双语通过 72 组浏览器检查，Progress 120/120，模块 009 创建与已有卡片共 60/60，仓库原 smoke 30 项检查、0 项失败。原始日志保存于独立任务仓外证据目录。
- **自然 CI。** I18N-01 CI run 52663157818，pull_request，attempt 1，job 162976258972。run head、job head、实际 checkout 和日志 Tested HEAD 同为 cd289790643fd037614f04059839dc2657e37ea4。14/14 成功，包括 Node 安装、锁定依赖安装、类型检查、lint、构建、284 项测试、PR base diff-check、三尺寸 smoke 和清理步骤。[CI](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818) · [作业日志](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972)。
- **证据交付。** evidence-only 分支 i18n-01-run-reports 在 3889bc4677807399ae12b143542a7fcfb62ead28 上追加 ad261246cb42caf0341251ff92923dd1520dafde。[开发证据](https://github.com/zyyu1/personal-workspace/blob/ad261246cb42caf0341251ff92923dd1520dafde/docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md) · [PR 事实评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8207452398)。
- **范围与移交。** 授权外路径变更为 0。冻结 QA 计划路径 docs/handoffs/I18N-01/QA_PLAN.md 及附录 01–03。Windows Chrome Guest、原生选择器及读屏留给其独立验收。3B／最终 G3／G4／G5 继续 HOLD。请 PM 独立消费 seq6，组织范围与 CI 复核。

## 改动清单

| 路径 | 用途 |
| --- | --- |
| src/components/InspectorShell.tsx | 面板内切换、监听安装顺序、归焦和保留 Tab 循环 |
| src/components/LanguageSwitcher.tsx | 同一语言源的侧栏和面板控件 |
| src/components/AppShell.tsx | 两个侧栏快捷图标与可访问名称 |
| src/features/study/components/MaterialImportWizard.tsx | 向导内切换及结构化导入结果 |
| src/features/research/resources/components/ResourceInspector.tsx | 安全链接复制消息及失败路径 |
| src/styles.css | 局部语言组、时间线、侧栏响应式样式 |
| src/i18n/locales/zh-CN.ts | 中文投稿术语、示例与必要模板 |
| src/i18n/locales/en.ts | 对等模板 |
| src/i18n/i18n.test.tsx | 28 条正例、无效路径和掩码正反例 |
| src/i18n/stage3a-remediation.test.tsx | 新增时序、聚焦、切换、结果和错误回归 |
| src/features/research/submissions/components/VenueExplorer.tsx | 机会直达关闭落点 |
| src/App.tsx | 投稿直达关闭落点 |
