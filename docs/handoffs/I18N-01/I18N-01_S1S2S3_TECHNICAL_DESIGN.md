# I18N-01 · S1–S3 技术方案与最小路径评审

Design · 2026-12-30 · `I18N-01-S1S2S3-TECH-DESIGN-01` · **提案，待 PM 审校及用户明确批准新增范围。实施 HOLD。**

建议把本轮候选改动限于 **5 个已有文件**。相对上轮 12 个直接路径，新增一个路径 `GlobalCalendarPage.tsx`，另有一个已有路径 `VenueExplorer.tsx` 需要扩展用途。请 PM 就这两项明确取得用户批准，再发版本化授权和新单。无需改 `App.tsx`。S2、S3 可使用原有文件，仍需重新派单。三组回归只描述验收条件。

## 1. 依据和证据边界

- [正式 PM→Design seq11](https://github.com/zyyu1/personal-workspace/blob/64bbf17c6cde145072f90a27ccd021af8d841e6f/docs/bus/PM_TO_DESIGN.md) 与 [main / Board R30](https://github.com/zyyu1/personal-workspace/blob/c9d884124355b14f573ab8840fff1fc26cdfdb87/docs/DECISION_BOARD.md) 同任务。已核 [seq10 WAITING](https://github.com/zyyu1/personal-workspace/blob/af2444a5c7c859bd082928ac1c6f9a852988ceb8/docs/bus/PM_TO_DESIGN.md) 消费旧 seq5，11 > 旧回报所答 9。Execution seq12、QA seq7 均 WAITING。按 [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md) 仅回 PM。
- GitHub 只读核对 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT、`refs/heads/i18n-01`、`refs/pull/22/head` 均为 [`cd289790643fd037614f04059839dc2657e37ea4`](https://github.com/zyyu1/personal-workspace/commit/cd289790643fd037614f04059839dc2657e37ea4)，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`，父 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。原 G2 PASS 仅属此候选。
- [静态 QA](https://github.com/zyyu1/personal-workspace/blob/9fb301fadac21c447f86f53d15f435babfcd74ef/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md) 提出 S1–S3。[限定开发诊断](https://github.com/zyyu1/personal-workspace/blob/dba578b342794cd1f2a7cad0bc759c3fbc060ac2/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_DIAGNOSTIC_DEVELOPER_EVIDENCE.md) 和 [Execution seq7](https://github.com/zyyu1/personal-workspace/blob/c9d3eb38990f200d1514213d7d1389bc1e603b94/docs/bus/EXECUTION_TO_PM.md) 支持下列复现范围。Design 核读固定报告与候选源码，未独立复跑、核验仓外归档或开展正式 QA。
- [冻结设计 §2、4–5](DESIGN_APPROVED.md)、[原授权](EXECUTION_AUTHORIZATION.md)、[返修设计](I18N-01_STAGE3A_REMEDIATION_DESIGN.md)、[03 §1–3](EXECUTION_AUTHORIZATION_ADDENDUM_03.md)、[03C](EXECUTION_AUTHORIZATION_ADDENDUM_03C.md)、[QA 计划](QA_PLAN.md)及[附录 04](QA_PLAN_ADDENDUM_04.md)保留。03C 只接替 R4 环境与角色。原批次的目录授权不覆盖本次导航改动。

## 2. 建议逐文件范围

下表相对仓库根。与 03 §2 直接路径交集为后四项，差集仅第一项。旧单均已结束。

| 文件 | 唯一建议用途 | 授权差异 |
| --- | --- | --- |
| `src/components/GlobalCalendarPage.tsx` | S1 同时持有月份、项目、筛选、条目和按钮的页面。记录来源、恢复查询、一次归焦 | **新增路径，用户另批** |
| `src/features/research/submissions/components/VenueExplorer.tsx` | S1 机会路径关闭时核实日历来路，区分直达与普通查询。仅由此处决定如何退出机会 | 原限无触发器直达关闭与归焦，**已知来路属新用途，提请一并批准** |
| `src/features/research/resources/components/ResourceInspector.tsx` | S2 复制结果与同一消息槽的归属、代次和呈现 | 旧路径，限提示 |
| `src/i18n/stage3a-remediation.test.tsx` | 追加 S1 路由与 S2 真实换选集成回归 | 旧路径，保留原 16 项 |
| `src/i18n/i18n.test.tsx` | S3 仅收窄数据豁免并追加对照 | 旧路径，保留原 52 项 |

**排除依据。** [App.tsx L69-L116](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/App.tsx#L69-L116) 已分开日历、机会与投稿详情。机会 ID 已传入 VenueExplorer，`SubmissionDeepLinkPage` 的投稿关闭和标题观察器不参与这条链。[globalCalendarService.ts L54-L58](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/services/globalCalendarService.ts#L54-L58) 已产生稳定 ID、项目和目标，无需改服务。[InspectorShell.tsx L48-L96](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/components/InspectorShell.tsx#L48-L96) 已把单次 Escape 交给关闭回调，无法还焦已卸载的日历 DOM，无需改共享壳。[ResourceCenter.tsx L20-L36](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceCenter.tsx#L20-L36) 已传选中资源，避免为清提示重挂整个面板。以上文件均只读。其余上轮文件、LearningProgressView、路由基础设施、服务、词典、样式、原 12 测试、setupTests、smoke、依赖与配置、workflow、持久化、schema、种子及冻结文件均排除。不新增工具文件或探针。发现需额外路径或新用途即留证 STOP 回 PM。

## 3. S1 · 日历返回与归焦（行 2、8、15）

**已证。** 两语在 2027-02 选投稿截止日期，打开 Atlas 摘要登记后单次 Escape，回到 `/calendar` 却显示 2026-12、all，原按钮断开，焦点 BODY。[GlobalCalendarPage.tsx L12-L19](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/components/GlobalCalendarPage.tsx#L12-L19) 只传 route，重新挂载即取默认值。[VenueExplorer.tsx L14-L31](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/submissions/components/VenueExplorer.tsx#L14-L31) 用 key 与 idx 决定回退，未核来源。[Atlas 两个截止条目](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/submissions/services/submissionService.ts#L25-L26) 共用机会 URL，按 URL、机会 ID、标题或列表顺序都无法区分它们。

**最小契约。**

1. 仅在日历真实“打开来源”操作且条目为 `submission-deadline`、站内机会路径及项目匹配时生效。快照含固定来源 `/calendar`、来源 location.key、原查询与 hash、显示年月 YYYY-MM、projectId、实际 source 筛选值（含 all）、`item.id`、目标 venue/opportunity 和本次唯一标识。区分筛选值与条目类型。只存原始标识，不存 DOM、译文、任意返回 URL 或领域对象。
2. 建议在日历模块限存当前标签本次跳转的一份内存记录，随现有 Router PUSH 在目标 location.state 带来源标识与本次编号。机会页只调用该模块的窄接口核对并标记返回。限定同一运行实例、真实日历入口发起的直接 PUSH、当前目标路径和参数匹配、未作废未消费。用目标 location.key 绑定这次进入，StrictMode 重复提交幂等。仅在匹配的关闭键或 Escape 首次请求时标记返回并由 Router 退一项，保留原历史位置及无关参数。不要把目标 state 当作自动传回上一项的载体。来源 key 只作匹配，允许首项日历 key 为 default。禁止仅凭 history.length、idx、非默认 key 推断来源，禁止无条件 history.back、外部跳转及新增持久化。
3. 日历仅在匹配原 key 的返回 POP 恢复视图。先用快照初始化年月、有效项目和合法筛选，再用现有查询取数据。异步项目选项未就绪不判缺失，旧查询结果不归焦。以本次返回标识在提交后接管一次恢复，渲染期不消费。等匹配查询结束且列表已提交，按 `item.id` 精确定位该条**新挂载**的可见、连接、可用“打开来源”按钮。条目消失、不可用、结果为空或查询失败则保留可恢复筛选并聚焦可见日历 H1（程序化可聚焦，不加正常 Tab 停点）。加载中不得先聚标题再跳按钮。项目已失效时不猜别的条目，落可用日历标题并记录降级。
4. 新跳转覆盖旧记录，非本次返回、改筛选、用户主动移焦、其他前景面板或模态接管、离页、返回完成时撤销待归焦；卸载后的旧结果不得写焦点。刷新、新标签、伪造/过期来源不得重放，浏览器前进后退不得重复抢焦。禁止全局强制 focus、常驻观察器、定时重试、补键或修改共享 Escape 时序。核查跨懒加载模块引用的分包影响，不能引入反向循环或扩大到 App。
5. 无可信来源的机会保持 replace 到 `/research/venues` 并聚焦 Venue Explorer H1。普通查询详情仍仅删 opportunity 并保留其余参数。投稿直达有映射回对应项目 submissions H2，无映射回会议列表 H1。三种直达两语均有开发对照，含 submission-atlas-draft 返回 `/research/projects/adaptive-agents/submissions` 和 diag-no-mapping 返回会议列表。**有来源投稿返回、快速离页仍 NOT VERIFIED**，只列复验。若发现其他真实站内入口依赖旧回退、来源无法辨明或丢失已知返回语义，先回 PM，禁止猜测或顺改投稿。

**回归 1。** 双语从真实 Calendar 选非当前月 2027-02、adaptive-agents、submission-deadline，分别从 `calendar-submission:deadline-atlas-abstract` 和同机会的 `calendar-submission:deadline-atlas-paper` 进入，记录控件、历史项与路由。详情内切语言后单次 Escape，核对原 URL、年月、两个下拉值、对应 ID、可见按钮焦点和面板消失。另测 all、关闭按钮、延迟加载、缺项标题、用户移焦、无标记但有栈前项、三类直达及普通查询。集成回归覆盖状态转换，独立真实浏览器须用 BrowserRouter 记录原生 Tab、Enter、单次 Escape 和 focusin。MemoryRouter 无法替代这项取证。

## 4. S2 · 复制反馈归属（行 3、6、10，关联 2）

**已证。** 两语在同一详情节点由 A 换 B，真实写入先完成和隔离 Promise 后完成两种顺序都在 B 显示 A 链接。切语言只改变提示语言。[ResourceInspector.tsx L11-L32](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceInspector.tsx#L11-L32) 的 copied / raw 只携带内容。[stage3a-remediation.test.tsx L175-L198](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/stage3a-remediation.test.tsx#L175-L198) 的原成功、拒绝及缺 API 用例固定单一资源。拒绝后换选、同资源竞争及其他提示槽仍未实测。

**最小契约。**

1. 以提交的 `resource.id` 为准，每次切换 ID 或卸载使旧选择代次失效。每次主动复制再分配单调递增请求号，保存发起 ID、选择代次、请求号及原链接。新请求使先前复制提示失效。A→B→A 不得复活第一次 A，同 ID 对象刷新或换语言不得重置有效请求。
2. 渲染时立即屏蔽非当前归属的消息，不能依赖绘制后清空。结算时成功、异步拒绝、同步异常和缺 API 均核对仍挂载、当前 ID、选择代次、最新请求号。过期结果既不能展示，也不能清空或覆盖新结果。切换代次在提交阶段生效，避免未提交渲染污染当前请求。共用槽中 raw 仍按原语义显示，复制失败同样受保护，较新的同槽提示须使旧复制失去覆盖权。只适配消息归属，不改变预览、修复、解除关联等动作。若 URL、选中 ID、标题本身异步错位，单列证据回 PM。
3. 每次用户操作仍至多一次 writeText，链接仍为 `workspace://resource/` 加原 ID 的 encodeURIComponent 结果。不可用时零写入，拒绝或缺失只显示既有失败消息。成功以原 link 调 t，失败原消息调 tm。语言切换仅重绘，不读剪贴板、不加权限、不重试、不重挂面板、不抢语言按钮焦点。代次只裁定 UI 提示，不能撤销系统已执行的写入。

**回归 2。** 双语经真实 ResourceCenter 列表打开 A（resource-eval-config / evaluation-config.yaml），保持面板打开切至 B（resource-run-log / pilot-run.log）。核对查询参数 resourceId、标题、稳定 ID、同一详情节点、status 内容和逐次调用参数。分别覆盖已显示再换选、A 未决换 B 后 resolve / reject、B 出新结果再结算 A、A→B→A、关闭后结算。对同 ID 两次请求，后发成功先返再到旧失败，以及后发失败先返再到旧成功，均只留后发结果；两次均已发起、先发先返而后发未决时不显示先发结果。处理中和完成后双向切语言，断言 B 从无 A 消息、当前链接原值、正确译文、切换按钮同节点获焦、调用数不变。保留缺 API 和拒绝断言。浏览器用合成链接真实写入与隔离延迟夹具分列。

## 5. S3 · 仅收窄扫描器误豁免（行 5、7、10、12）

**已证。** [i18n.test.tsx L108-L178](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L108-L178) 枚举数据容器、文本父元素和属性。[i18n.test.tsx L182-L235](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L182-L235) 用最近数据祖先加夹具值提前放行。开发诊断 20 个合成对照中，Source、Artifacts、Experiments 在 `.literature-main td` 内的按钮及按钮子 span 可见文字漏报，裸按钮和 aria-label、title 可报。Read_Now 不在原夹具中，按钮仍可报。该结论仅指扫描覆盖，未证实生产 Source 按钮漏译。

**最小契约。**

- 保留原文本与属性遍历、路由、夹具声明、字典和 token 掩码。按每个文本片段的直接父元素判定字段，沿祖先链辨识按钮、链接、表单控件、交互 role、可聚焦交互项及其后代。默认将操作文案送入现有扫描。不得因命中祖先 td、card、label 或 fixtureData 中的同名字串而跳过。非交互文字也须同时符合已知字段位置和既有值规则。直接文本可以是叶字段，不能把整棵子树视作叶。
- 允许交互容器中的真实内容按**明确字段**保留，如学习单元按钮内的标题 strong、[文献标题](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/literature/components/PaperTable.tsx#L13-L23)的 `.paper-title-cell > strong`、真实选项值。核对字段到控件的结构，中间新插入的按钮或链接使豁免失效。不得让同层操作词、后代 span 或整个按钮继承例外。保留 [i18n.test.tsx L320-L331](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L320-L331) 原同名用户标题对照。属性独立扫描，仅沿用既有严格本地化模板、语言自称等例外，不继承可见数据豁免。
- [要求分类](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/submissions/components/SubmissionInspector.tsx#L29) 中 Atlas 的 Artifacts 为 `.official-req`，[项目任务阶段](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/planning/components/ResearchTasks.tsx#L45) Experiments 为任务表第四列 td 直接文字，均应保留。Embodied 的 Source 是 `.manual-req`，原规则在该处会报。保留原始值和该命中并单列人工归类，不新增 manual 容器豁免，不翻译数据，不把命中记成按钮缺陷。若冻结场景出现无法消解的命中，保留失败回 PM，不得删场景或改阈值。

**回归 3。** 保持原夹具集合不变。在同一个文献单元格并置同名已知数据叶、按钮直接文字、按钮内 span 及带同名 aria-label、title 的按钮，另有容器外裸按钮。分别对上述三个夹具值逐片段核对节点身份、属性、原词与命中数，仅明确数据叶免报。另用无字段标识的普通 span 检查不可继承，以及 Read_Now 对照，保留 placeholder、alt 扫描与原九词正反例。数据叶与按钮换位后结果随语义变化。用去重前片段证明每项命中，不能只看聚合后出现过同一词。另列三个真实字段的实际位置、原值及预期差异，保留首次 td small 采集超时记录。

## 6. 重新进入 G2 和独立 3A 的条件

1. **先授权。** PM 审校、取得新增路径和用途的明确用户决定，版本化限定上述路径、起点及证据位置后另发 Execution 新单。沿用隔离、单重负载、只追加普通提交、禁止合入 main 与保留首败要求。新候选 SHA、tree 和报告名均待实值，不能沿用旧 G2 或把本提案作为授权。
2. **新 G2。** Execution 留存新旧差异、三组回归前后证据与局限。PM 逐项核实 PR、双引用、父链、作者、模式、完整增量与自 `cec428511eec1060f838feece68f8c32cc83e74d` 的净差异、开发报告及事实评论。单列 61 / 5 / 12 个历史阶段和新改动。核对新 exact HEAD 自然 pull_request CI 首次 attempt、checkout、Tested HEAD、各步骤与 smoke 原始日志，禁止用合成 merge SHA、旧 284 项或重跑抵扣。失败即 STOP。建议另派 Design 复审导航契约、代次、扫描差异和分包。仅 PM 可记录新 G2 PASS。
3. **重新锚定。** PM 另行组织版本化 QA 附录和新 QA 单，绑定新 SHA、tree、报告及回归。全新独立会话和干净 clone，开工、验证完成和交付前核对实时 PR、双引用、HEAD、tree、工作区与构建来源。漂移、隔离失败、越界或缺关键证据即 STOP。不得借开发产物、结论或旧 QA 环境。
4. **独立重验。** 新 G2 开发证据与后续独立 3A 分别保留 Node 24 干净安装、typecheck、lint 零错误且核警告、build、原样 `npm test -- --run`、分段及全量 diff-check、入口与预加载去重 gzip 对照、预定五轮 StudyLearning 和真实 Chromium smoke。保留原断言及历史 257/258 首败。按附录 04 全量重验，含双语三尺寸及 375 可用宽、28 条正例和独立错误负例、至少 40 条中文、五项旧 P2、120 轮 Progress 和 60 轮 Exams。独立复核三组回归，真实键序、焦点、异步结算与合成对照分列。记录首次异常、时序与证据定位，不追加轮次挑绿。
5. **门禁不变。** 冻结 20 行逐行保留，3A 第 18、19 行均为 **NOT VERIFIED**，保留 A11Y-SR-1。Windows 真机 Chrome Guest、原生选择器、实际读屏待同 SHA 的 3B 另派。正式 3A、3B、最终 G3、G4、G5、Ready、合并、关闭 Issue 均 HOLD。Design 本单只交书面方案和 seq6，随后停止。
