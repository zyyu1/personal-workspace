# I18N-01 · 独立静态复查（非正式 3A）
 
- 日期：2026-12-30；角色：全新独立 Dot GPT-6.2 Sol High QA；任务：`I18N-01-QA-3A-02-STATIC`，[PM_TO_QA seq6 OPEN re2](https://github.com/zyyu1/personal-workspace/blob/940087788d11ff9551a588ae46a2d78f0c7e411b/docs/bus/PM_TO_QA.md)，[Board R27](https://github.com/zyyu1/personal-workspace/blob/9bed5de3a9ee76414a1230e502e837f04b4a610f/docs/DECISION_BOARD.md)。
- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT、未合并；[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。GitHub Git refs 的 `refs/heads/i18n-01`、`refs/pull/22/head`、PR 元数据及 Git commit API 均指向 `cd289790643fd037614f04059839dc2657e37ea4`，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`，直接父 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。没有独立 checkout，未执行本地 `git ls-remote`；这里的引用、tree 和 blob 来自 GitHub API，不是实际测试源证明。
- **静态范围 12/12，存在两项 P2 级产品待证和一项 P2 级覆盖缺口。正式 3A：STOP / NOT RUN（环境未获资格）。** 下文只分静态发现和未运行事项，**不是正式 3A、不是最终 G3 PASS**。现有 G2 登记未改；3B / 最终 G3 / G4 / G5 / Ready / merge / 关 Issue 均 HOLD。
 
## 1. 独立性与冻结范围
 
独立读取了 QA 启动口令、PWS-GOV-02、双向总线及关联 Design/Execution 总线、原授权与附录 01–03C、DESIGN_APPROVED、QA_PLAN 与附录 01–04 @ `7ed52a9091edd685b8a01abaf9fd86fbc87bc239`、返修设计、Design G2 Rev02/03、归档旧 3A、新 R4 开发报告及 GitHub CI 原件。以源文件、比较、Git tree 和 CI 原始日志为结论依据，Design/开发/历史 QA 不替代新验证。
 
GitHub compare：起点 `cec428511eec1060f838feece68f8c32cc83e74d` 至首次实现 `5439bfe6ea81133b56ed14d05506d6cdcc93b985` 为 61 路径；首次实现至上一头为 5 个；上一头至候选 1 次追加、0 落后、12 路径（11 M + 1 A，均普通 100644、无模式变化）；全量净差 62。候选及直接父和首次实现的 Git author name 均为 yu ziyi。原 12 测试逐一核对 Git blob，全部与起点相同；`LearningProgressView.tsx` 父子同 `c06e1d4847382eaccb45b874d942e987f5895b3e`，无条件授权文件变更。本轮没有修改 package/lock、构建配置、持久化/schema/migration/seed/冻结文档、Study 视图、setupTests 或 smoke。全量 start..head 的 setupTests 与 smoke 只增加英文偏好初始化；`module-009-ci.yml` blob 全链不变。唯一工作流新增 `i18n-01-ci.yml` 与原件三差为 name、concurrency.group、head_ref；仍仅 PR→main，同仓 i18n-01 守卫，contents: read、两个 action 固定 SHA、PR HEAD checkout、persist-credentials: false，无新增 secrets、写入或 deploy。
 
| 父至候选路径 | 独立静态语义 |
| --- | --- |
| `src/App.tsx` | 投稿深链以共享 InspectorShell 渲染，按映射或回退关闭；退出与归焦边界见 S1。 |
| `src/components/AppShell.tsx` | 快捷按钮图标、现有目标、aria-label/title、aria-current；无路由目标迁移。 |
| `src/components/InspectorShell.tsx` | 布局期更新 callback/target、先注册再聚焦、边界循环、前景/模态/IME/repeat 守卫；cleanup 仅尝试恢复可见连通节点。 |
| `src/components/LanguageSwitcher.tsx` | 同一按钮组件，稳定 locale key、原生 button、pressed、lang 与上下文可访问命名。 |
| `src/features/research/resources/components/ResourceInspector.tsx` | 剪贴板一次调用，按成功/失败更新结构化消息；资源切换实例复用见 S2。 |
| `src/features/research/submissions/components/VenueExplorer.tsx` | 机会深链与查询详情分路关闭、回退后标题焦点；另将 Track 表头接入字典。 |
| `src/features/study/components/MaterialImportWizard.tsx` | 提示状态、数量、问题数、原始标题与语言分离，渲染期翻译；向导内加切换器。 |
| `src/i18n/i18n.test.tsx` | 路由纠正、两深链 ready、错误负例、控件及数据掩码收窄；残余盲点见 S3。不是实际浏览器。 |
| `src/i18n/locales/en.ts` | 新增 5 个配对键，不改变旧键英文值。 |
| `src/i18n/locales/zh-CN.ts` | 同 5 个键、术语对齐；不改记录中的会名或 track 原值。 |
| `src/i18n/stage3a-remediation.test.tsx` | 新增 16 项合成或 jsdom 路径：时序、模态、消息、错误、术语；不覆盖实际浏览器历史或换资源后复制竞态。 |
| `src/styles.css` | 局部时间线尺寸约束、窄栏快捷键、两语言组焦点样式；未实测 CSS 计算和滚动几何。 |
 
## 2. 五项旧 P2 与独立反例
 
旧 3A 是 `cd95f29` 的证据，不转为新候选结论。P2-1 原键盘不可达：有内部入口且共享 Tab 末首循环，但深链 S1 未消除。P2-2 原导入结果跨语言残留：结构化渲染处理既显结果；另有资源复制的 S2。P2-3 原 390 时间线及 1024 英文侧栏溢出：源代码加入 minmax(0,…)、box-sizing、换行约束和 44px 双控件；三尺寸双语、实际 375 可用宽、长词日期控件、焦点提示位置仍需原生测量。P2-4 原英文已有单元立即 Escape：listener 先于 focus，闭包来自提交期，本轮没有等待/补发 Escape 或改 Progress；正式 120 Progress、60 Exams、小样本首败和分钟级稳定性仍待复验。P2-5 原 Track 漏译：表头现调用 t、字典 6 处词义对齐；Main Track 保持数据原文，但 S3 扫描豁免仍过宽。
 
### S1 · 深链返回页入口的归焦未覆盖（产品 P2 待浏览器确认，行 2、15）
 
[Calendar 源](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/components/GlobalCalendarPage.tsx#L13-L20) 的“打开原始记录”只传 route，不携带返回控件 ID、日期或筛选；[Calendar service](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/services/globalCalendarService.ts#L54-L60) 的机会链接为路径深链。[VenueExplorer](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/submissions/components/VenueExplorer.tsx#L14-L29) 的站内历史分支只执行 navigate(-1)，不走 fallback 的 focusVenueHeading；[App](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/App.tsx#L87-L116) 的投稿深链有同一早退。历史 idx 只证明有路由栈前项，不证明前项就是受控来源，更不证明目标元素仍存在。日历组件无卸载跨路由的月份、筛选、触发器回焦保存，初始化使用当前月。
 
**最小复现方案（NOT RUN）**：在新合成浏览器上下文中，以键盘打开 Calendar、选非当前月（例如存在 Atlas 机会日程的 2027-02）并选择会议来源，Tab 到该日程“打开原始记录”，Enter 进入机会路径深链，待详情可见后单次 Escape。记录返回 URL、年月、筛选、活动元素和列表入口。预期仍到相应 Calendar 上下文，焦点落回该条目或可见标题；源代码预测只退回 Calendar 的新挂载，月份/筛选重置，原条目可能不在 DOM，未明确落点焦点。另以浏览器新标签直接导入两类深链及无映射投稿，校对 fallback，不假定 idx 能区分站内来源。
 
**修复建议**：对受控站内来源附明确的路由和稳定返回控件目标，恢复来源上下文后本地挂载时一次性聚焦该项或标题；无来源时走现有 replace fallback。不要以浏览器 idx 代替应用自己的来源标记。避免 source 页面级无界 DOM observer，优先把归焦集中到目标页面，具备取消/防抢焦。新增 BrowserRouter 真实 Tab/Enter/Escape、非当前月与快速离页回归。不改变 query 原始关闭语义。
 
### S2 · 同一 ResourceInspector 换选中资料后旧复制提示仍可显示（产品 P2 待浏览器确认，行 3、10）
 
[ResourceCenter](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceCenter.tsx#L24-L36) 的点击直接 `setSelected(resource)`，同一位置渲染未 key 的 `ResourceInspector`；[ResourceInspector](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceInspector.tsx#L11-L32) 将已复制的 URL 存为组件状态，仅按语言渲染、不按当前 resource.id 失效，也没有异步结果代次。切到 B 仍可能在标题 B 下显示 A 的已复制链接；较迟 A Promise 也可在 B 被选中后更新提示。这个风险不是“第二次复制”也不是新泄露权限。
 
**最小复现方案（NOT RUN）**：1440 打开资源列表 A，复制安全链接；保留面板，指针点独立的 B 行；点面板内语言切换。预期不显示 A 的状态；记录 B 标题和提示链接。再用隔离夹具控住 A 的 writeText Promise、在 B 替换后才 resolve A，断言 B 没有 A 提示且 writeText 仅一次。[现有夹具](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/stage3a-remediation.test.tsx#L175-L198) 固定在一个资源，没有覆盖此路径。
 
**修复建议**：把消息的归属和请求序号绑定在资源 ID／最近复制请求，渲染校验归属并拒绝 stale 结果，或者对选中 ID 更换重挂状态（须测试 focus 不退化）；切语言只重新格式化当前消息，不再次写剪贴板。
 
### S3 · 同名数据仍能掩盖嵌套控件漏译（静态确认的覆盖缺口，P2 建议优先级，行 5、12）
 
[键扫描](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L108-L159) 使用 `element.closest(dataNodes)`，[豁免](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L182-L235) 对未标属性且任意命中 fixture 字典的文字直接返回 null，不区分数据叶节点与其内的交互后代；`Source`、`Artifacts`、`Experiments` 在固定 fixture 源中确实存在。 [九项反例](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L320-L331) 的裸 button 在被豁免容器之外，无法证伪此情况。
 
**最小证伪夹具（未运行，静态可判定分支）**：在现有扫描夹具添加 `<div className="literature-main"><table><tbody><tr><td><button>Source</button></td></tr></tbody></table></div>`；不修改 fixtureData，不给按钮 title。由于按钮祖先 `td` 符合规则，visible button 文案将被当数据忽略。对照真实数据叶节点中同样字面量应豁免。未宣称现有产品某具体 Source 按钮已漏译。修复：把数据标记收至具体数据叶节点／字段来源；交互后代默认先扫描，其确实展示用户标题时只豁免明确命名的标题子节点，不豁免整个按钮或 cell；补同容器同名数据/按钮的变异测试和属性正反例。
 
## 3. CI、字典和环境证据
 
- [自然 CI 52663157818 / 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972) 的 API 原件为 pull_request / attempt 1 / exact SHA，日志 checkout 后输出相同 Tested HEAD；14/14 steps 成功，lint 0 errors/12 warnings，14 files / 284 tests，单列 i18n 52、remediation 16，英语 009 云端 Chrome smoke 30 项零失败。另一个 Module 009 run `52663157821` skipped。上述只是 GitHub 记录；测试未由本 QA 重跑。
- [旧 51604926292](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292/job/159502590909) attempt 1 的 Tested HEAD 为 5439bfe、252/252、smoke 30/0；[旧 52572429917 attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 的 Tested HEAD 为 cd95f29、257/258：`StudyLearning.test.tsx:200` 期望新单元输入，实际关闭按钮（即使 smoke 输出 30/0 也不冲销测试失败）；[attempt 2](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) 同旧 SHA 为 258/258、14/14、smoke 30/0。旧首败继续保留。
- 对 GitHub 两词典源码的字面量做静态枚举（未导入/执行产品）：各 1613 个唯一键、无空白译文、集合完全一致、按占位符多重集比较无差异。28 条正例和单独的错误路径定义可见，未执行零 fallback/实际 DOM 扫描；S3 表明全绿不足以排除漏译。184.58 kB（和前次 183.43、183.34、基线 133.66 的比较）仅为开发同口径记录；没有自己的 dist/index.html、gzip 字节或资源清单。
- 只读环境发现可见的是用户 Windows 桌面与 Dot 的共享云电脑，不存在可核实已授权、真正独立的 Linux Node 24 / 仓外真实 Chromium 后端。已撤权的旧 Codex Cloud 不复用。没有附着、创建或启动任何环境/任务；无宿主操作、无真实数据、无 CI 重跑。正式 Linux 命令、五轮 StudyLearning、真实 Chromium（1440/1024/390 DPR1 中英 + 375 可用宽）、原生 Tab/Escape、120+60 时序、40 条渲染抽样、隔离 IndexedDB 对照及 dist 检查全部 NOT RUN。
 
## 4. 冻结 20 行：静态证据与实测未验分开
 
“支持”意为源码提供机制，不是 PASS。所有运行列都不是实测；不计算 formal PASS/PARTIAL/FAIL 数。
 
| 行 | 静态依据／发现 | 未实测 |
| --- | --- | --- |
| 1 | index 初始 zh-CN；core 读空存储回中文并设 html lang。 | 干净首访 NOT RUN。 |
| 2 | 原生按钮、稳定 key、localized 可访问名称与 pressed；S1 回焦风险。 | 28+ 路由键盘/同节点 NOT RUN。 |
| 3 | 全局订阅及结构化向导/复制反馈；S2 归属风险。 | 先显示、双向切、不重做 NOT RUN。 |
| 4 | core 安全读写 localStorage，非法值回退，内存保留。 | 重载、非法及拒绝存储 NOT RUN。 |
| 5 | 6 个投稿方向文本；S3 不支持全覆盖断言。 | 路由控件翻译／40 条抽样一部分 NOT RUN。 |
| 6 | tm 动态错误与核心空态；测试用例含 ftp 拒绝、课程错误。 | 打开弹窗不中断刷新、错误双语 NOT RUN。 |
| 7 | 上下文 group、lang、aria-label/title、pressed 和互补区。 | 语义树、焦点及 5–7 的 40 条文案/截断 NOT RUN。 |
| 8 | core dateFormatter 与 Calendar 路径支持 locale。 | 月/星期/日期双语渲染 NOT RUN。 |
| 9 | deadlineDisplay 保留原时间/时区、非 exact 不做时区换算，测试中有 DST 夹具。 | exact/unknown/date-only/DST 同一 instant NOT RUN。 |
| 10 | 已改翻译走数据参数而非改存储；S2 显示归属风险。 | 合成用户值与 demo 完整对照 NOT RUN。 |
| 11 | 无持久化/schema/备份文件改动。 | 切语言前后 IndexedDB 内容、schemaVersion、迁移或备份数 NOT RUN。 |
| 12 | 1613+1613 键、对等与非空静态确认；S3 盲点。 | 28+1、实际扫描零回退及异常样例 NOT RUN。 |
| 13 | 原 12 测试 blob 相同；CI 52+16 仅历史记录。 | 独立 npm 套件和固定五轮 NOT RUN。 |
| 14 | 局部布局约束、44px 声明和键盘提示样式。 | 1440/1024/390、375 实际宽、滚动/输入/焦点环几何 NOT RUN。 |
| 15 | layout listener、前景/模态守卫与原节点恢复尝试；S1。 | 全局计时、任务、Tab 循环、单次 Escape 实测 NOT RUN。 |
| 16 | package/lock 无变化；184.58 kB 非独立记录。 | 独立 dist preload 去重 gzip 与哈希清单 NOT RUN。 |
| 17 | exact 自然 CI 的 API 元数据及原始日志已核读。 | 独立 Linux 命令、Chromium、smoke 和证据存档 NOT RUN。 |
| 18 | 不以静态或云 CI 代 Windows。 | **NOT VERIFIED（留待阶段 3B 真机补验）**。 |
| 19 | 可读标签不代表可听播报。 | **NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）**。 |
| 20 | 007 导入新语义、008/009 共享面板，历史英语 smoke 仅参考。 | 双语概览/导入、进度/练习、考试/试卷、日历警告 NOT RUN。 |
 
## 5. 停止点
 
建议 PM 先裁决 S1–S3，尤其将非当前月的日历返回与同容器扫描负控纳入下一候选验证。若修复，另定精确 SHA 及 G2，重锚而不借用本报告的结论。若保留固定 SHA，取得实际可用额度与合格环境后另派正式 3A，原 20 行与首败留存要求不变；仅以通过的独立证据继续 3B。此次只追加本 Markdown 与 QA_TO_PM STOP；不发评论，不占用正式 LaTeX 路径，不改候选或任何别的总线，不执行后续门禁。
