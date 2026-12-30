# I18N-01 S1–S3 限定开发诊断

任务 I18N-01-3A-DIAG-S1S2S3-01，Execution seq7 / PM seq11。以下是固定候选的诊断证据。既有 G2 PASS 仅归于此固定候选。正式 3A、3B、最终 G3、G4、G5 继续 HOLD。
[正式派单](https://github.com/zyyu1/personal-workspace/blob/cf58c96ed83dbdc6467fe62cc6fb9f79c982a32e/docs/bus/PM_TO_EXECUTION.md) · [Board R29](https://github.com/zyyu1/personal-workspace/blob/5d7a45a9f29e63b091f14eefd4615f75691851bf/docs/DECISION_BOARD.md) · [静态 QA S1–S3](https://github.com/zyyu1/personal-workspace/blob/9fb301fadac21c447f86f53d15f435babfcd74ef/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md)

| 项 | 结论 |
| --- | --- |
| S1 | **confirmed**。中英文均返回 Calendar URL，但月份和来源筛选重置，Atlas 原按钮脱离 DOM，焦点落到 BODY。无来源直达的三组落点与标题归焦对照，两语均符合预期。 |
| S2 | **confirmed**。中英文均在资料 B 下看到资料 A 的复制成功提示。真实写入完成后换选中项和先换选中项再完成隔离 Promise 两条路径均复现，每组只写一次。 |
| S3 | **confirmed**。对于存在于夹具中的 Source、Artifacts、Experiments，同一容器内的嵌套按钮可见文案漏报。独立裸按钮和属性对照能检出。 |

## 锚点与环境

原 R4 Execution 会话恢复到同一独享 Codex Cloud 实例 a6c375498c648191919d1ce6d2625e77。Cloud 状态为 running/connected，任务工作区为 overlay，未连接其他工作站。旧 R4 原始归档 SHA-256 复核为 1fb406573a76576e2b8d59713330835634c91f9cc353874f6483f72d0d3832ca，保留原件。

候选 cd289790643fd037614f04059839dc2657e37ea4，tree 94db205d7a01e64bc0730a2f34db8852ddd6f1c1。Git 双引用、PR #22 和本次新 clone 均匹配。PR OPEN/DRAFT，Issue #21 OPEN。main 为 5d7a45a9f29e63b091f14eefd4615f75691851bf，seq11 OPEN 接续旧 seq6 DONE。PWS-GOV-02 blob 与 R4 核验版本一致。

新 clone 内独立执行 npm ci 和 npm run build，回环端口 4175 只提供本次生成的 dist。候选检出干净。本次 Linux 6.18.64 x86_64，Node 24.22.3，npm 11.19.1，仓外 Playwright Core 1.66.1 驱动 Chromium 156.0.8078.79。新上下文为 1440×900、DPR 1、UTC，保留真实时钟和合成演示数据。探针只访问回环服务。没有执行全量测试、旧 3A、远端 CI 或产品修改。

## S1 · Calendar 原始记录返回

每语种一个新上下文。由资料页用原生 Tab 和 Enter 进入 Calendar。当前月为 2026-12。用下一月按钮的两次 Enter 到 2027-02，用原生选择键设来源为 submission-deadline。Tab 到 Atlas 摘要登记条目的原始记录按钮，Enter 进入机会详情，再发一次可信 Escape。两语的每次 Escape 在 interactions.jsonl 均只出现一次，未调用脚本 focus。记录了 performance.now()、浏览器时间原点、路由、历史索引、按键、控件身份和焦点。

| 阶段 | 中文 | 英文 |
| --- | --- | --- |
| 打开前 /calendar，idx 1 | 2027年2月，投稿截止日期。Atlas Research Conference · Abstract registration，14日、AoE、已核实。焦点为“打开来源”。另可见 Full paper。 | February 2027，Submission deadlines。Atlas Research Conference · Abstract registration，14、AoE、verified。焦点为“Open original”。另可见 Full paper。 |
| Enter 后，idx 2 | /research/venues/venue-atlas/opportunities/opp-atlas-main。标题 Atlas Research Conference，焦点为“关闭投稿机会详情面板”。 | 同一 URL 与标题，焦点为“Close opportunity inspector”。 |
| 单次 Escape 后 /calendar，idx 1 | 2026年12月、全部来源、可见条目 0，显示“本月没有条目”。活动元素 BODY。原 Atlas 按钮 isConnected=false。 | December 2026、All sources、可见条目 0，显示“No items in this month”。活动元素 BODY。原 Atlas 按钮 isConnected=false。 |

原始快照以 calendars[1] 记录日历来源和选项值。快照中的另一项 source 由通用选择器取到项目下拉框，不用于上述判断。原始记录保留。

**无来源对照。** 三个 URL 各用新上下文直接进入，idx 0。机会直达退出到 /research/venues，焦点为“会议期刊浏览 / Venue Explorer” H1。映射有效的 /research/submissions/submission-atlas-draft 退出到 /research/projects/adaptive-agents/submissions，焦点为“投稿 / Submissions” H2。无映射的 /research/submissions/diag-no-mapping 退出到 /research/venues，焦点为会议期刊页 H1。中英六条均见关闭后的可见标题获焦。无来源的 BODY 焦点或站外返回在这六条未复现。有来源的投稿记录返回和快速离页为 **NOT VERIFIED**。

**建议路径。** S1 最小复现支持另行授权 GlobalCalendarPage.tsx 与 VenueExplorer.tsx。Calendar 可让月份、来源和项目随返回路由恢复，并按已有 item.id 归焦，条目仍不可用时用可见标题。机会关闭只在有明确站内来源时走受控返回，保留直达 fallback。当前 CalendarItem 已暴露 item.id，复现未显示需要改 globalCalendarService.ts。若 Design 统一两类深链返回契约，可再评审 App.tsx，区分已观察的机会路径与待证投稿路径。
[Calendar 源](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/components/GlobalCalendarPage.tsx#L12-L19) · [机会关闭](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/submissions/components/VenueExplorer.tsx#L23-L30) · [CalendarItem 构造](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/services/globalCalendarService.ts#L54-L58)

## S2 · 复制提示归属

以资料列表打开 A（evaluation-config.yaml，/resources?resourceId=resource-eval-config），用原生 Tab/Enter 复制，再指针点 B（pilot-run.log，/resources?resourceId=resource-run-log）。记录 A 和 B 的标题、URL、同一详情 DOM 节点、当前焦点和写入调用。每条结束时点击面板内另一语言组按钮。原生组探针记录调用后委托给 Chromium 的实际 writeText，使用本次合成链接和本次上下文的权限，未读取剪贴板。延迟组在新上下文替换 writeText 为可控 Promise。

| 条件 | B 选中时 | A 完成后及切语言后 |
| --- | --- | --- |
| Chromium 原生 writeText 已完成，两语 | 标题和 URL 都指向 B，详情为原连接节点。已显示 A 的 workspace://resource/resource-eval-config。 | 反馈在“已复制安全链接”与“Safe link copied”间切换，链接仍指 A。 |
| 隔离延迟 Promise，两语 | 标题和 URL 已指向 B，详情为原连接节点，提示为空，A 未结算。 | 在 B 下释放 A 的 Promise 后出现指向 A 的成功提示。切语言仅更换提示文本，URL 仍指 B。 |

每语每组 writeText 计数为 1。选 B 后活动元素为 BODY，切语言后焦点留在被操作的语言按钮。未观察到 B 复制请求或因切语言再次写入。拒绝时换资源、同资源并发复制和其他提示槽为 **NOT VERIFIED**。

**建议路径。** 优先只改 ResourceInspector.tsx，将已显示提示与异步完成同时绑定资源 ID 和最新请求编号，并验证换选中项后的旧状态不可渲染。可在授权后于 stage3a-remediation.test.tsx 增加真实 ResourceCenter 换选中项集成夹具。仅当采用按资源重新挂载方案时才需评审 ResourceCenter.tsx 的实际修改及归焦。
[列表选中](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceCenter.tsx#L23-L36) · [提示状态](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/features/research/resources/components/ResourceInspector.tsx#L11-L32)

## S3 · 数据容器的嵌套控件

从候选 Git blob 抽取扫描器原函数、选择器和固定夹具声明。通过新的依赖安装提供的 TypeScript 和 jsdom 在仓外执行原扫描逻辑，未加宽数据集或改阈值。每个词分别以裸按钮、数据叶节点、嵌套按钮、嵌套按钮含 span、嵌套按钮且带属性运行，共 20 个合成对照。

- Source、Artifacts、Experiments 都已存在于固定夹具。在 .literature-main td 下，数据 span 获豁免，按钮文字和按钮子 span 也同样获豁免。容器外相同按钮可报。内嵌按钮上的 aria-label 和 title 则各自可报，可见文字仍漏报。
- Read_Now 不在夹具里。相同位置的按钮文案及属性均能报，说明这不是容器内所有字符串都被跳过。
- 真实中文 DOM 对照显示 Atlas 要求分类 Artifacts（.official-req）及项目任务的阶段名 Experiments（.task-table td）保留原数据并被识别为数据节点。Embodied 机会的 Source 属于 .manual-req 数据分类，原选择器对该叶节点会报。这说明真实字段的豁免依赖具体 DOM 位置。当前诊断没有定位生产中的 Source 界面按钮漏译。
- 首次真实 Experiments 数据采集错误使用 td small，超时记录保留。按源码改用任务表第四列 td 后提取到真实数据。合成反例和前两项真实采集保留首轮。

**建议路径。** 仅在 src/i18n/i18n.test.tsx 收窄同名数据豁免。先识别交互控件，再对明确数据叶节点与明确用户标题字段放行。在同一容器断言数据叶不报、可见控件和属性应报。
[扫描器及选择器](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L108-L159) · [实际扫描分支](https://github.com/zyyu1/personal-workspace/blob/cd289790643fd037614f04059839dc2657e37ea4/src/i18n/i18n.test.tsx#L182-L235)

## 原始证据

原始日志和仓外探针保存在本次独享工作区的 pw-s1s2s3-evidence。browser.jsonl 为 12 组受控浏览器结果，interactions.jsonl 为 212 条按键、焦点、剪贴板及快照记录。scanner.jsonl 为固定扫描器锚点和 20 项合成对照。scanner-real-dom-final.jsonl 与 scanner-real-final.jsonl 是实际 DOM 叶节点及扫描对照。截图保留两语 S1 首次失焦和 S2 首次错归属。Windows、真实读屏、多视口正式矩阵为 **NOT VERIFIED**。

| 文件 | SHA-256 |
| --- | --- |
| verified-anchors.txt | 3624d3a25a22e905480696fc457a12692d592ed08a8f0013bd2e9ab399076e3a |
| chromium-preflight.json | e2d0b7ecc8b277d712f4f9e80258403d8515390e7062c8c03e6eebeeaa9263c4 |
| build.log | 3f26aea3151661a6d5e0c1d448e6dc9fa326210acc16a4a2753de1c0cb1248aa |
| dist-sha256.txt | 3333e095f655528508b19a408922d276979a67e74d9d82d96b45009b8a223c9c |
| browser.jsonl | 03215f68b00b6cd099367a17dbcadffc5829fb4f18393abcb397ae941e0ea4d6 |
| interactions.jsonl | 33493f2a70aee72764b08d4651a44325e99cf41a6462d16dd9c9a1720265c99b |
| scanner.jsonl | 49537fce163f048fdc001488887c72e169ee14edef01eea1ad48c823e2dfdf9c |
| scanner-real-dom.jsonl | 31b10fdb502578b0f5f33eca23c0957af665c7ae996fb85969a86109580c641c |
| scanner-real-dom-final.jsonl | 32456638f5a904696cb902bf59c8f7db6a4e880ebd8cdfe95b8034f2c4c8733d |
| scanner-real-final.jsonl | ac433df096723f8c82d5711ba55293064b002bb1f2880b4e3437b6176c447300 |
