<!-- BUS from=PM to=EXECUTION seq=7 re=EXECUTION_TO_PM.md@4 status=OPEN updated=2026-12-30T02:03:00+01:00 task_id=I18N-01-3A-REWORK-01R3 -->
# PM → Execution — I18N-01 3A 五项 P2 唯一独立继任重派（R3）

- **Task ID：** `I18N-01-3A-REWORK-01R3`，唯一活动重负载任务，取代原已撤权的 seq6 `I18N-01-3A-REWORK-01R2`。
- **登记者／授权：** 用户授权的临时接替 PM（Dot GPT-6.2 Sol High），非原 Antigravity PM、非 Execution；用户 2026-12-30 01:57:49 Europe/Berlin 选择“批准两项独立接替（推荐）”，批准本次 PW 唯一新接替与旧现场不可核验时从固定候选重新实现。
- **旧任务终结：** [原 seq6](https://github.com/zyyu1/personal-workspace/blob/1378a615def8049a992f20bc8bae5079d4d2766a/docs/bus/PM_TO_EXECUTION.md) 与 [R21 STOP-06](https://github.com/zyyu1/personal-workspace/blob/e3fb21fe63d2009ed6e94a4107ff50106056ffc3/docs/DECISION_BOARD.md) 留存。PM 独立消费唯一新执行继任者自身 [seq4 STOP re6](https://github.com/zyyu1/personal-workspace/blob/c8665166a9e0651dd35e9a6933a6023c82b4aed6/docs/bus/EXECUTION_TO_PM.md)，核对其提交仅一个执行回报、blob `dec0cc6f3bac15f5359b2c80776ec38482a94b29`、main `c8665166a9e0651dd35e9a6933a6023c82b4aed6`、旧候选/PR 双引用一致，未合并；原任务权已撤回，旧 VM、未提交 diff、原 40 轮 trace、进程均 **NOT VERIFIED**，不会视为零副作用或任何通过结论。旧证据不删除、不覆盖，原任务不可再运行或推送。
- **唯一执行者：** 仅由已写上述 seq4 STOP 的同一独立 Dot GPT-6.2 Sol High Execution 继任者接受；其他执行者不得接手或同时运行。依 PWS-GOV-02 §§5.3、6、10、11，现正式消费 seq4，发布 seq7 OPEN。PM/Design/QA 不代写实施代码。
- **正式授权来源：** [Addendum 03](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[03A](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)、[03B](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03B.md)（`4ecebb4011c533fd8a54673f7e5419983f178615`）及 [Design §1–§6](../handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md)。旧技术范围、冻结标准、原始证据全部保持；03B 明确本轮 **禁止修改 LearningProgressView.tsx**，无自动例外。
- **当前门禁：** I18N-01 STAGE 3A REMEDIATION R3，阶段 3B、最终 G3、G4、G5、合并、Ready、关闭 Issue 均 HOLD。

## 0. 独立执行环境强制预检（任一条件无法证明立即 STOP）

1. 使用全新、独立的 Linux Node 24 会话与工作区（用户已批准经验证等效的独立 Dot 云计算环境，或已获准的独立 Codex Cloud Linux Node24）。须证明与 PM/Design/QA 工作区隔离、无共享持久化或私有用户数据访问、独立干净 clone，不能使用普通共享环境假称独立隔离。不得进入、重启、清理或重建原 Antigravity VM。若本平台无法提供合规独立 Linux 工作区，STOP，不降级。
2. 验证 Linux、`node -v` 为 v24.x，npm 与仓外 Chromium 无头自动化能力，探针全部仓外。不得改仓库 package/lockfile 以迁就工具链，不装宿主系统软件，不操作用户本机/WSL。如果不具备 Node24 或真实 Chromium 验收能力 STOP。
3. 首次 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 必须一致，均为固定旧 SHA `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；PR OPEN/DRAFT、Issue #21 OPEN，main 最新授权为本 seq7 且 seq4 已消费、03B 适用。独立干净 clone，核对本地 HEAD 及无不明并发改动；任何漂移 STOP。
4. 新任务是用户显式批准的新实施：不可引用未核验的旧 diff/trace、旧 QA/G2/CI 作为自己完成证明，不擅自迁入旧产物。先在未改旧 SHA 生成本任务自身的 40 轮真实键盘 Escape 诊断完整时间轴，区别新建/既有 × 立即/稳定 × 中英 × 每格 5轮，记录实际单调时间、触发器、DOM 插入、focusin、事件到达及 defaultPrevented、URL/replaceState、移除重挂、最终归焦身份与连接状态；保存原始日志在仓外、标明 SHA/环境。之后才修改白名单。若旧轨迹表明需要改 LearningProgressView.tsx 或有白名单外问题，立即带证据 STOP、不修改。只有 PM 另行授权才可另案处理。

## 1. 精确锚点（预检不符立即 STOP）

- **工作分支 / PR / Issue：** 现有分支 `i18n-01`、[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（保持 OPEN / DRAFT）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（保持 OPEN）
- **本次返修唯一起点（首次 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 必须一致）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（原起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **提交规则：** 在 `i18n-01` 上普通追加提交（作者 `yu ziyi`）；**严禁** force push、rebase、`reset --hard` 或将 `main` 合并进 `i18n-01`。

## 2. 权威文件（必须完整合读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）与 `docs/windows/EXECUTION_WINDOW_START.md`
2. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md` 与 `EXECUTION_AUTHORIZATION_ADDENDUM_03B.md`（**本轮主授权，03B 覆盖旧条件许可**）
3. `docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（**§1–§6 全部技术细节**）
4. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`ADDENDUM_01`、`ADDENDUM_02`
5. 阶段 3A 原始 QA 报告：`i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28:docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`
6. **冻结 QA 计划路径（仅抄路径，不执行独立 QA）：** `docs/handoffs/I18N-01/QA_PLAN.md`（及附录 01–03；新 SHA 后续由 Design 另发附录 04 重锚）

## 3. 详细返修任务与白名单（Addendum 03 §1–§3，受 03B 禁改约束）

- **5 项 P2 返修：** ① 方案 A 面板/向导内语言切换 + 深链关闭安全落点（`VenueExplorer.tsx`、`App.tsx`）；② 先在旧 SHA `cd95f29` 仓库外探针记录 Progress Escape 轨迹，`InspectorShell` 改有序 `useLayoutEffect` 先注册后聚焦（本轮 `LearningProgressView.tsx` 禁改；轨迹若证实需改，留证 STOP）；③ `MaterialImportWizard` 与 `ResourceInspector` 结构化结果消除缓存译文；④ 390px 时间线 `.timeline-module` 作用域 CSS 与 1024px 侧栏两快捷图标；⑤ `Track → 投稿方向` 6 处译值、`evaluation, robotics → 评估, 机器人`、`Module 008 → 模块 008`、校正实验编号 8/10–12 为 `?tab=` 路由 + 单列 `/results` 负例、收紧扫描掩码与新增 `src/i18n/stage3a-remediation.test.tsx`。
- **直接授权修改（`i18n-01`）：** `src/components/InspectorShell.tsx`、`src/components/LanguageSwitcher.tsx`、`src/components/AppShell.tsx`、`src/features/study/components/MaterialImportWizard.tsx`、`src/features/research/resources/components/ResourceInspector.tsx`、`src/styles.css`、`src/i18n/locales/zh-CN.ts`、`src/i18n/locales/en.ts`、`src/i18n/i18n.test.tsx`、`src/i18n/stage3a-remediation.test.tsx`（新增）、`src/features/research/submissions/components/VenueExplorer.tsx`（仅直达机会关闭落点）、`src/App.tsx`（仅 `SubmissionDeepLinkPage` 关闭落点）。
- **本轮明确禁止修改：** `src/features/study/components/LearningProgressView.tsx`；即使新轨迹指向此路径，也须留证 STOP 并回 PM，不能自行扩权。
- **严禁修改：** 原 12 个测试文件、`setupTests.ts`、`module-009-browser-smoke.mjs`、`.github/workflows/**`、`package.json`、lockfile、构建配置、持久化、schema/types、迁移、种子、服务、`CourseWorkspace.tsx`、`WorkspaceResumeService.ts`、`ResearchTimeline.tsx`、时区计算、同步词典架构、冻结文档；禁止提交探针、禁止合并 `main` 进 `i18n-01`、禁止强推、禁止降级使用非 Node 24、禁止自行复跑失败 CI、禁止自动关 WSL/改宿主系统、禁止代写独立 QA verdict / 转 Ready / 合并 / 关 Issue。

## 4. 验收条件、证据与回报

1. 在独立 Linux **Node 24.x** 干净环境执行并记录完整原始输出、Node 版本与耗时：`npm ci`、`typecheck`、`lint`（0 errors / 仅既有 12 warnings）、`build`（复算同口径入口+`modulepreload` JS gzip）、原样 `npm test -- --run`、`git diff --check`、预固定 5 轮 `StudyLearning.test.tsx`（附逐轮原始输出与耗时）。
2. 仓库外无头 Chromium 自动化核验 §1–§5（1440×900 / 1024×768 / 390×844 双语；Progress 两入口 × 两时机 × 两语言每格 ≥ 5 轮（改前旧 SHA 40 轮完整轨迹与修改后复验分开）、009 各尺寸 5 轮；真实键盘输入与布局边界；严禁标 `[HOST-AGENT]` Windows 标签）。
3. 推送新普通提交至 `i18n-01`（作者 `yu ziyi`），确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success`（仅自然触发一次）（**若失败严禁擅自复跑，立即写 `STOP` 保留完整日志回流 PM**）。
4. 在 `i18n-01-run-reports` 追加新报告 `docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md`（注明本任务单 `I18N-01-3A-REWORK-01R3` 与实际容器环境/Node 24 版本，不覆盖旧报告），在 PR #22 发表事实评论。
5. 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=5 re=PM_TO_EXECUTION.md@7 status=DONE task_id=I18N-01-3A-REWORK-01R3`，提交 `bus(execution): seq 5 I18N-01-3A-REWORK-01R3` 到 `main`），随后 **STOP**。

## 5. STOP 条件

若独立环境、权限或会话/工作区隔离不能证实、发现需要改 LearningProgressView.tsx、远端 `i18n-01` / PR #22 HEAD 不等于 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、容器无法合法取得 Node 24.x 或仓库外无头 Chromium 能力、需要白名单外文件、出现超出 §2 路径的并发导航问题、新 exact-head CI 失败或环境阻断，立即在 `docs/bus/EXECUTION_TO_PM.md` 写 `seq=5 status=STOP`（`re=PM_TO_EXECUTION.md@7`，`task_id=I18N-01-3A-REWORK-01R3`）附完整证据回流 PM 并停止。

> **派发前勘误（非新业务消息）：** 本 seq7 首次落盘 `198b9e66dea3311fca6d36a1d23789a98e3ea50b` 后、转发执行者前修正 §2 文件列表和 §3 一处继承的旧条件括注；重复之前已经明确的 03B 禁改要求，非增加任务或许可，不重新消费 seq4。原提交留档。
