# I18N-01 S1–S3 限定返修开发证据

任务 I18N-01-3A-S1S2S3-REWORK-02，DEC-16=A，PM seq13。固定父提交 cd289790643fd037614f04059839dc2657e37ea4，候选 48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24，tree 3c009f845913d4669406296f3237eae007c4440f。提交作者 yu ziyi。PR #22 OPEN/DRAFT，Issue #21 OPEN。此页记录开发者自验。新 G2 和独立 QA 另行审查。

[PM seq13](https://github.com/zyyu1/personal-workspace/blob/dda060a535001d16d5e05478b7887c9cf20e51d8/docs/bus/PM_TO_EXECUTION.md) · [Addendum 04](https://github.com/zyyu1/personal-workspace/blob/31e76852e894bca1aa52934e17b87260c395cd33/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_04.md) · [冻结技术方案](https://github.com/zyyu1/personal-workspace/blob/bc74329beef3c76b32098cd074aad40ae05ad6c5/docs/handoffs/I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md) · [候选](https://github.com/zyyu1/personal-workspace/commit/48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24)

## 范围与环境

复用原独立 Cloud Execution 窗口及同一独享实例 a6c375498c648191919d1ce6d2625e77。恢复后重新核对 Linux 6.18.64 x86_64、Node 24.22.3、npm 11.19.1、独立 overlay 工作区、空工作区起步的单独干净检出和两远端引用。重新执行 npm ci，分别从固定旧 SHA 和本次候选树构建。Chromium 156.0.8078.79 由仓外 Playwright Core 1.66.1 驱动，可信键盘探针记录 Tab 和 Escape。浏览器只访问本次生产构建回环服务，使用隔离浏览器配置和合成数据。

| 本次路径 | 用途 |
| --- | --- |
| src/components/GlobalCalendarPage.tsx | 日历来路快照、符合原位置的 POP 恢复、按稳定条目 ID 一次归焦 |
| src/features/research/submissions/components/VenueExplorer.tsx | 绑定本次真实直接 PUSH，首次关闭才执行受控返回，保留机会直达和普通查询 |
| src/features/research/resources/components/ResourceInspector.tsx | 同一消息槽的资料、提交期代次与请求号 |
| src/i18n/stage3a-remediation.test.tsx | 保留原 16 项，追加 16 项 S1/S2 |
| src/i18n/i18n.test.tsx | 保留原 52 项，追加 5 项 S3，收窄可见文本豁免 |

增量只含上述五个普通文件。全链差分另存。历史阶段分别为 61、5、12 路径，从原始起点至本候选净路径数 62。冻结文件、旧 QA 记录、既有 CI 与测试原件保留。

## S1 · 日历来路

旧固定 SHA 的诊断记录显示 2027-02 选中的投稿截止日期返回时重置月份和筛选，焦点落在 BODY。本候选只为真实 Calendar 机会入口登记内存快照，目标 state 携带本次标识。目标只绑定匹配路径的直接 PUSH，关闭时登记返回并导航回原历史项。Calendar 在匹配 POP 恢复原视图，在匹配查询提交后只聚焦一次。缺项或查询失败按可见标题回退。加载期间主动移焦会取消本次归焦。普通机会查询继续保留其他查询参数。

真实 BrowserRouter 两语各验证两条共享同一机会 URL 的 Atlas 记录。摘要使用 submission-deadline，全文使用 all。每次在详情内用键盘切语言再发一次可信 Escape。月份保持 2027-02，项目 adaptive-agents，原查询 keep=r5、hash #atlas 与原历史位置一致，焦点分别落在新 DOM 的 calendar-submission:deadline-atlas-abstract 或 calendar-submission:deadline-atlas-paper。另分别核对两语普通 query 关闭、无来源机会直达、有效投稿及无映射投稿，六条直达均聚焦预期标题。测试覆盖关闭按钮、缺项、失败、延迟加载主动移焦与无可信来路的有历史项 PUSH。已有站内来路的投稿记录及快速离页仍是 NOT VERIFIED。

[固定旧 SHA 的诊断](https://github.com/zyyu1/personal-workspace/blob/dba578b342794cd1f2a7cad0bc759c3fbc060ac2/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_DIAGNOSTIC_DEVELOPER_EVIDENCE.md)

## S2 · 复制提示归属

每次提交的资源 ID 变化或卸载使前一选择代次失效。一次用户复制对应一次写入请求。回调仅在其资源、代次和请求号当前时更新提示，新发起复制或同槽更新使前一复制不能覆盖。复制真实动作、原链接和现有翻译沿用。

真实 ResourceCenter 两语重新验证 Chromium 原生写入和隔离延迟 Promise 两组。A 为 evaluation-config.yaml，B 为 pilot-run.log。B 保持自己的 resourceId、标题和同一个详情 DOM 节点，A 的提示在 B 不出现，语言切换仍留在同一按钮，每组一个 A 写入。集成回归另覆盖延迟拒绝、B 先完成、A→B→A、关闭后完成、同 ID 的正反完成顺序、早期结果在最新未决时隐藏、较新的 raw 消息及切换语言。

## S3 · 数据字段与控件

收窄可见文字的数据豁免至确定字段，并用最近交互祖先核对直接结构。原夹具、token 掩码、属性判断和 28 条有效路由保留。在同容器、同名固定夹具 Source、Artifacts、Experiments 下，断言裸按钮、嵌套按钮、按钮 span、role 链接、无字段标记的 span 与 aria-label、title、placeholder、alt 各片段命中，明确数据叶免报。Read_Now 不受夹具豁免。依原诊断对照，Atlas Artifacts、项目阶段 Experiments 属于已知数据位置，Embodied 手工分类 Source 仍保留原值和扫描命中。结论限于扫描覆盖。

## 命令、浏览器与首次异常

| 命令 | 结果 | 经过秒数 |
| --- | --- | ---: |
| npm ci | 通过（227 个包） | 10.835 |
| npm run typecheck | 通过 | 15.814 |
| npm run lint | 0 errors，12 既有 warnings | 5.800 |
| npm run build | 通过 | 16.647 |
| npm test -- --run | 14 文件，305/305 | 77.334 |
| git diff --check | 通过 | 0.005 |
| git diff --cached --check | 通过 | 0.004 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 4.377 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 3.785 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 4.042 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 3.961 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 3.826 |

新干净 npm ci 的原始耗时见 resumed-npm-ci.log。21 项新增回归的逐项记录见 three-regressions.log。本轮 S1/S2 真实浏览器核验 16/16，其中 6 次为预期直达回退。三尺寸双语原开发浏览器回归 72/72，Progress 120/120，009 新建与卡片归焦 60/60。两语实际可用宽 375 px 的时间线对照通过。原 009 smoke 30 项、0 失败，原脚本摘要带 GitHub runner 标签，本地实测环境是上述 Codex Cloud。

最初的严格字段原型把部分真实数据叶识别为漏译，首轮扫描日志已留存，最终按叶字段补足精确结构。集成测试的首轮英文角色定位和中间扫描失败均保留。首轮 Chromium 探针快照没有序列化 hash，虽浏览器 URL 等待已包含 hash，探针自己的字符串断言因此失败。仅修正仓外采集后复核，最终逐次保留了完整 URL 和焦点。未改等待阈值或补发 Escape。

Vite 对入口及四个直接 modulepreload JS 分项 gzip 去重加总。固定旧 SHA 184.58 kB，本候选 184.59 kB，差值 +0.01 kB。Calendar 页面仍单独分包，机会 chunk 引入此日历模块的窄契约。压缩口径使用 Vite 分项显示值。

## 新 exact HEAD 自然 CI

I18N-01 CI 自然 pull_request，run 52748905399，attempt 1，job 163260584839。run、job、checkout 与 Tested HEAD 均为 48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24。

[自然 CI](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399) · [作业原始日志](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399/job/163260584839)

| 步骤 | 名称 | 结果 |
| ---: | --- | --- |
| 1 | Set up job | success |
| 2 | Checkout exact PR head | success |
| 3 | Setup Node | success |
| 4 | Record tested SHA | success |
| 5 | Install (npm ci, committed lockfile) | success |
| 6 | Typecheck | success |
| 7 | Lint | success |
| 8 | Build | success |
| 9 | Test | success |
| 10 | Diff check against PR base | success |
| 11 | Browser smoke (cloud Chrome, 1440/1024/390) | success |
| 21 | Post Setup Node | success |
| 22 | Post Checkout exact PR head | success |
| 23 | Complete job | success |

正式 3A、3B、最终 G3、G4、G5、Ready、合并、关 Issue 继续 HOLD。18/19 为 NOT VERIFIED，保留 A11Y-SR-1。此前 257/258 首败仍为历史记录。探针与原始材料在仓外独享目录 pw-r5-evidence。

| 证据 | SHA-256 |
| --- | --- |
| resumed-npm-ci.log | bc5b348e4057a1beee4eb0eba8522330d52b013f28e193a84c55d38303d51744 |
| resumed-base-build.log | bf95653c4c0428b7e8fbcdab335aa584aa7657ba8e81e35e959ae0bbfb5a2ac5 |
| typecheck.log | c66b9f1b5544b94b2963e02611a0e6599fcf0820e7c2552eec88a1895e2293e8 |
| lint.log | 33f336393c51398e594c2ce7f97d46f40b934f7df5ddcbd9c6d434f12b8425c2 |
| build.log | f05b92b7de75f650acfd2ee7889404d8ab39650eea946faa538dda9e9486f035 |
| npm-test.log | e2b1d087a6af5898f19b969bf2a5d915f6ed15553f9977e58d8d56e2f21fb041 |
| diff-scope.log | 3c973891016c8a70c8bf532d18401b35977b92b6ec46bac2b9c19d9697cfbc5e |
| three-regressions.log | 1687ca9792e6118dc3fa050ced991141a01b62c7e2203688efa0185e8b82e9f8 |
| gzip.json | c3794bbab42cf6a747acd395174e87d6ee18d319b925d2feaec782855437925d |
| browser.jsonl | 3ef895df971c5d70ddea6922a728034d37f963f7477ce4760fa057d96eba0e8b |
| browser-final.jsonl | e2f9f66c400969f3fc2c42d43a62a7a50b5908a89232f58e9845633ffd1d8a63 |
| interactions-final.jsonl | 284b27628ed130d80267ab4e93e8cca29f2673f051fac62c20f8c7192e9cb861 |
| scanner-first.log | 4a605d2d1afa47c2ec47b25ea8466b91b4a105d7f4f5f38d069185090d626c14 |
| scanner-baseline.jsonl | 49537fce163f048fdc001488887c72e169ee14edef01eea1ad48c823e2dfdf9c |
| regression-browser.jsonl | 754517e6db882a3158b6585f51bc46ea874a2cc51a84e35b4dc8596278792d7a |
| progress-regression-1440x900.jsonl | 6f24da8e4de0edc2ad96fb0ceace1cf9ac0a87c820b002f4ad67558ca500bdc6 |
| progress-regression-1024x768.jsonl | a06c2f7d8cf75ef403ee6538d284185f2897d26aa6f3f5ba5aadf1c9d86627c6 |
| progress-regression-390x844.jsonl | 66a1ab7818e3c365a3dd5d45bb178c26930926b889e149be09818cb53acf4c2a |
| timeline-375.jsonl | 2a2b1f424ab4e9dfc104bd765cae6b536e33a1e7ec573ce64800330409ce4635 |
| module-009-smoke.jsonl | e7ff0811d91381696741c11ec51ce89e5535e889cf9102ccb982a54ca07128cd |
| ci-run.json | abe5ddcd485d0d82e2e187e038d895559bffcd0f5596763541b69612ddf712bf |
| ci-jobs.json | 4aa5b7993d2f493fb1e7a181fb3f5c1489e858178510b5bdea5e06970a9d3f1e |
| ci-job.log | aa68efff78f22aa077818272a8d6898c212ba2da5eee8845fcf9f08f75095249 |
