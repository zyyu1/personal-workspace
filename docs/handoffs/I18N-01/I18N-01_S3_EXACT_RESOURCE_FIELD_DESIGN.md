# I18N-01 · S3 快捷资源标题识别与扫描就绪契约

Design · I18N-01-S3-EXACT-RESOURCE-FIELD-01 · [PM seq17](https://github.com/zyyu1/personal-workspace/blob/5ee5774d50360985e8df7c3c05c7879a33ff0523/docs/bus/PM_TO_DESIGN.md) · [R41](https://github.com/zyyu1/personal-workspace/blob/ec02d3f34e18a791b4c1ebdd598b33be3a3d1b50/docs/DECISION_BOARD.md) · [Joy 批准的附录 06](https://github.com/zyyu1/personal-workspace/blob/0e923bd5fe742427077f4c1e4e5754c48819f529/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_06.md)

**仅设计，待 Dot PM 审校另派。** 固定 PR #22 `c768c927e55f297127a693133c137a417d110b97`，tree `c8c5aae0f275dedd719c8303c62294e78c7caf46`。后续实施唯一文件为 `src/i18n/i18n.test.tsx`。本次没有运行测试、改候选或重新授权。

## 1. 证据边界

[原 CI](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048) 首轮 311/312，概览两条命中保留。[诊断 02](https://github.com/zyyu1/personal-workspace/blob/0a9c2aaf4fa309e01e97d94e137020cc861b3672/docs/handoffs/I18N-01/reports/I18N-01_S3_CI_DIAG02_DEVELOPER_EVIDENCE.md) 在 Node 24.24.0 / npm 11.21.3 上分别观察单例和文件顺序。list 已返回九项，进入 languageLeaks 时两次均只有 context 和空卡，链接数为 0。合成完整列表能产生原两条命中。日志点可能影响调度，未取得历史 CI 扫描瞬间 DOM 或历史 DEV 312/312 的采样时序。**历史差异因果 NOT VERIFIED**。原[根因评审](I18N-01_S3_CI_ROOT_CAUSE_01.md)、[S3 §5](I18N-01_S1S2S3_TECHNICAL_DESIGN.md)与[复审 04 §2](I18N-01_G2_REV04_TECHNICAL_REVIEW.md)继续作为对照。

## 2. 身份基准与结构

以[原资源声明 L21–25](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/services/globalResourceService.ts#L21-L25)和[QuickResources L8](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/features/research/resources/components/QuickResources.tsx#L8)为准。用测试内只读期望元组固定以下投影，不写入 fixtureData，不改种子，不从待测 DOM 或当前返回值反推期望。项目唯一为 `adaptive-agents`，输入路由严格等于现有 `overview`。按该项目 recent 前四项的种子顺序逐项核，不以集合包含代替。

| 序号 | resourceId | item.title 原文 |
| --- | --- | --- |
| 1 | resource-eval-config | evaluation-config.yaml |
| 2 | resource-run-report | baseline-results.csv |
| 3 | resource-run-log | pilot-run.log |
| 4 | resource-external-metrics | MLflow metrics snapshot |

每个期望 href 由固定项目与本行 ID 构造，等于 `/research/projects/adaptive-agents/files?resourceId=` 拼接 `encodeURIComponent(id)`。严格比较 `getAttribute('href')` 原值，拒绝绝对地址、别名编码、额外或重复参数、片段、错误项目和缺参。ID 来自此精确配对，不假定 React key 会渲染为 DOM id。标题指直接文本，HTML 的 title 属性始终独立扫描。

## 3. 判定契约

1. **限定上下文。** 用当前 renderAt 返回的 container 和 MemoryRouter 的测试输入传递本次扫描上下文，不能读 window.location 或缓存跨用例开关。只在该路由、该根内唯一 `.overview-grid > section.card.quick-resources > div.quick-resource-list` 上识别。逐项取直接子 `a[href]`，与 §2 同索引元组对照。真实行中间的直接 span 仅有一处，第一元素为唯一直接 strong，其后是原 small。禁止后代模糊查询。校验链接、span、strong 的父子对象身份、当前连接状态和所属根。
2. **逐片段判定。** 仅考虑无 attribute 的 Fragment，保留原 `element.closest(dataNodes)` 和 `isFixtureValue(value, element)` 必要条件，再要求 `fixtureData.has(expected.title)`。原始 `node` 是 strong 的唯一 childNode，类型 TEXT_NODE，parentElement 就是该 strong。原始 node.data、fragment.text、strong.textContent 和本行 title 逐字相等，不 trim、不按子串或复合值替代。最近 `interactiveText` 必须是本行 a 本身。拒绝伪装成操作的 role、嵌套控件、可编辑或可聚焦的中间节点。切勿放过整个 a、span、small、卡片或任意 strong。
3. **封闭分支。** 在可见文本进入通用 isDataField 的无控件分支之前，对快捷资源行中的候选标题及其错位副本优先作严格判断。列表内的标题识别失败直接走原英文检测，不再尝试普通字段、其他控件配对或祖先豁免。尤其 a 丢 href 时最近交互控件可能为空，不能让 `.overview-grid strong` 单独放行。对卡内错位的同名标题同样阻断此回退。列表中 small 的状态、来源、操作和任意其他文字逐片段扫描。卡外其他合法数据字段仍按其自身原规则判断。不要往 controlDataFields 追加通用链接选择器。
4. **独立属性与完整性。** 属性不进入新分支，继续走原严格模板和词法扫描。成功时仅当前文本节点返回无命中，不能跳过兄弟或后代扫描。失败时保留原掩码及分词。yaml、csv 即使错位也可能被既有格式规则过滤，故必须同时断言字段资格为假和列表身份校验失败，不能仅凭零词片段推断映射正确。不得把 log、MLflow 后缀词、标题或 ID 加进掩码。

## 4. 就绪与断言顺序

- 保留原路由特有目标。仅真实非空 overview 在原 4000 ms 就绪等待内将 context-grid 与资源条件合取，沿用测试 15000 ms 上限。使用 Testing Library waitFor 中可失败的同步断言，DOM 变更后重新查询。禁止固定 sleep、额外等待预算、以 list Promise、空态消失、卡标题或回调次数充当提交证明。
- 就绪要求当前根内唯一卡片及列表、四个直接链接、无缺失重复或额外行、顺序及每行原始 href 和标题均等于 §2。不要调用被测豁免函数当就绪判据，否则无法得到修前红灯。等候结束后在同一同步步骤重新读 DOM 并核对四项，立即抓取全页 visibleStrings、逐节点原始判定、languageLeaks 结果与 fallbacks 快照。确认四个真实标题节点都被采到且各一次；记录去重前命中。不得只扫描四行。
- 保留语言组、中文 locale、原路由断言。就绪条件只验结构和身份，禁止在 waitFor 里等漏译消失。fallbacks 只在原 beforeEach 清空，不在渲染后或重试时清除。对 leaks 和 fallback 使用独立软断言或一次结构化断言，任一非空都使测试失败，两份结果都可读。就绪超时记录实际行、URL、标题和累计 fallback 后失败，不放行部分结果。
- `/research/projects/empty-project/overview` 只走原 context 及语言检查，确认无投影链接，按原空态全页扫描和零 fallback 验证。不要求四项，不因非空项目尚无链接而切到空项目分支。其他路由、弹窗及错误页不新增等待。

## 5. 先失败再修复的验收清单

以下均为下一张执行单的要求，**本次 NOT RUN**。先在工作副本只加就绪检查、记录和回归断言，保持原分类逻辑。以真实 App 路由记录四链接已经提交、原始两条命中及失败输出，单例和文件顺序分别留证。若无法得到该前提或出现未解释差异，保留现场 STOP 回 PM，不能用合成红灯代替真实现象。随后仅实现 §3，使用相同输入和断言复核。

| 对照 | 验收结果 |
| --- | --- |
| 非空真实概览，列表从 0 到 4 | 0 或部分不得放行。修复前，第 3、4 条标题依次报 `pilot,run,log` 和 `metrics,snapshot`。修后四个原始标题节点均通过严格身份检查，整页零漏译、零 fallback。前两项须验证字段资格，不能仅看扩展名过滤。 |
| 空项目、缺行、重复、重排、额外行 | 空项目正常完成。非空投影缺陷逐项拒绝。用同步就绪谓词的合成反例检查，无须等待真实超时。 |
| 错项目、未知 ID、交换两个合法 ID 或标题、空 href、缺 href、重复参数、外站、片段、非原值或多余空格 | 被改字段不获资格，错误投影失败。合法标题配错链接仍报可检测词，不能分别查两个集合。 |
| 错位和同名操作 | 分别将后两标题置于普通按钮、无关链接、同卡兄弟 span、small、额外 strong、strong 内嵌按钮或 role=button、非直接包装层及拆分节点。错误节点不得继承资格。对同名可检测原词逐节点核报，移回唯一正确位置才恢复资格。 |
| 属性与交换 | 合法标题旁并置同名操作和 title、aria-label、placeholder、alt。以节点身份、属性名、原值及词片段在去重前逐一比对。交换数据与操作节点后重新判断，不缓存旧节点结论。合法标题不遮蔽同名属性。 |
| 回退与旧回归 | 合成验证有 fallback 而 leaks 为空仍失败，反向亦然，不污染真实用例。保留原 64 项及 28+1、两类深链、FTP、空项目四按钮、目录切换、同格换位、运行摘要名称和数值单位 ratio / percent、来源及无指标提示。 |

九词 Track、track、Source、Artifacts、Experiments、Research、Review-008、Review/008、Read_Now 全部保留。Read_Now 不因数据外形或位置而新增豁免。保留运行摘要普通容器外移反例，原文献同格四词正反例及属性断言不降级。新增用例不得改已有测试数据、词表、数值判据、阈值或去重口径。

## 6. 交付与门禁

Dot PM 审校后才可另派原合格 Execution 环境。开工与提交前核 PR 和分支双引用、父及 tree。沿用[附录 05](EXECUTION_AUTHORIZATION_ADDENDUM_05.md)及以前完整 DEV 门槛，保留原始红绿记录、实际四链接与时序、单例和文件顺序、全套、类型、lint、构建、体积、差异、五轮 StudyLearning、真实三尺寸双语、S1/S2/S3、Progress、009 及 smoke 证据。禁止新增依赖、主机改动、费用、改产品、夹具、配置、workflow 或其他文件。范围、环境或证据不符 STOP。

仅新候选普通追加、自然 pull_request CI 首轮，核完整 head、checkout、Tested HEAD、每步日志及 smoke，失败即 STOP，不重跑旧 CI 或覆盖首败。PM 独立核对范围及证据，Design 按新单复审技术符合性，由 PM 裁定 G2。仅 G2 PASS 后 PM 另派全新独立原生 Dot GPT-6.2 Sol High QA，独立只读复核真实 DOM、负例、原矩阵和证据，不假设替代环境。新 SHA 按原流程重锚。

G2 REWORK REQUIRED / HOLD。正式 3A、3B、最终 G3、G4、G5、Ready、合并及关闭 Issue 均 HOLD。18、19、快速离页、已知日历来源投稿返回维持 NOT VERIFIED，保留 A11Y-SR-1。
