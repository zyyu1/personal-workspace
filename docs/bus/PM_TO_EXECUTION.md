<!-- BUS from=PM to=EXECUTION seq=6 re=EXECUTION_TO_PM.md@3 status=OPEN updated=2026-12-30T00:27:00+01:00 task_id=I18N-01-3A-REWORK-01R2 -->
# PM → Execution — I18N-01 阶段 3A 五项 P2 返修等效容器重派（`I18N-01-3A-REWORK-01R2`）

- **Task ID：** `I18N-01-3A-REWORK-01R2`（`seq=6`；取代因平台额度耗尽系统级中止且零副作用的 `PM_TO_EXECUTION.md@5` `74473ef` / `I18N-01-3A-REWORK-01`）
- **前序中止记录（STOP-04）：** Codex Cloud 会话 `thread 6b343bf6-8c78-83eb-adb6-b0d546705066` 因平台额度限制系统级终止，无输出、无提交、`EXECUTION_TO_PM.md` 仍停在 `seq=3`、PR #22 未动（仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`）。按 `PWS-GOV-02 §5.3` 保留前序派单引用并正式发布新 `seq=6` 与新 `task_id`，原失效会话不再有效。
- **目标窗口（二选一等效隔离容器，依据 Addendum 03A）：**
  1. **全新独立对话的隔离 Antigravity Linux（Node 24）Execution 容器**（独立 VM 与独立干净 clone；严禁与 PM、Design、QA 共享会话或工作区；若预装非 Node 24 须在容器内先配置并验证 `node -v` 为 `v24.x` 且不改动仓库 `package.json`/lockfile）；或
  2. **额度恢复后的全新独立 Codex Cloud Linux（Node 24）Execution 容器**。
- **授权来源：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md) + Design [`I18N-01_STAGE3A_REMEDIATION_DESIGN.md`](../handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md)（全部门禁、白名单、证据与 CI 规则逐字不变）
- **当前门禁：** `I18N-01 STAGE 3A REMEDIATION`（唯一活动重负载任务；阶段 3B、最终 G3、G4 与合并继续严格 **HOLD**）

## 1. 精确锚点（预检不符立即 STOP）

