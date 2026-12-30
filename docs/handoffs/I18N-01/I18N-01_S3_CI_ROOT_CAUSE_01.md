# I18N-01 · S3 首轮 CI 差异根因评审 01

Design · 2026-12-30 · `I18N-01-3A-S3-CI-ROOT-CAUSE-01` · [R36](https://github.com/zyyu1/personal-workspace/blob/48af367821bb65cc11e64698fbb8fe224c88bc50/docs/DECISION_BOARD.md) · [PM seq15](https://github.com/zyyu1/personal-workspace/blob/1b871c0e03d68b6bdf7d41e3114d64b58977413a/docs/bus/PM_TO_DESIGN.md)

**结论。** 依据固定源码，可以推导出加载完成时两条命中的完整机制。快捷资源链接内的原始标题没有对应的控件与字段配对。扫描器把它们送入英文检测。概览就绪条件又没有覆盖异步资源列表。**DEV 是否在列表提交前扫描，仍缺运行时证据。** 建议先单独授权 §4 的诊断，保留首败和 G2 REWORK REQUIRED / HOLD。不得由此推定生产文案漏译或测试偶发可忽略。

## 1. 证据和对照

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，PR 元数据、远端 head 和分支均为 `c768c927e55f297127a693133c137a417d110b97`，tree `c8c5aae0f275dedd719c8303c62294e78c7caf46`。唯一父 `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24`。[本轮差异](https://github.com/zyyu1/personal-workspace/commit/c768c927e55f297127a693133c137a417d110b97)仅 `src/i18n/i18n.test.tsx`，+94/−7。产品、夹具、运行配置和依赖未改。[Execution seq9 STOP](https://github.com/zyyu1/personal-workspace/blob/dc84ef20b9e4c6fcaae59fe9d80114e784f87ecd/docs/bus/EXECUTION_TO_PM.md) 已消费。
- [原始 CI 52801456906 / 163439717048](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048) 首轮 Tested HEAD 匹配。Ubuntu 26.04、Node 24.24.0、npm 11.21.3、Vitest 5.1.1。17:22:44 UTC 日志列概览 571 ms、该文件 63/64、全套 311/312。第 366 行 `expect(languageLeaks()).toEqual([])` 失败，下一行零 fallback 断言未执行。009 smoke 30 项零失败不涵盖此断言。日志只含父标签、文字和分词，未打印祖先、链接、扫描时点或各判断值。
- [开发报告](https://github.com/zyyu1/personal-workspace/blob/76385d3ccb74a491aea445a5ab546fcf4e0fbcf7/docs/handoffs/I18N-01/reports/I18N-01_S3_REWORK03_DEVELOPER_EVIDENCE.md) Linux 6.18.64、Node 24.22.3、npm 11.19.1，自报文件 64/64、全套 312/312，另有 Chromium 探针。仅见仓外 i18n-first.log、npm-test.log 等摘要与散列，未独立读到其扫描瞬间 DOM。两套生产 dist 同散列不能证明 jsdom 采样状态相同。

## 2. 从字段到两条命中

[资源种子和 list](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/services/globalResourceService.ts#L15-L36) 的 initialResources 经 resources 仓库按 project 链接筛选 adaptive-agents。recent 降序比较 lastUsedAt 或 updatedAt。干净种子没有单项时间覆盖，默认同为 2026-11-21T09:00:00Z，稳定排序保留声明次序。位置的 lastCheckedAt 与排序无关。[QuickResources L8](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/features/research/resources/components/QuickResources.tsx#L8) 取前四条。

[概览](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/features/research/pages/ResearchOverview.tsx#L14-L20)经 SectionCard 和 Router Link 推导的路径为 `.overview-grid > section.card.quick-resources > .quick-resource-list > a[href] > span > strong > #text`。链接指向 `/research/projects/adaptive-agents/files?resourceId=<id>`。strong 直接输出 item.title，旁边 small 才渲染翻译后的来源、可用性和同步状态。以下路径是源码还原，CI 未记录完整 DOM。

| 序号和 ID | 原始字段及语义 | 无字段豁免时的扫描结果 |
| --- | --- | --- |
| 1 resource-eval-config | evaluation-config.yaml，配置标题 | yaml 文件格式过滤 |
| 2 resource-run-report | baseline-results.csv，报告标题 | csv 文件格式过滤 |
| 3 resource-run-log | pilot-run.log，本地引用日志，关联 run-reflection | log 不在扩展名集合，pilot-run 也不是夹具 ID，留下 `pilot,run,log` |
| 4 resource-external-metrics | MLflow metrics snapshot，外部连接指标标题，关联 run-legacy | 仅 MLflow 被技术词过滤，留下 `metrics,snapshot` |

[扫描器 L110–305](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/i18n/i18n.test.tsx#L110-L305) 从指定 initialResources 声明提取字面量，两标题均有原值。TreeWalker 取直接父 strong，命中 `.overview-grid :is(strong,...)`。最近交互控件是 a[href]，不会进入无控件分支。它既非实验链接也非文献链接，controlDataFields 无快捷资源标题配对，isDataField 返回 false，短路后根本不调用 isFixtureValue。余下格式规则恰好产生 CI 两串。运行摘要 small 特例与此路径无关。languageLeaks 按字符串去重，不能从两行推断原节点数。

**版本归因。** cd28979 的旧位置与值规则会保留这些标题。48d20ba 引入交互字段配对时已经没有此配对，父版在相同完整 DOM 上也会报。c768c92 增加原位置前置检查，此处原位置为真，故无法把首次红灯归因于这个新增检查。父版 305/305 亦不能证明当时列表已渲染。

## 3. 为什么可能一绿一红

[路由与断言](https://github.com/zyyu1/personal-workspace/blob/c768c927e55f297127a693133c137a417d110b97/src/i18n/i18n.test.tsx#L307-L368) 第三个正例只等 ContinueResearch 的 .context-grid。项目服务先等待 160 ms 和项目快照，未等待 QuickResources 的独立 effect。后者初始 rows 为空，list 经异步 getState、then、setRows 才提交链接。语言组断言同步完成，未建立资源就绪屏障。故先扫描可以缺这四条，后扫描可以出现 §2 结果。不能用 571 ms 总耗时推算两次提交次序。

setupTests 先设英文，文件内 beforeEach 清 localStorage、同步语言、清 fallbacks，afterEach 清 DOM 和恢复英文。此前默认语言测试多次挂载概览，另有任务 reset，路由表先走机会和投稿。DOM 清理不等于 resources 缓存清空。repository.ts 有模块内缓存和初始化 Promise，adapters.ts 在无 indexedDB 时使用内存。未见本例设置假时钟或对这两条种子改名。词表临时增删的用例排在后面。CI 文件完成顺序不能证明跨文件状态污染。时区、日期、worker、冷暖缓存、运行速度和 Node 补丁差异均无单独因果证据。

## 4. 最小独立验证建议 · NOT RUN

仅 PM 新授权后由唯一独立执行者在隔离 Linux、合成种子和全新临时 clone 上串行进行。先取已有 DEV 原日志核对命令、版本、顺序及是否已留 DOM。首组用 CI 版本，记录镜像、锁文件、CPU、TZ、CI 环境变量和实际 worker。无宿主变更、无生产数据、无浏览器重负载、无远端 CI。以下命令均未执行，在精确候选根目录运行，原始输出和退出码逐项存仓外。

```sh
git rev-parse HEAD HEAD^{tree}
git status --porcelain
node -v
npm -v
npm ci
npx --no-install vitest run src/i18n/i18n.test.tsx -t 'has no untranslated UI text or fallback on /research/projects/adaptive-agents/overview$' --maxWorkers=1 --reporter=verbose
npx --no-install vitest run src/i18n/i18n.test.tsx --maxWorkers=1 --reporter=verbose
```

预先各一次，区分孤立与原文件顺序，保留首败，不追绿。两条命令本身不能证明采样时间。另须在同次授权中明确允许仓外只读观测，建议用仓外 Node Inspector 客户端对 Vitest 工作进程设置不暂停的源码映射日志点，不改测试文件。未命中或扰动明显即标未知。记录下列对照。

1. 以同一单调时钟记录本例 render、context-grid 出现、list 返回 ID、首次四条链接提交、进入 languageLeaks 和 cleanup。记录 locale、适配器、四项顺序、文本父链与 href、最近控件、位置、配对、夹具成员和去重前命中。区分空列表、另四条数据、列表已返回但尚未提交。观测器另标侵入性，不能追认历史现场。
2. 独立仓外合成对照只读使用固定扫描逻辑和原种子，分别采集 context 已在而 rows 为空、四条完整、同名标题换到普通按钮三个快照。预测第一组无这两个标题，第二组按 §2 命中，第三组仍报两条。若完整 DOM 不报，先核实际 href、closest、fixtureData、掩码及加载的源码版本。不能改生产逻辑来制造通过。
3. 若确有早扫绿、晚扫红且数据一致，可证明该机制可复现。若仅完整态恒红，确定分类问题，DEV 绿的历史原因仍未知。若结果与顺序相关，先查资源缓存及前序写入。仅在 PM 批准对照时换 DEV Node/npm 组合，其余条件不变，禁止把相关性当作单版本因果。不得自行扩至全套重跑。

## 5. 边界与下一步

[原 S3 §5](I18N-01_S1S2S3_TECHNICAL_DESIGN.md)、[Rev04 §2](I18N-01_G2_REV04_TECHNICAL_REVIEW.md)、[授权 05](EXECUTION_AUTHORIZATION_ADDENDUM_05.md) 保持有效。候选补入原位置必要条件、运行摘要数值与末位单位边界、同格同名交换和属性对照，仍须保留原九词、28+1、真实标题、外移 Source 必报及 manual-req 人工分类。不可翻译资源标题、放开整个链接、加 log 或词表白名单、改阈值、删场景或提前采样。

建议先验证，再由 PM 审校单文件方案。就绪判据须区分有数据项目与空项目，针对前者确认四个真实 ID 已提交后再扫描，不能靠延时。分类方面，若要恢复真实标题的字段识别，须证明仅限原位置、原值及对应项目资源 ID 与标题绑定的直接叶，错配、嵌套控件、同名操作文字和属性仍逐节点检出。相对当前候选增加可通过字段存在范围争议，本单不批准任何新增豁免。PM 须先核 DEC-16 的边界，超出现有授权的配对、文件、用途或冻结判据变动须先取得用户明确决定并另派。无授权保留失败。

本次仅交诊断。18/19、快速离页、已知日历来源投稿返回维持 NOT VERIFIED，保留 A11Y-SR-1。正式 3A、3B、最终 G3、G4、G5、Ready、合并、关闭 Issue 均 HOLD。
