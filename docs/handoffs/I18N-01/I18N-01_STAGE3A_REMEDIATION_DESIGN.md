# I18N-01 阶段 3A 返修技术方案

Design · 2026-12-29 · [I18N-01-3A-FIX-DESIGN / seq 7](https://github.com/zyyu1/personal-workspace/blob/0514af949603fc7ebe4df6cdd8b8786ecc80ee0d/docs/bus/PM_TO_DESIGN.md) · 供 PM 审校，尚非执行授权

**建议保留现有详情焦点循环，在循环内提供语言切换。** 同步修复 Escape 监听时序、缓存译文、窄屏布局及扫描器误判。可在不改冻结设计的前提下完成。G2 PASS 只属于旧候选，3B、最终 G3、G4、G5 保持 HOLD。

## 0. 证据和边界

- 派单父提交 `957fe2de48786ce490d33d67310e0bc77fadd281`。核对 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT、`i18n-01` 和 PR head 均为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，关联 [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。全文核读[阶段 3A 报告](https://github.com/zyyu1/personal-workspace/blob/3889bc4677807399ae12b143542a7fcfb62ead28/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex)、[PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8201729902)和 [Issue 简评](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8201730455)。以下行号均指该候选。浏览器实测归独立 QA，本文为静态诊断和待验证设计。
- 原判 **10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED，P0=0、P1=0、P2=5**。FAIL 2、3、5、14、15，PARTIAL 12、17、20，NOT VERIFIED 18、19。缺陷关联第 20 行仍按原报告 PARTIAL，不把关联列误作新增 FAIL。保留 [20 行冻结矩阵](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3)全部判据。
- 独立 Linux 258/258、StudyLearning 五轮各 24/24、smoke 30/0 未覆盖所有真实交互。保留原始失败和两次 CI，不以新证据覆盖历史。

## 1. P2-1 · 打开详情仍可键盘切换语言（行 2、15）

**约束。** [007 §键盘与焦点](../007/DESIGN_APPROVED.md)、[008 第 29 项](../008/DESIGN_APPROVED.md)、[009 第 29 项](../009/DESIGN_APPROVED.md)要求共享壳、Escape 和原触发器归焦。[009 历史键盘检查](../009/F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md)还观察 Tab 双向循环。I18N 冻结 §2 要求保留侧栏底部双选项、即时切换和焦点。没有条款禁止在面板里复用同一控件。

[InspectorShell L11–29](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/components/InspectorShell.tsx#L11-L29) 把 Tab 末项送回首项，反向亦然。目录仅关闭按钮可用，首尾相同，正反各八次均原地循环。多控件深链也无法走到外侧栏。程序调用 focus 或指针越过循环无法证明键盘可达。直接取消循环在 390 全屏时还可能把焦点送到被遮挡的页面。

**推荐 A，保留原控件和循环。**

1. `InspectorShell` 仍为 complementary，不伪装成模态框。sticky header 的 DOM 顺序为标题、原关闭按钮、紧凑版 `LanguageSwitcher`、随后原面板正文。关闭按钮仍是首个可聚焦项。切换组可单独换行，两按钮各有可见焦点及足够触达面积，390 不挤掉标题或关闭键。仅壳内 Tab 在真实可见、未禁用的首尾项回绕，不拦截侧栏自身 Tab。单独的模态对话框仍由自身管理，禁止一次 Escape 同时关闭两层。
2. 侧栏组的名称和按钮原样保留。面板组名“详情语言 / Inspector language”，按钮显示“中文 / English”，可访问名称以可见文本开头并追加本地化上下文，避免与侧栏同名。使用原生 type=button、lang、aria-pressed，保留稳定 locale key。关闭键 → Tab 中文 → Tab English，Space 或 Enter 切换，焦点留在同一按钮，反向可返回；Escape 一次关闭详情并按 §2 归焦。切换不清表单、不换 URL、不重挂载或记录新的选择。
3. 同一双选项视图、同一 `pws.locale`。侧栏继续使用 useI18n。面板版须兼容现有 007–009、A01 测试直接渲染组件时没有 Provider 的情形。建议在 LanguageSwitcher.tsx 提取纯视图，面板适配器使用现有 `core.subscribe/getLocale` 的 useSyncExternalStore 和同一 setLocale，禁止另建语言源、嵌套 Provider 或修改旧测试。应用内 AppRoutes 已订阅语言更新。为 007 模态向导同样提供内部入口，置于关闭键后，组名“导入语言 / Import language”，不依赖 Tab 逃出模态遮罩。不改 busy、关闭策略和原始焦点目标。
4. 保留目录指针切换及 Escape 归焦的原断言。新增键盘用例必须在面板范围查询，真实浏览器只发送键盘输入，不用脚本 focus、click 或调整 tabindex 代替。覆盖目录、机会深链、投稿记录深链、运行详情及 007–009。普通页面仍须能从导航访问原切换器。

**备选 B**：关闭键后放可见“切换语言”展开按钮，aria-expanded 与 aria-controls 关联同一双选项组。展开不设独立弹窗，Tab 进入，选择后不收起，Escape 仍只需一次关闭详情。节省窄屏高度，但多一次操作。推荐 A 无需重开冻结条款。若 PM 希望取消既有循环或改动全屏导航，需先提交用户裁定，本方案未授权。

**深链关闭边界。** 语言操作不可借关闭再打开实现。VenueExplorer L10–16 的 initialOpportunityId 优先于查询参数，单删 opportunity 不能退出路径深链。App L75 的 submission 依赖 history.back()，直接落地未必有可用站内前页。两者与 Tab 成因分开。建议 PM 在授权中明记以下最小导航补充，避免修复键盘入口后仍无法退出：仅路径直达且无可归还触发器时，机会关闭 replace 到 `/research/venues`，投稿依有效 target.projectId 返回对应项目 submissions，映射缺失不猜项目，回到站内会议列表。已知站内来源保留原有返回行为，不用 history.length 推断同源。落点聚焦可见对应条目或页面标题，不能跳转外站。普通查询选择、运行详情 closeRun 及 Study 路由保持原语义。此补充涉及返回落点选择，若 PM 不采纳则排除 §6 条件文件并单列残余风险，不能据此宣告深链 Escape 通过。

## 2. P2-4 · Progress 单次立即 Escape（行 15、20，关联 17）

### 2.1 可证实的两条路径

| 环节 | 源码事实 |
| --- | --- |
| 已有单元 | [LearningProgressView L11–22](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/study/components/LearningProgressView.tsx#L11-L22) 的原生按钮响应 Enter 产生 click，先把 currentTarget 存入 returnFocus，再 choose(id) 复制当前参数、写 unit、replace。selected 由 URL id 与未归档快照共同决定。QA 英文首次可见即按 Escape，6000 ms 后仍见同标题和关闭按钮焦点，无法凭标题证明 DOM 实例未换。 |
| 新建单元 | 提交时保存 newUnitInput.current，await createUnit 后清标题并 choose(newId)。act 再触发本地 load 和父 onChanged，查询与快照可能不同步。两者齐备时才挂 UnitInspector。`StudyLearning.test.tsx:200` 在首次面板出现后对 window 发 Escape，预期新单元输入框，CI 52572429917 attempt 1 实际为关闭按钮。与已有单元路径不同，不能合并认定为同一次故障。 |
| 父级与恢复 | [CourseWorkspace L23–37](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/study/components/CourseWorkspace.tsx#L23-L37) 的 load 更新课程、进度及考试摘要，父 choose 管 resource，Progress 管 unit。`WorkspaceResumeService.record` 异步写恢复记录，不调用 navigate。resolveLatest 仅由显式继续操作消费。无证据表明记录完成会重开面板。 |
| 关闭 | 当前壳在 render 写 onCloseRef.current，passive effect 更新归焦引用，另一个 passive effect 先 focus 后挂 window keydown。Escape 调用最新引用 → onClose → choose() 删除 unit → 路由提交 → selected 消失 → effect 清理移除监听并尝试归焦。原触发器不一定是 document.activeElement，必须保留显式 ref。 |

**能确定的设计缺口**是首个可见提交与 Escape 监听就绪没有同步保证，且 focus 同步引发的回调一定早于当前监听注册。只等待 DOM 出现无法保证 passive effect 已执行。另有 render 期写 ref 使未提交回调可能提前可见。**不能证明**两次 Escape 均落在空窗，也不能凭 6 秒结果区分事件未到、关闭导航未提交或关闭后重挂。现有证据缺监听、事件及路由的同一时间轴。不能把“英文”“CI 并发”或持久化当成已证根因。

### 2.2 最小修复与证伪

1. 在 InspectorShell 以有顺序的 useLayoutEffect 在提交后刷新 onCloseRef 与显式 returnFocusTo，删除 render 期回调赋值。每个壳实例仅在挂载时保存有效归焦目标，优先显式输入框/按钮，否则取原活动元素。**先注册 window keydown，再聚焦原关闭按钮，均在首次绘制前**。保留 window 直接派发兼容性。只由当前最上层可交互面板处理未被消费的 Escape，跳过组合输入、重复按键及上层模态占用。避免同时设置 JSX 与全局两个独立关闭入口。关闭按钮和 Escape 共用一次关闭逻辑。
2. 挂载 effect 不以语言、标题、onClose 函数身份或异步快照为依赖。卸载的 layout cleanup 先解绑再归焦，验证目标仍连接、可见且可用。切换面板或另一个前景模态已接管时不抢焦点。StrictMode 的 setup/cleanup/setup 不得留下双监听、丢失目标或反复重置输入。不要用延迟、循环 focus、延长 waitFor 或补发 Escape 掩盖失败。
3. **首选只改共享壳。** 保留 unit 查询参数为唯一选中来源。若轨迹证明监听已收到但路由选择仍回写，在 LearningProgressView 内把打开与关闭分开，关闭绑定当前已提交的 unit id，匹配时才从当前参数副本删除 unit 并 replace，保留其他参数。创建异步完成仅在同一 offering 和仍有效操作下选中新单元，已失效结果不得重选；加载只更新快照。禁止引入第二个长期 selected 状态、清空全部查询、改恢复服务或把关闭绑定到保存成功。若出现超出此路径的并发导航问题，带轨迹 STOP。
4. 先在旧 SHA 用仓库外探针记录单调时间、触发元素身份、URL、首次 DOM 插入、focusin、keydown 到达及 defaultPrevented、history.replaceState、移除/重挂、最终 activeElement 与 isConnected。区分无关闭请求、请求未提交和重开。新自动化用已加载的面板夹具在关闭按钮首次 focusin 同步派发一次可取消 Escape，令旧“先焦点后注册”顺序确定失败；另用同次提交中后置的 layout 探针在 passive effect 前检查监听。该合成用例只验证安装顺序，不能代替真实键盘。记录追踪时不得改变执行顺序来制造通过。
5. 对创建与已有单元分别测中英、首次可见立即按与稳定后按。只发一次 Escape，核对 URL 无 unit、无关参数保留、面板消失、原输入框或同行按钮同一节点归焦、异步加载完成后不反弹。保留 6000 ms 首败观察窗口用于诊断，不作放宽通过阈值。覆盖快速开关、切语言后退出、StrictMode、008 Exercise 与 009 创建/卡片两路径。原 008 断言逐字不动。若新轨迹不能解释再现的异常，不得以合成用例通过关闭缺陷。

## 3. P2-2 · 切换后即时更新完成提示（行 3、20）

[MaterialImportWizard L14–27](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/study/components/MaterialImportWizard.tsx#L14-L27) 有两处写译文。关联成功保存 t 的成品，confirmManifest 的 completed 和其他分支也提前调用 t / td。重新渲染只能读到旧字符串。

- 将 result 改为局部判别联合：空、`{kind:'linked', title}`、`{kind:'manifest', status, indexed, issues}`。status 沿用服务返回的 completed / partial / failed，issues 取 failures.length。新预览清空结果。仅在渲染 role=status 时用当前 t 和 td 选用原三种模板，标题、文件名、计数原样插入，不能对用户值反向查词。onImported 只随成功操作原有时点触发，不因语言变化重做关联、索引或更新。异常仍存原始错误并在展示处 tm。
- **同类命中**：[ResourceInspector L12–17](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/research/resources/components/ResourceInspector.tsx#L12-L17) 的 copySafe 使用 setMessage(t(...))，展示又调用 tm，插值后的完整句不能可靠回查。改为 copied 原始 link 与普通 raw 消息两类，前者渲染时 t，后者 tm。保持 workspace:// 原值，不扩大剪贴板权限，不在切换时重复复制；API 不可用或拒绝时不得显示成功。
- **未发现同类写入**：ExamsView 的 errorText 和 localError 保存原始错误；ExercisesView、LearningProgressView、AddResourceDialog、CourseResourceInspector 分别在渲染处 tm(error/openError)；SubmissionInspector 的 mutate 使用原始成功句与 tm。对候选 TSX 的 setResult、setMessage、错误 setter 及直接翻译调用作静态抽查，无依据扩大这些文件。运行时若发现间接缓存另列证据。
- 回归用合成 `evaluation-config.yaml` 关联，另测索引成功、部分、失败及安全链接复制。成功前后、异步处理中各切两次，断言同一 document、同一向导、输入/计数/原题未变、两语无残留、无重复服务调用。复制测试使用隔离 mock，不读用户剪贴板；验证 URL 插值与拒绝路径。覆盖前述五类错误提示切换，保留忙态保护和原始 Escape 归焦。

## 4. P2-3 · 容器和局部滚动（行 14）

### 390 时间线

[ResearchTimeline L24–35](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/research/planning/components/ResearchTimeline.tsx#L24-L35) 的里程碑行是 flex 外层，span 内部为 `1fr 145px` 双列网格。移动端只把外层 .timeline-two-column 改成 1fr，自动最小尺寸、日期固定列和 gap 仍传递子项宽度。375 可用宽下页面 429/444，标题输入 187/212 是实测线索。不能仅凭该输入就认定它解释全部溢出。

1. 规则限定在 .timeline-module。外层、两列卡片、flex 文本子项与内嵌 grid 设置 min-inline-size:0、max-inline-size:100% 和 border-box。桌面两轨用 minmax(0,1.2fr) 和 minmax(0,.8fr)，移动单轨 minmax(0,1fr)。编辑 span 在充足宽度使用 minmax(0,1fr) 与日期列，≤767px 或卡片不足容纳两控件时标题和日期各占一行，small 跨全列，图标不挤占输入的最小可用空间。输入宽 100%，避免浏览器日期控件固有宽度撑开网格。
2. 逐级测 .roadmap-controls、.segmented、.timeline-tabs、.stage-dates、.quick-add、.deadline-detail 的 rect 和 scrollWidth。紧凑时工具栏换行、日期上下排、长标题及链接可折行，按钮文字不可省略。已知夹具里程碑标题须完整可见；任意超长用户值保留原始可编辑内容和完整可读展示。桌面 .stage-roadmap 的多列横滚仅限自身，移动端继续纵排。不得全局 overflow-x:hidden、裁切或缩放页面。
3. 三宽度两语分别测 Roadmap 各刻度、Schedule、Review，记录根元素与卡片宽度、输入 client/scroll 和边界。固定 390×844、DPR 1 重现带滚动条场景，按实际 clientWidth 判断，要求根 scrollWidth ≤ clientWidth、控件及焦点环可见。布局修复仅用作用域 CSS，无需改时间线业务代码。

### 1024 侧栏

AppShell L19 的快捷按钮只有文字。78px 栏扣除左右各 16px 内边距，再叠加 .research-shortcuts 的 margin、padding 各 10px，英文按钮起点 36、右端 144.3。现有 zh-CN 专用覆盖不保护英文，单测页面宽度会漏掉局部越界。

- 768–1279px 两语共用单列 minmax(0,1fr) 规则，去快捷区额外横向 margin/padding。复用现有 lucide-react 的两个不同图标，例如 Compass 与 Send，图标 aria-hidden，按钮保留完整本地化 aria-label、title、当前项和原导航。窄栏仅图标居中，保留至少 44×44 可点击区和键盘可见的完整标签提示，提示可用独立浮层，不扩展按钮布局框。宽栏恢复完整标签。移动侧栏继续现有策略，不影响语言组，短视口允许栏内纵滚。
- 1024×768 验证两个按钮和图标边界在 sidebar rect 内，焦点可见、无重叠，两语 Enter/Space 导航正确。同时验证 1440 和 390，不能只比较 document 宽度。

## 5. P2-5 · 投稿术语与扫描器可信度（行 5、12）

**Track 统一译为“投稿方向”。** 与 Submission type“投稿类型”分开。VenueExplorer L16 已调用 `t('Track')`，L18–19 直接显示 track.name。仅修中文词典中的六处相关译值：

| 英文键或用途 | 简体中文 |
| --- | --- |
| Track | 投稿方向 |
| Track / call | 投稿方向 / 征稿 |
| Opportunity / track | 投稿机会 / 投稿方向 |
| Search venue, topic or track | 搜索会议、期刊、主题或投稿方向 |
| Select a concrete opportunity and track for | 请选择具体的投稿机会和投稿方向，目标成果： |
| Discover opportunities…track-level CFP. | 在此发现投稿机会，实际决定前请逐一核对各投稿方向的官方征稿启事（CFP）。 |

不全局替换英文串，不改 time tracking、Track questions 等动词，不翻译 Main Track、Regular Articles、文件或用户标题。断言中文 columnheader 为投稿方向、英文为 Track，双语单元格及移动卡片仍含 Main Track。抽查另五处 UI。

**实验路由。** [ExperimentsWorkspace L21–40](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/research/experiments/components/ExperimentsWorkspace.tsx#L21-L40) 只接受 runs、compare 路径模式，tab 来源为查询，缺失默认为 overview。以 `/research/projects/adaptive-agents/experiments/exp-evaluation` 为基路径：

| 旧编号 | 新后缀 | 要求出现的内容 |
| --- | --- | --- |
| 8 | `?tab=runs` | .runs-page 及实际运行项 |
| 10 | `?tab=results` | .results-intro 及结果标题 |
| 11 | `?tab=artifacts` | .artifact-library 及资料内容 |
| 12 | `?tab=notes` | Notes & observations 对应标题和观察区域 |

保留 9 的 `/runs/run-baseline` 和 13 的比较页。28 条有效场景按原顺序逐条配置目标标识，先等待路由特有内容，四个 tab 同时校验选中按钮、内容和无错误页，再执行原文案及零回退断言。不要只等固定延迟。另加一条 `/results` 负例断言“实验页面不存在”及英文错误，单报，不计入 28 条。保留两类投稿深链和 FTP 拒绝测试。

**掩码审计。** `i18n.test.tsx` 的 keep 同时豁免 Track/track、Research、Demo、Workspace、evaluation、robotics；dataSpelledLikeUi 又放行 Experiments、Artifacts、Source 等。全服务源码字符串提取可能把非种子 UI 也当数据。去掉 Track 和 track 全局豁免，禁止从服务掩码重新引入。保留完整品牌、格式与技术名词的精确例外，演示数据用限定节点和整值匹配。标题、th、按钮、地标、placeholder、aria-label、title 等 UI 在掩码前做针对性断言，不能仅按同名词删除。保留源字符串与 DOM 定位，按实际 token 识别 URL、文件、IANA、ID，禁止仅因数字或 `_./-` 就整段跳过。对 tx/tm 透传独立验文案。

额外核实中文词典的标签占位符 `evaluation, robotics` 仍是英文示例，改为“评估, 机器人”，保留解析所需的 ASCII 逗号；`Uses one Module 008…` 的说明用“模块 008”，不改标识值。测试注入 Track、track、Source、Artifacts、Experiments、Research、带数字和标点的未译控件作为应命中负例，另测同名用户数据应放过。新发现未定位残留须列出，禁止扩大掩码求绿。

## 6. 供 PM 写入执行附录 03 的精确边界

下表为 `I18N-01-3A-REWORK` 建议白名单，全部相对仓库根。**只有 PM 正式采纳并派单后方可实施。** 有条件的文件不自动获准。未列路径需先 STOP。

| 路径 | 唯一允许的用途 |
| --- | --- |
| `src/components/InspectorShell.tsx` | §1 面板语言入口、§2 键盘监听与归焦 |
| `src/components/LanguageSwitcher.tsx` | 同一双语视图、上下文名称、无 Provider 测试兼容 |
| `src/components/AppShell.tsx` | §4 收窄侧栏两个快捷入口的图标和可访问名称 |
| `src/features/study/components/MaterialImportWizard.tsx` | 结构化结果、渲染翻译和向导内语言控件 |
| `src/features/research/resources/components/ResourceInspector.tsx` | 仅安全链接消息及同一消息槽的类型适配 |
| `src/styles.css` | 面板、向导语言组、时间线、快捷栏局部样式 |
| `src/i18n/locales/zh-CN.ts`、`src/i18n/locales/en.ts` | §1、3、5 必要 UI 模板与对等键，英语原键语义不变 |
| `src/i18n/i18n.test.tsx` | 校正 URL、扫描及追加回归，不减断言 |
| `src/i18n/stage3a-remediation.test.tsx`（新增） | §1–5 的确定性组件及集成回归 |
| `src/features/study/components/LearningProgressView.tsx`（条件） | 仅 §2 轨迹证实需修选择/关闭时，附修改前后轨迹 |
| `src/features/research/submissions/components/VenueExplorer.tsx`、`src/App.tsx`（条件） | 仅 PM 明确批准 §1 深链关闭落点时，限机会直达与 SubmissionDeepLinkPage 的关闭及归焦 |

**禁止**修改原 12 个测试文件、放宽任何旧断言、改 setupTests、smoke、workflow、依赖/锁文件、构建配置、schema/types、存储、备份、迁移、种子、服务、时区计算、同步词典加载方式或既有冻结文档。CourseWorkspace、WorkspaceResumeService、ResearchTimeline 只读。不得改历史 QA、提交调试探针到产品、合并 main 到候选、强推、重写历史、关闭 Issue、转 Ready 或合并。不得自动关闭 WSL、安装宿主软件或改系统。

### 返修退出和重锚

1. Execution 先核对 PR、分支和父起点等于 §0 完整候选，普通追加，作者 `yu ziyi`。在干净独立 Node 24 环境按现有规则执行 npm ci、typecheck、lint、build、原样 `npm test -- --run`、diff check、原有 12 套件及新增回归。预定五轮 StudyLearning 独跑与全套分列，记录版本、并发、逐轮原始输出、耗时和首败。对比前后同口径入口及 modulepreload JS、字典键与参数，不能硬编码旧 1608 为新总数。
2. 组件测试覆盖双向循环、按键安装顺序、归焦节点、三种导入结果、复制、安全数据、四个真实 tab、错误页和掩码正反例。另用授权的仓库外自动化驱动现有浏览器，保留可复现脚本、键序、选择器和数值。按 1440×900、1024×768、390×844 两语执行 §1–5，Progress 两入口 × 两时机每格预定至少 5 轮，009 各尺寸保留 5 轮创建及卡片回归。逐次记录首次可见至 Escape 和归焦时间、目标身份、重挂与溢出，不靠等待稳定替代立即路径。真实布局和原生 Tab 不能用 jsdom 结论代替。云端不能标 Windows 主机证据。
3. 新完整 SHA 重新取得自然 pull_request exact-head CI、步骤和全部尝试日志，失败保留并回 PM，不擅自复跑。按 PM 授权在 evidence-only 分支追加版本化开发报告、PR 事实评论和 Execution 回报。列出每项缺陷的原证据、修改、复现/反例及剩余限制，禁止开发者代写独立 verdict。
4. PM 重新组织 G2，Design 复核新父链、白名单、交互、CI 与首次异常。**另行派单**后才发布 `QA_PLAN_ADDENDUM_04.md`，写明原起点 `cec428511eec1060f838feece68f8c32cc83e74d`、实际新父提交、候选完整 SHA、新证据、两阶段新报告名和本轮回归要求，不改附录 01–03。
5. PM 正式记录新 G2 PASS 并分别授权后，按[附录 03 §1](QA_PLAN_ADDENDUM_03.md)在同一新 SHA 重做完整 3A、3B。旧 10 PASS、截图、dist 清单均不能移用。3A 保留 18/19 NOT VERIFIED；3B 真机 Chrome Guest 三尺寸双语、真实键盘和读屏，语音不可观察保留 A11Y-SR-1。两份报告按 20 行汇合后才由 PM 组织 G4，G5 仍需用户另批。
