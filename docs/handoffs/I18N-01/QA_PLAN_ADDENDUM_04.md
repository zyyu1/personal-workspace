# I18N-01 · 独立 QA 计划附录 04 · 3A 返修后重锚

Design · 2026-12-30 · `I18N-01-3A-G2-REV-03` · [技术复审 03](I18N-01_G2_REV03_TECHNICAL_REVIEW.md)

**仅供 PM 审校。PM 记录本候选 G2 PASS 并以新的 `PM_TO_QA.md` 正式派发后，方可开始 3A。3B 另派，最终 G3、G4、G5 HOLD。** 本附录更新候选、证据与报告定位，补充复验方法。[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3)、[QA_PLAN](QA_PLAN.md)、[01](QA_PLAN_ADDENDUM_01.md)、[02](QA_PLAN_ADDENDUM_02.md)、[03](QA_PLAN_ADDENDUM_03.md)、[治理](../../governance/PWS_FILE_BUS_WORKFLOW.md)的 20 行、断言、独立性、主机和交付要求继续适用。旧授权、旧任务、旧报告不得直接复用。

## 1. 两阶段预检和停止条件

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。唯一本轮候选 `cd289790643fd037614f04059839dc2657e37ea4`，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`。直接父 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，其父 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`。
- 每段开工、验证完成和交付前记录时间、派单、实时 PR 元数据、`git ls-remote origin refs/pull/22/head refs/heads/i18n-01`、独立 checkout 的 `git rev-parse HEAD` / `git rev-parse HEAD^{tree}`、工作区清洁和构建来源。双引用、授权与实际测试源须同 SHA。3B 使用经 PM 核准的 3A 产物时核对 §5 清单和独立源锚。禁用合成 merge SHA。
- QA Review Only。全新独立会话与干净 clone，隔离配置和合成测试数据。禁止借用开发环境、产物、旧 VM 或其他角色工作区。探针、日志和测试夹具置于仓库外。单重负载，禁止改候选、重跑远端 CI、自动关闭或重启 WSL、安装宿主工具或更改系统。不得启动另一阶段、Ready、合并或关 Issue。
- SHA 或任务漂移、环境或隔离不符、权限冲突、白名单异常、关键证据缺失或无法证明构建一致，立即停止并按本段新单 `QA_TO_PM.md status=STOP` 回 PM。保留已有证据和未验证项。产品失败保留首败、严重度及最小复现，按治理和派单回报，禁止补键、调长等待、挑选绿轮或自行修复。新 SHA 必须重走 G2、再重锚并重新执行 3A 与 3B。

## 2. 3A · 独立 Linux Node 24 与真实 Chromium