- **工作分支 / PR / Issue：** 现有分支 `i18n-01`、[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（保持 OPEN / DRAFT）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（保持 OPEN）
- **本次返修唯一起点（首次 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 必须一致）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（原起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **提交规则：** 在 `i18n-01` 上普通追加提交（作者 `yu ziyi`）；**严禁** force push、rebase、`reset --hard` 或将 `main` 合并进 `i18n-01`。

## 2. 权威文件（必须完整合读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）与 `docs/windows/EXECUTION_WINDOW_START.md`
2. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md` 与 `EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`（**本轮主授权**）
3. `docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（**§1–§6 全部技术细节**）
4. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`ADDENDUM_01`、`ADDENDUM_02`
5. 阶段 3A 原始 QA 报告：`i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28:docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`
6. **冻结 QA 计划路径（仅抄路径，不执行独立 QA）：** `docs/handoffs/I18N-01/QA_PLAN.md`（及附录 01–03；新 SHA 后续由 Design 另发附录 04 重锚）

## 3. 详细返修任务与白名单（逐字同 Addendum 03 §1–§3）

- **5 项 P2 返修：** ① 方案 A 面板/向导内语言切换 + 深链关闭安全落点（`VenueExplorer.tsx`、`App.tsx`）；② 先在旧 SHA `cd95f29` 仓库外探针记录 Progress Escape 轨迹，`InspectorShell` 改有序 `useLayoutEffect` 先注册后聚焦（`LearningProgressView.tsx` 仅在轨迹证实监听收到 Escape 但路由选择仍回写时条件修改并附前后轨迹）；③ `MaterialImportWizard` 与 `ResourceInspector` 结构化结果消除缓存译文；④ 390px 时间线 `.timeline-module` 作用域 CSS 与 1024px 侧栏两快捷图标；⑤ `Track → 投稿方向` 6 处译值、`evaluation, robotics → 评估, 机器人`、`Module 008 → 模块 008`、校正实验编号 8/10–12 为 `?tab=` 路由 + 单列 `/results` 负例、收紧扫描掩码与新增 `src/i18n/stage3a-remediation.test.tsx`。
- **直接授权修改（`i18n-01`）：** `src/components/InspectorShell.tsx`、`src/components/LanguageSwitcher.tsx`、`src/components/AppShell.tsx`、`src/features/study/components/MaterialImportWizard.tsx`、`src/features/research/resources/components/ResourceInspector.tsx`、`src/styles.css`、`src/i18n/locales/zh-CN.ts`、`src/i18n/locales/en.ts`、`src/i18n/i18n.test.tsx`、`src/i18n/stage3a-remediation.test.tsx`（新增）、`src/features/research/submissions/components/VenueExplorer.tsx`（仅直达机会关闭落点）、`src/App.tsx`（仅 `SubmissionDeepLinkPage` 关闭落点）。
- **条件授权修改：** `src/features/study/components/LearningProgressView.tsx`（仅轨迹证实需修选择/关闭时，附前后轨迹）。
- **严禁修改：** 原 12 个测试文件、`setupTests.ts`、`module-009-browser-smoke.mjs`、`.github/workflows/**`、`package.json`、lockfile、构建配置、持久化、schema/types、迁移、种子、服务、`CourseWorkspace.tsx`、`WorkspaceResumeService.ts`、`ResearchTimeline.tsx`、时区计算、同步词典架构、冻结文档；禁止提交探针、禁止合并 `main` 进 `i18n-01`、禁止强推、禁止降级使用非 Node 24、禁止自行复跑失败 CI、禁止自动关 WSL/改宿主系统、禁止代写独立 QA verdict / 转 Ready / 合并 / 关 Issue。

## 4. 验收条件、证据与回报

1. 在独立 Linux **Node 24.x** 干净环境执行并记录完整原始输出、Node 版本与耗时：`npm ci`、`typecheck`、`lint`（0 errors / 仅既有 12 warnings）、`build`（复算同口径入口+`modulepreload` JS gzip）、原样 `npm test -- --run`、`git diff --check`、预固定 5 轮 `StudyLearning.test.tsx`（附逐轮原始输出与耗时）。
2. 仓库外无头 Chromium 自动化核验 §1–§5（1440×900 / 1024×768 / 390×844 双语；Progress 两入口 × 两时机每格 ≥ 5 轮、009 各尺寸 5 轮；真实键盘输入与布局边界；严禁标 `[HOST-AGENT]` Windows 标签）。
3. 推送新普通提交至 `i18n-01`（作者 `yu ziyi`），确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success`（**若失败严禁擅自复跑，立即写 `STOP` 保留完整日志回流 PM**）。
4. 在 `i18n-01-run-reports` 追加新报告 `docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md`（注明本任务单 `I18N-01-3A-REWORK-01R2` 与实际容器环境/Node 24 版本，不覆盖旧报告），在 PR #22 发表事实评论。
5. 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=4 re=PM_TO_EXECUTION.md@6 status=DONE task_id=I18N-01-3A-REWORK-01R2`，提交 `bus(execution): seq 4 I18N-01-3A-REWORK-01R2` 到 `main`），随后 **STOP**。

## 5. STOP 条件

若远端 `i18n-01` / PR #22 HEAD 不等于 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、容器无法合法取得 Node 24.x 或仓库外无头 Chromium 能力、需要白名单外文件、出现超出 §2 路径的并发导航问题、新 exact-head CI 失败或环境阻断，立即在 `docs/bus/EXECUTION_TO_PM.md` 写 `seq=4 status=STOP`（`re=PM_TO_EXECUTION.md@6`，`task_id=I18N-01-3A-REWORK-01R2`）附完整证据回流 PM 并停止。
