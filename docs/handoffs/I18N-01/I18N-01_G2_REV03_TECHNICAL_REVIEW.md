# I18N-01 · 3A 返修 G2 技术复审 03

Design · 2026-12-30 · [PM 派单 seq 9](https://github.com/zyyu1/personal-workspace/blob/17004747f309e46f7e196a08059ef1290348d0e7/docs/bus/PM_TO_DESIGN.md) · [Board R25](https://github.com/zyyu1/personal-workspace/blob/00c7a9f93c1619c968f23b6441b254d0e190cc10/docs/DECISION_BOARD.md) · `I18N-01-3A-G2-REV-03`

**技术复审合格，建议 PM 对 `cd289790643fd037614f04059839dc2657e37ea4` 记录 G2 PASS，另派独立 3A。** 五项 P2 均有针对性实现和回归证据，未见须先返工的技术阻断。缺陷最终关闭须由独立 QA 复验。已编制[附录 04](QA_PLAN_ADDENDUM_04.md)，未启动 QA。3B、最终 G3、G4、G5 保持 HOLD。

## 1. 锚点与证据可核验范围

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。GitHub PR head、远端分支与 `refs/pull/22/head` 均指向[本候选](https://github.com/zyyu1/personal-workspace/commit/cd289790643fd037614f04059839dc2657e37ea4)。tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`，唯一父 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，作者 `yu ziyi`。提交图为一次普通追加，无合并提交。
- 起点 `cec428511eec1060f838feece68f8c32cc83e74d` 至 `5439bfe6ea81133b56ed14d05506d6cdcc93b985` 的原实现、其后五文件返工及本轮分段核对。全程净变更 62 文件，`git diff --check` 通过。保留[前次复审](I18N-01_G2_REV02_TECHNICAL_REVIEW.md)和[旧 3A 原报告](https://github.com/zyyu1/personal-workspace/blob/3889bc4677807399ae12b143542a7fcfb62ead28/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex)原判，10 PASS、3 PARTIAL（12、17、20）、5 FAIL（2、3、5、14、15）、2 NOT VERIFIED（18、19），P0/P1 均 0、P2 共 5。旧 G2 不自动沿用。
- [Execution seq 6 DONE re 9](https://github.com/zyyu1/personal-workspace/blob/6686d059dc30dbf98a163cb093ee779f01378b90/docs/bus/EXECUTION_TO_PM.md) 已由 [PM seq 10 WAITING](https://github.com/zyyu1/personal-workspace/blob/4cabde0736294718f22918c25b0539aa220bdc57/docs/bus/PM_TO_EXECUTION.md) 消费。[开发报告](https://github.com/zyyu1/personal-workspace/blob/ad261246cb42caf0341251ff92923dd1520dafde/docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md) blob `8a7343bfb3a6aece4b3cb564e1988b3787c45eb4`，证据分支从 `3889bc4` 只新增此文件。[PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8207452398)与回报、报告及 CI 对应同一 SHA。
- Design 直接核对 Git 对象、源码、词典、GitHub 元数据和作业原始日志，复算报告表格及体积。开发报告列出 17 个仓外 log / JSONL 的 SHA-256，未附文件本体。无法重算这些散列、逐条重放浏览器事件或独立证明容器隔离。以下开发自验均按来源标注，未复跑开发或 G3，未访问旧 VM。

## 2. 范围和两处条件文件

按[返修设计](I18N-01_STAGE3A_REMEDIATION_DESIGN.md)和执行附录 [03](EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[03A](EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)、[03B](EXECUTION_AUTHORIZATION_ADDENDUM_03B.md)、[03C](EXECUTION_AUTHORIZATION_ADDENDUM_03C.md) 审计 [cd95f29..cd28979](https://github.com/zyyu1/personal-workspace/compare/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8...cd289790643fd037614f04059839dc2657e37ea4)。12/12 授权，11 改、1 新增，+817 / −92，界外 0。下表均相对 `src/`。

| 文件 | 实际用途与判定 |
| --- | --- |
| `App.tsx` | 仅引入共享壳及修改 SubmissionDeepLinkPage。沿 submission → target → projectId 找归路。缺失 opportunity 时原详情会返回 null，空壳只为保留可关闭入口。无站内前页时，符合安全字符规则的项目 ID 以 replace 到项目 submissions，映射缺失或格式无效回 /research/venues。观察目标标题或错误标题，当前焦点在 body 才主动归焦。未改路由表、提交数据或其他页面。 |
| `features/research/submissions/components/VenueExplorer.tsx` | 仅增加机会直达退出、标题 ref 和落地聚焦。普通查询仍走 select() 清除 opportunity 并还原滚动。无前页的路径直达 replace 到 /research/venues，数据就绪后按来源标记聚焦标题。未改列表、筛选、跟随或数据逻辑。 |
| `components/InspectorShell.tsx`、`components/LanguageSwitcher.tsx` | 共用语言源、键盘顺序、监听与归焦，见 §3。 |
| `features/study/components/MaterialImportWizard.tsx`、`features/research/resources/components/ResourceInspector.tsx` | 导入结果、内部语言入口、复制反馈和同槽 raw 消息适配。 |
| `components/AppShell.tsx`、`styles.css` | 快捷按钮、侧栏与面板、向导、时间线局部布局。 |
| `i18n/locales/en.ts`、`i18n/locales/zh-CN.ts` | 五对新模板，另修六处投稿术语和两处中文示例、说明。 |
| `i18n/i18n.test.tsx`、新增 `i18n/stage3a-remediation.test.tsx` | 校正路由与扫描、同名数据对照、键盘和反馈回归。 |

两页已有站内历史时按 Router 非默认 key 且 history.state.idx > 0 退一页，未用 history.length 猜来源。用途符合授权。**剩余验证点**是返回已有页面时的实际焦点、异步加载与离页后标题观察器行为。索引并非对任意历史的来源证明，项目 ID 格式也不能证明记录存在。QA 应分开记录直达、普通查询、站内返回、缺失映射和快速离页，核对无外跳、无延后抢焦。

`LearningProgressView.tsx` 前后 blob 同为 `c06e1d4847382eaccb45b874d942e987f5895b3e`。本轮未动 CourseWorkspace、WorkspaceResumeService、ResearchTimeline、日期或服务、配置、依赖和锁、持久化、schema/types、迁移、种子、workflow、setupTests、smoke 或历史文档，未提交探针。起点以来原 12 个测试文件无改动，旧 setupTests 和 smoke 仅增加英文偏好初始化。未用放宽既有断言或增大等待窗口解决焦点问题。

## 3. 五项 P2 的技术判断

1. **键盘与深链（2、15）。** 侧栏仍在。详情和导入的关闭键后复用双按钮，组名、本地化选项名、lang、aria-pressed 齐备。稳定的语言键和同一外部订阅保留按钮身份，无第二语言状态。共享壳仍为 complementary，正逆 Tab 留在可用控件内。目录有循环、切换、原题和归焦测试。深链边界见 §2。真实按键的剩余覆盖由 QA 独立完成。
2. **反馈滞留（3、20）。** 关联保存原题，导入保存 status、indexed、issues，渲染 status 时翻译。复制仅在 writeText 成功后显示原链接，拒绝或 API 缺失走失败提示。新增用例覆盖忙碌期、完成、部分、失败、剪贴板三分支、重复副作用计数及五类已有错误。开发者另报真实关联 evaluation-config.yaml。切换不应再次导入或复制。
3. **布局（14）。** 时间线用 minmax(0,…)、控件宽度约束、窄屏单列与换行，保留桌面局部横滚。768–1279 侧栏用 Compass / Send，保留本地化名称、title 和键盘提示。开发记录两按钮 45×44、图标 18×18，均在 78 px 栏内。390 下报告根宽 390/390；旧报告实际可用宽仅 375，滚动宽中英分别 429/444。须补测有滚动条时的 375 可用宽和焦点环，不能把两种几何条件混同。
4. **首次 Escape（15、20，关联 17）。** 旧壳在被动 effect 里先聚焦再注册，存在已可见而尚未监听的窗口。新壳按提交顺序在 layout effect 更新回调和归焦目标，先注册再聚焦，清理先解绑。校验可见和连接状态，前景面板才消费事件，避开模态、已消费、重复及输入法事件。StrictMode 下首次 focusin 和后置 layout effect 的两个用例检查单次调用与归焦。Progress 仍从查询选择，关闭只删 unit。没有新增延时或补键。诊断限度见 §4。
5. **投稿术语与扫描（5、12）。** Track → 投稿方向，Main Track 等仍取原数据。独立解析两词典各 1613 个唯一键，键集、占位符集合一致，无空值。28 个正例保留详情、语言组、未译文本及零回退断言，8、10–12 用真实查询、选中态与内容，另列错误页。移除 Track 通配豁免，限定夹具来源、数据节点及常见格式，增加同名按钮及含数字、标点反例。仍可能遗漏单字母、动态状态、夹具同名的嵌套控件及透传消息。由 QA 手查，不从扫描推断全站覆盖。

## 4. 开发记录与历史首败

R4 报告的独立 Linux Node 24.22.3、npm 11.19.1、Chromium 156.0.8078.79 环境中，旧 SHA 的 40 轮分为中英 × 新建或已有 × 立即或稳定 × 5。稳定组 20/20，立即组英文已有 5/5、中文已有 2/5、两语新建各 0/5。13 次在监听注册前按键，另 27 次均清除 unit、保留 r4=keep、卸载并归还原节点，无收到事件后路由回写的记录。证据支持修共享壳。旧 QA 的英文已有单元 6000 ms 失焦在这组未复现，旧 CI `52572429917` 首次 `StudyLearning.test.tsx:200` 是新建后收到关闭按钮焦点（257/258，第二次 258/258）。两次历史失败的逐事件根因仍无法追认。

新候选按报告 24 格各 5/5，合计 Progress 120/120。首次可见至立即按键 2.9–21.1 ms，稳定组约 350 ms，按键至归焦 3.3–24.8 ms。009 三尺寸 × 双语 × 创建或已有 × 5 为 60/60。另报 72 组浏览器检查和独立 smoke 30 项零失败，不将可能重合项相加。开发全套 14 文件 284/284，预定 StudyLearning 五轮各 24/24，耗时依次为 2.955、2.808、2.980、3.056、3.126 秒。以上为开发记录，未用其替代独立真机、读屏或 QA 计分。

## 5. 独立核读 CI 与体积

[run 52663157818](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818) 为 pull_request、attempt 1。[job 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972) 与 run 的 head_sha、checkout 和日志 Tested HEAD 均等于本候选。14/14 步成功，Node 24.24.0，npm ci、typecheck、lint（0 errors / 12 warnings）、build、全套 14 文件 284/284（StudyLearning 24、i18n 52、返修 16）、对 PR 基线 diff-check、云端三尺寸 smoke 30 项零失败。另一个 Module 009 CI `52663157821` 为 skipped。只读 workflow 仍限同库同分支、固定 action SHA、精确检出、不保留凭据，无部署；沿用 DEC-9、DEC-13 已记载的 name、concurrency.group、github.head_ref 三处差异。

按开发报告的入口和四项预加载清单对照 CI 的 Vite gzip 显示值，index 122.88 + persistence 55.82 + globalResourceService 3.96 + globalTaskService 1.32 + timeEntryService 0.60 = **184.58 kB**。较 183.43 增 1.15，较 133.66 增 50.92。维持 DEC-14 同步双词典方案，未引入新依赖或加载策略。增量还包含 UI 与焦点逻辑，不能全归因于词典。建议 PM 记录新数值，QA 分别测量实际字节和舍入差。