按[执行授权](EXECUTION_AUTHORIZATION.md)和附录 [01](EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[02](EXECUTION_AUTHORIZATION_ADDENDUM_02.md)、[03](EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[03A](EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)、[03B](EXECUTION_AUTHORIZATION_ADDENDUM_03B.md)、[03C](EXECUTION_AUTHORIZATION_ADDENDUM_03C.md)分段检查 61 文件原实现、五文件修订和 12 文件 R4，复核提交、模式、作者和全量净差异。逐项对照[返修设计](I18N-01_STAGE3A_REMEDIATION_DESIGN.md)与复审 §2，确认 App 和 VenueExplorer 仅处理深链退出与归焦，LearningProgressView 两侧同 blob，原 12 测试未变、setupTests 与 smoke 仅历史英文初始化。核实 DEC-9、DEC-13 的云端及只读 workflow 例外、三处标识、同源守卫、固定 action、无写权限或部署。其余禁止项均保留。

独立读取[旧 3A](https://github.com/zyyu1/personal-workspace/blob/3889bc4677807399ae12b143542a7fcfb62ead28/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex)、[开发证据](https://github.com/zyyu1/personal-workspace/blob/ad261246cb42caf0341251ff92923dd1520dafde/docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md)及[评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8207452398)。对 [52663157818 / 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972) 核对事件、attempt 1、run/job SHA、checkout、Tested HEAD、逐步日志及 smoke，预期 14/14、284/284、30 项零失败。另记 52663157821 skipped。按附录 01–03 保留原 51604926292 和 52572429917 两轮历史核对，特别是 257/258 首败及 258/258 次轮，不能抵扣新候选验证。

记录 Linux、Node 24.x、npm、时区、CPU/worker、并发、实际 Chromium 版本及 DPR。独立保存逐命令原始输出、耗时、退出码和摘要。仓外驱动真实 Chromium 访问本次生产构建的回环预览，独立复验三尺寸 smoke 及 §3–4，不能只跑 jsdom 或引用 CI。

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm test -- --run
git diff --check cec428511eec1060f838feece68f8c32cc83e74d..cd289790643fd037614f04059839dc2657e37ea4
git diff --check cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8..cd289790643fd037614f04059839dc2657e37ea4
git diff --check
```

另预定连续五轮 `npx vitest run src/features/study/StudyLearning.test.tsx`，逐轮列次数、24 项实测、耗时和首败堆栈、DOM、预期/实际焦点。区分独跑、全套、CI 和开发记录。不得自行追加轮次。

## 3. 固定矩阵逐行取证

每行独立记录预期、步骤、实际、证据定位和 PASS / PARTIAL / FAIL / NOT VERIFIED。3A 在真实 Chromium 用 1440×900、1024×768、390×844，DPR 1，两语，逐项核对 1–17、20。18、19 两行必须列入 20 行分母。区分静态、自动化、云端浏览器和真机来源。禁止给云端使用主机标签。

| 行 | 必验内容 |
| --- | --- |
| 1 | 干净存储首访中文，html lang 为 zh-CN。 |
| 2 | 所有路由含打开详情，具名切换器可用键盘操作，切换后焦点、选中态与节点保持。 |
| 3 | 不刷新切英文并切回，所有可见 UI 即时更新，含已显示的异步反馈。 |
| 4 | 重载保留选择，非法 pws.locale 回退中文，存储异常安全。 |
| 5 | 逐路由核对导航、标题、标签页、按钮、表单标签、占位符和投稿术语。 |
| 6 | 空态、警告、验证和服务错误双语，含已打开弹窗。 |
| 7 | aria-label、title、地标、读屏文字随语言切换。5–7 跨模块抽样至少 40 条中文，逐条列位置、原文、译文、术语、一致性和截断。 |
| 8 | 日历月份、星期及日期时间按当前语言显示。 |
| 9 | 双语 009 unknown、date-only 不虚构时间，exact 保留本地值、IANA 和同一 instant，覆盖 DST gap / fold。 |
| 10 | 核对用户输入、演示数据、URL、文件名、IANA、任务和计时标题原值不变。 |
| 11 | 隔离数据切换前后比对 IndexedDB 内容、schemaVersion、迁移与备份数。 |
| 12 | 中英各 1613 键、非空、参数对等、零回退和中文扫描无漏译。独立验证掩码与错误页。 |
| 13 | 原 12 测试文件英文原断言全部通过，检查 i18n 套件全部 52 项及新增返修套件 16 项。 |
| 14 | 三尺寸中文控件不截断、不溢出，复测两语窄屏与局部滚动。 |
| 15 | 双语全局计时、任务、Tab 循环、单次 Escape 和原节点归焦。 |
| 16 | 运行与开发依赖零新增。按 dist/index.html 去重入口与预加载 JS，列路径、原字节、gzip 工具参数与字节和 /1000、Vite 舍入差。对照 133.66、183.34、183.43、184.58 kB 和 DEC-14。 |
| 17 | exact HEAD 上 typecheck、lint 零错误且列 warnings、build、tests、diff-check、真实浏览器 smoke 和 CI。 |
| 18 | **3A 必填 NOT VERIFIED**。仅 3B Windows 真机 Chrome Guest 双语全路由与原生交互取证。 |
| 19 | **3A 必填 NOT VERIFIED**。3B 实际读屏，保留 A11Y-SR-1。 |
| 20 | 双语 007 概览与导入、008 Progress 与 Exercises、009 考试及往年试卷、日历确认警告。 |

## 4. 路由与五项 P2 复验细则

按 `src/i18n/i18n.test.tsx` 逐条记录 URL、目标内容、当前标签及扫描结果。P = `/research/projects/adaptive-agents`，E = `P/experiments/exp-evaluation`，C = `/study/courses/offering-system-theory-ws26`。下列 28 个正例为最低覆盖，另查实际导航、查询状态、动态详情、弹窗和错误页。

| 编号 | 依次访问 |
| --- | --- |
| 1–2 | `/research/venues/venue-atlas/opportunities/opp-atlas-main`、`/research/submissions/submission-atlas-draft` |
| 3–7 | `P/overview`、`P/literature`、`P/tasks`、`P/experiments`、`E` |
| 8–13 | `E?tab=runs`、`E/runs/run-baseline`、`E?tab=results`、`E?tab=artifacts`、`E?tab=notes`、`E/compare?runs=run-baseline,run-reflection` |
| 14–17 | `P/files`、`P/timeline`、`P/submissions`、`/research/projects/empty-project/overview` |
| 18–23 | `/research/literature`、`/research/venues`、`/resources`、`/calendar`、`/tasks`、`/study/courses` |
| 24–28 | `C/overview`、`C/materials`、`C/progress`、`C/exercises`、`C/exams` |

1. **键盘与退出（2、15）。** 在目录 Research / Adaptive Agents、两类投稿深链、运行详情及 007–009 用真实 Tab / Shift+Tab、Space / Enter 操作。关闭键后到内部语言组，验证正反循环、双向切换、可访问名称、aria-pressed、同一按钮焦点、原题和不可用 ↔ Unavailable，单次 Escape 还焦。另验侧栏及原指针路径。直达机会退出到 `/research/venues`，投稿按目标项目回 `P/submissions`，无映射回会议列表。记录标题或条目焦点、快速离页无抢焦和站内前页返回。普通 opportunity 查询保留其余参数，深链运行回 `E?tab=runs`，普通 run 只删 run。禁止脚本 focus 或模拟点击替代原生键序。
2. **即时反馈（3、20）。** 关联 evaluation-config.yaml，忙碌、完成、部分、失败及已有反馈下中文 → 英文 → 中文，保留标题、计数、失败数，核对无再次导入。复制成功保持 workspace:// 原链接，拒绝或 API 缺失无假成功、不重复写。复查进度、练习、考试、课程资源错误和 AddResourceDialog 的 `ftp://example.org` 拒绝。隔离夹具与真实交互分别报告。空项目四个资源按钮两语始终禁用，真实 `No shortcuts` 可打开，图标依据原始状态。
3. **渲染（14）。** 两语三尺寸在时间线路线图月、季度、项目和日程、复盘测根与卡片、标题及日期输入 client/scroll、边框与焦点环。390 必查有滚动条的实际宽度，补测旧例 375 可用宽，记录未能复现的环境差异。根 scrollWidth ≤ clientWidth，保留桌面局部横滚。1024 的 78 px 栏内检查两按钮至少 44×44、图标边界、键盘可见完整提示、title、可访问名称和目的地。核实宽栏完整文字和移动策略。
4. **时序（13、15、17、20）。** `C/progress?r4=keep`，三尺寸 × 双语 × 新建或已有 × 首次可见立即或稳定约 350 ms × 预定 5 轮，共 120 轮。立即组禁止先等关闭键聚焦。只发一次真实 Escape，记录单调时钟、DOM 插入/可见、focusin、按键与消费、URL 变化、卸载、归焦延迟和重挂。断言 unit 移除、其余参数保留、详情消失、原输入框或同行按钮同一连接节点获焦，异步完成后不反弹。保留首次异常并观察 6000 ms 用于诊断，不放宽阈值。分别针对旧英文已有单元首败及新建 `StudyLearning.test.tsx:200`。另测快速开关、切语言后退出、前景模态、StrictMode 合成顺序和 Exercises。`C/exams` 三尺寸 × 双语 × 创建或已有卡片 × 5，共 60 轮，逐轮验归焦。逐项给独立数据，开发 72 组摘要不能抵扣。
5. **译词与扫描（5、12）。** 核对六处“投稿方向”，保留 Main Track、Regular Articles 和同名用户数据。8、10–12 须确认选中 tab、运行记录、结果标题、产物文件、笔记内容及无错误页。`E/results` 仅为双语错误负例，排除在 28 例之外。检查 Track/track、Source、Artifacts、Experiments、Research、Review-008、Review/008、Read_Now 在 UI 能报漏译，同名数据可保留。抽查嵌套控件、属性、动态消息与 tx/tm 透传。

## 5. 3B · PM 单独授权后的 Windows 真机补验

仅在 PM 审核 3A、用户环境已恢复并另发新单后，按治理 §9 和附录 03 §3 操作。全新 Chrome Guest、仓库 localhost 和隔离测试数据，区分 `[HOST-AGENT]` / `[HOST-OPERATOR]`。禁止碰个人目录、登录会话、凭据或无关应用。完成或阻塞即关闭本次 Guest 和预览服务。

- 使用同一 SHA 独立干净构建并记录锁文件、工具、命令与产物。若 PM 核准使用 3A QA 静态产物，3A 报告须绑定全量 dist 路径、大小、SHA-256、清单摘要、入口、版本及来源。3B 经授权渠道逐项验证，无遗漏、额外文件、越界链接或改写。只用现有工具在回环地址提供静态目录与 SPA 回退，核对实际加载资源，禁止外绑、代理、注入和暴露仓库根。无法证实即 STOP。
- **18 及相关行**在三尺寸两语全路由逐条留证，复核 §4 键盘、Progress 两入口即时及稳定归焦、009、窄屏、导入和 3A 风险。用真实原生文件选择器验证打开、取消、选择授权的合成测试文件、返回与焦点。不能用 headless、文件注入或 DOM 事件代替。记录实际版本、视口、可用宽度和操作来源。
- **19** 用已授权的实际读屏能力或用户协助，记录工具、语言、切换、地标、标签、按钮、警告、焦点和实际听到的播报。不可观察记 NOT VERIFIED 并保留 A11Y-SR-1，播报错误记缺陷，不能用属性或截图推定 PASS。

## 6. 交付与汇合

每阶段在 `i18n-01-run-reports` 以 `yu ziyi` 普通提交追加对应 LaTeX 报告，保留旧证据。按新授权分别发 PR #22 结论评论和 Issue #21 简评，经 `docs/bus/QA_TO_PM.md` 用当次 task_id、出站新 seq 和实际 re 回报提交、评论、环境、20 行统计、P0/P1/P2、未验证项及结论。DONE 后停止。

- 3A 使用 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd28979.tex`。报告和两处评论均写明“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。
- 3B 使用 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_cd28979.tex`。固定引用同一候选的 3A 报告提交，按原 20 行并列证据、差异、未重复项与独立判断。每行只计一次，缺证或冲突不能择优或覆盖首败。

只有两段同 SHA 证据汇合、18 已实机走查、19 已核查并如实记录后，PM 才可组织 G4。未验证项、重大风险与例外交用户裁定，禁止倒填 PASS。G5 仍需用户另行批准及 PM 派单。
