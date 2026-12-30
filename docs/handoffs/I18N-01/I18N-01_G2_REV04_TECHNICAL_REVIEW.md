# I18N-01 · G2 技术复审 04

Design · 2026-12-30 · `I18N-01-3A-G2-REV-04` · DEC-16=A

**REVISE / STOP。建议 PM 记录 G2 REWORK REQUIRED。** 五文件范围、父链、首轮 CI 合格。S1、S2 在限定范围内有源码与回归支持。S3 修复了原嵌套按钮反例，但新增的交互字段规则可越过原数据范围，且同格同名回归未按冻结设计构造。最小修订只涉及 `src/i18n/i18n.test.tsx`，由 PM 另行决定并授权。未确认实际产品按钮漏译。未发布 QA 附录 05。

## 1. 授权与锚点

- [Board R33](https://github.com/zyyu1/personal-workspace/blob/f33a06328fa510802e3d64105fc5206a34584a34/docs/DECISION_BOARD.md) 与 [PM→Design seq13](https://github.com/zyyu1/personal-workspace/blob/1a8cfb7498b1b9f8cc55fda0d2104de11cb02a56/docs/bus/PM_TO_DESIGN.md) 一致。seq12 WAITING 已消费 Design seq6，13 > 11。PM→Execution seq14 WAITING 已消费 [Execution seq8](https://github.com/zyyu1/personal-workspace/blob/2b6ddb5e5e25e3b70c42e05330e16e8ea115e46c/docs/bus/EXECUTION_TO_PM.md)。按 [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)、[冻结设计](DESIGN_APPROVED.md)、[执行附录 04](https://github.com/zyyu1/personal-workspace/blob/31e76852e894bca1aa52934e17b87260c395cd33/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_04.md)、[技术方案 §2–6](https://github.com/zyyu1/personal-workspace/blob/bc74329beef3c76b32098cd074aad40ae05ad6c5/docs/handoffs/I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md)和 [QA 附录 04](QA_PLAN_ADDENDUM_04.md) 静态审查。方案 blob `eb8c0e7f7df3662ea4639d576f6446acc64ea219` 一致。
- GitHub [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`refs/heads/i18n-01`、`refs/pull/22/head`、PR head 一致。候选 [`48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24`](https://github.com/zyyu1/personal-workspace/commit/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24)，tree `3c009f845913d4669406296f3237eae007c4440f`。唯一父 `cd289790643fd037614f04059839dc2657e37ea4`，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`。作者 yu ziyi，[增量](https://github.com/zyyu1/personal-workspace/compare/cd289790643fd037614f04059839dc2657e37ea4...48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24) 领先 1、落后 0。旧 G2 PASS 仅属父。[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。
- 从 `cec428511eec1060f838feece68f8c32cc83e74d` 经 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`、`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、父至本候选分段核对 61 / 5 / 12 / 5 路径，[累计净差](https://github.com/zyyu1/personal-workspace/compare/cec428511eec1060f838feece68f8c32cc83e74d...48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24) 62。比对完整树和五个增量文件，原 12 测试逐一与起点同 blob、同模式。历史例外按[复审 03](I18N-01_G2_REV03_TECHNICAL_REVIEW.md)保留。本轮未改 App、共享壳、服务、Study、词典、样式、依赖、配置、数据、持久化、setupTests、smoke、工作流或冻结文件。

| 本轮全部文件，均 M / 100644 | 增删 | 静态判断 |
| --- | --- | --- |
| [`src/components/GlobalCalendarPage.tsx`](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/components/GlobalCalendarPage.tsx#L16-L145) | +135 / −9 | S1 来源登记、POP 恢复、查询及焦点 |
| [`src/features/research/submissions/components/VenueExplorer.tsx`](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/submissions/components/VenueExplorer.tsx#L11-L39) | +13 / −5 | S1 机会关闭，没有扩到投稿 |
| [`src/features/research/resources/components/ResourceInspector.tsx`](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/resources/components/ResourceInspector.tsx#L11-L59) | +35 / −8 | S2 消息槽和复制归属 |
| [`src/i18n/stage3a-remediation.test.tsx`](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/i18n/stage3a-remediation.test.tsx#L267-L456) | +192 / −1 | 16 → 32，新增 S1 六项、S2 十项，旧断言保留 |
| [`src/i18n/i18n.test.tsx`](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/i18n/i18n.test.tsx#L217-L267) | +80 / −2 | 52 → 57，原断言保留，S3 范围和对照须修订 |

## 2. 阻塞项 S3 · 行 5、7、10、12

**A. 新豁免集合并非原集合的子集。** [父版 L217–235](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L217-L235) 要求最近祖先或自身命中 dataNodes，再核夹具值。现版 [L217–266](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/i18n/i18n.test.tsx#L217-L266) 对交互分支直接核控件和字段配对，没有保留原范围为必要条件。可由源码逐步判断以下合成反例，未执行探针。

- 在普通容器中，唯一层次为 `button.run-summary-row > span > strong`，可见文字 Source。外面没有 experiment-panel、runs-page 或任何[旧数据位置](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/i18n/i18n.test.tsx#L140-L159)。父版找不到 dataNodes，Source 也不属于技术词掩码，会报。新版最近控件为该按钮，L244 的两项选择器都匹配，L259 返回真。[固定夹具](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/submissions/services/submissionService.ts#L33) 确有 Source，L184 整值通过，L266 提前放过文字。属性仍单独扫描，不能补回可见文字。这与“仅收窄”冲突。
- [实际运行摘要结构](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/experiments/components/ExperimentDetail.tsx#L21) 处于 experiment-panel，strong 是运行名称。其同层 small 混有本地化状态、来源、无指标提示和数据单位。当前 L244 同时允许 strong、small，片段只带父元素和字面值，不能以整个 small 证明其每段都是数据。该边界应保留数据原值并单独检查 UI 片段。这里没有推断生产界面真的显示了未翻译的 Source。

**B. 同格同名证据缺口。** [L377–408](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/i18n/i18n.test.tsx#L377-L408) 的四个参数用例对 Source、Artifacts、Experiments、Read_Now 逐片段比较 data-case 和属性，去重前覆盖裸按钮、直接文字、子 span、role 链接、未标记 span 及 aria-label、title、placeholder、alt。可检出原来的错误继承。但 L380、381–385、386、387 分属四个 td，叶和按钮只同一行。第五项的同格内容是 Source 数据、Artifacts 普通文字、Experiments 链接，词不同。若规则随单元格内是否有控件改变，这些断言不能证明同名数据和 UI 能共存。[冻结 §5 回归 3](https://github.com/zyyu1/personal-workspace/blob/bc74329beef3c76b32098cd074aad40ae05ad6c5/docs/handoffs/I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md#L64) 明确要求同一文献单元格。

**保留项。** 既有 28 条正例、独立错误页、原九词、夹具声明、token 和属性分支未放宽。实际 [Atlas Artifacts 与 Embodied Source](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/submissions/components/SubmissionInspector.tsx#L29) 分别为 official-req 数据和 manual-req 手工分类。后者仍应报并单列人工归类。项目任务 [Experiments](https://github.com/zyyu1/personal-workspace/blob/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24/src/features/research/planning/components/ResearchTasks.tsx#L45) 是第四列 td 直接数据。新增第五项用简化位置模拟，未独立复采真实 DOM。

**建议解阻。** 只在原扫描测试文件收紧适用范围。原数据位置和原值判定必须同时成立，控件与叶字段结构只能进一步限制。保留真实用户标题、运行名称、数据单位及合法属性模板。证明外移到普通容器后的上述反例可报、回到真实字段数据不误报、混合字段中的操作文案不因同名跳过。逐词在同一 td 内并置明确数据叶、直接与嵌套按钮文字、同名属性，换位后按节点和属性逐一断言，保留外部裸按钮及 Read_Now。保留旧测试及现有覆盖，不增词表、不删场景、不降低阈值。DEV 未经新单不得动候选。

## 3. S1、S2 与新增回归

**S1（2、8、15）。** 日历 L132–145 仅在 /calendar、项目相符、submission-deadline 和受限机会路径下建立单份内存记录。记录 key、查询、hash、年月、项目、实际筛选、稳定 item.id、目标与随机编号。目标 state 只带编号。L32–61 配合 VenueExplorer L14–39 核直接 PUSH、编号、路径、机会参数、空查询和 hash，绑定目标 key，释放时核绑定身份处理 StrictMode。首次请求才退一项，重复请求 pending。无证明走站内会议列表 H1，普通 query 沿用原选择逻辑。

仅匹配来源 key、路径、查询、hash 的返回 POP 才初始化原视图。按项目和来源标记查询，匹配完成后清 pending，优先新 DOM 中对应 ID 的可用按钮，缺项或失败落日历 H1。加载期间 focusin、改月、改筛选撤销，落点另查活动元素和前景层。未改 App 的投稿分支。六项新增集成覆盖摘要 / 全文共用机会、筛选 / all、Escape / 关闭键、缺项、请求失败、主动移焦和伪造 PUSH。jsdom 中调用 focus 用于模拟用户，不构成原生键序证明。开发浏览器报告用摘要搭配 submission-deadline、全文搭配 all，不能推断两个条目都在两种筛选下完成实测。后续须补核两语同筛选、重放、前进后退、单次归焦和离页取消。

**S2（2、3、6、10）。** 渲染按 messageResource 屏蔽及清空跨 ID 结果，布局提交按 ID 创建新 owner 对象，卸载清理。对象身份区分 A→B→A。每次复制递增请求号，完成时核 owner 和最新请求，过时成功、拒绝均不落槽。raw 更新抢先使旧复制失效。每次至多一次 writeText，原编码链接不变，缺 API 零写，异常走失败，t / tm 随语言重绘。十项新增集成经 ResourceCenter 实际选行：已显示、迟到成功、迟到失败、B 先胜、ABA、关闭后完成共六项，新 raw 一项，同 ID 竞争三项。保留原成功、拒绝、缺 API 三项。只裁定复制提示归属，无法据此证明其他异步 raw 操作、系统剪贴板最终顺序或父层异步选中绝无竞态。

## 4. 原始 CI 与开发证据分列

- 直接读取 [I18N-01 CI 52748905399](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399) 的 run、[job 163260584839](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399/job/163260584839) 和解码日志。自然 pull_request、attempt 1，run、job、checkout ref、实际检出和 Tested HEAD 全为 `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24`。14/14 步成功，npm ci、typecheck、lint 0 错误及与父相同的 12 警告、build、原样 `npm test -- --run` 14 文件 305/305（284 + 6 + 10 + 5）、PR 基线 diff-check、三尺寸 smoke 30 项零失败，15 次归焦均恢复。另一个 [Module 009 CI 52748905388](https://github.com/zyyu1/personal-workspace/actions/runs/52748905388) skipped，不计为成功。
- 核读历史原始作业 [252/252](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292/job/159502590909)、[首轮 257/258](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261)、[次轮 258/258](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026)、[父 284/284](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972)。首败 StudyLearning.test.tsx:200 期望 New learning unit 输入框，实为 Close learning unit inspector。次轮成功不覆盖首败。新 CI 中 StudyLearning 24/24 只是一轮全套内结果。
- 按既有入口及四项预加载清单对照 CI 的 Vite gzip 显示值，122.89 + 55.82 + 3.96 + 1.32 + 0.60 = 184.59 kB，父 184.58，增加 0.01。GlobalCalendarPage 独立分包 3.44 → 4.39，VenueExplorer 2.88 → 2.95 kB，后者静态引用前者，进入机会时有额外加载成本。未发现反向引用。未取得独立 dist/index.html、精确字节及网络瀑布，不能以舍入和代替实际传输量。
- 核对 [开发报告](https://github.com/zyyu1/personal-workspace/blob/7c8ed9f6e7b4b4dfad5452b4c4793b18eb896b01/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_REWORK_DEVELOPER_EVIDENCE.md) 为证据分支单文件追加及 [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8220750247)。DEV 自报独享 Linux、Node 24.22.3、npm 11.19.1、Chromium 156.0.8078.79、新检出构建、分段差分通过、五轮 StudyLearning 每轮 24/24。另报 S1/S2 双语 16/16（含六次直达、Chromium 原生写入与隔离延迟分别每组一次 A 写入）、既有三尺寸双语场景 72/72、Progress 120/120、009 60/60、实际可用宽 375 双语及 smoke 30/30。保留最初真实字段误报、英文角色定位、中途扫描失败及探针漏采 hash 的首次异常。**未读取仓外 pw-r5-evidence 原始归档、逐次键序、截图或校验归档散列**。上述自验数字只按报告登记。Design 未运行候选、测试、浏览器或 CI。

## 5. 回流与停止

快速离页、已知日历来源的投稿返回、第 18、19 行均 **NOT VERIFIED**。旧 QA 静态结论、DEV 和绿色 CI 不抵扣独立验证。请 PM 处理 §2，另发任务后才可修订。若产生新 SHA，需重新核范围、完整回归、新自然首轮 exact-head CI、新开发证据并重走 G2。经 PM 记录 PASS 再重锚全新独立 3A，保留 20 行、五项旧 P2、S1–S3、原焦点和所有首次异常。3A 第 18、19 行仍须 NOT VERIFIED，3B 同 SHA 另派真实 Windows Chrome Guest、原生文件选择器和实际可听读屏，保留 A11Y-SR-1。正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并和关闭 Issue 全部 HOLD。Design 回 seq7 STOP 后停止。
