# I18N-01 · S3 精确资源字段 · 独立限定 QA

2026-12-31 CET · 原生 Dot GPT-6.2 Sol High · Review Only · I18N-01-QA-S3-EXACT-REV05。

**结论：限定静态技术复核 PASS，独立实际运行 STOP / NOT RUN。** 本轮未发现 P0/P1 或经复现确认的产品回归；下文一项 P2 是测试证据覆盖提示，不是实测缺陷。G2 由 PM 已裁定且仅适用于固定候选；本报告不构成正式 3A、3B 或 G3，不记正式矩阵通过数。

## 1. 授权与锚点

- [PM_TO_QA seq8 OPEN](https://github.com/zyyu1/personal-workspace/blob/f1123af3eea7ee08d3ebd6dfdeab0cdcd11384f2/docs/bus/PM_TO_QA.md)、[Board R47](https://github.com/zyyu1/personal-workspace/blob/e7f978eed4550136898b226670a9c2e22fcd4e28/docs/DECISION_BOARD.md)、[限定授权](https://github.com/zyyu1/personal-workspace/blob/2941a8b07c41b9504f8ae7edaa331e1838ccac0d/docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md)、[Design 复审 05](https://github.com/zyyu1/personal-workspace/blob/6541438ec77b3c98e0bf713f1f04ca16a914fc4e/docs/handoffs/I18N-01/I18N-01_G2_REV05_TECHNICAL_REVIEW.md)。对照 PWS-GOV-02、QA_WINDOW_START、冻结设计及 QA 计划、QA 附录 01–04、执行原授权及附录 01–07。旧版本的 SHA 不替代本单唯一候选。
- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT。独立读取 PR API、Git 数据 refs/pull/22/head 与 refs/heads/i18n-01，审前和写报告前均等于 `db24d17f510339c566b225f6e2b42a3c00204261`（不拿合成 merge SHA 当候选）。Git 对象 tree `e9cbbf292f9496126cf3477781f57c3849f640a4`、唯一父 `c768c927e55f297127a693133c137a417d110b97`。QA 没有可证候选本地 checkout，远端核对不等同 git ls-remote 加 checkout 的实测入场条件。
- 从原起点 `cec428511eec1060f838feece68f8c32cc83e74d` 比对非截断递归 Git trees 与完整 commit 链：9 个单父追加，Git 对象作者均为 `yu ziyi`。初版累计 61 路径；后续逐段净变化 5 / 12 / 5 / 1 / 1，最终净差 62。返工路径与附录白名单对应；03 的条件路径 LearningProgressView 在返修段未改。末段 +226/-9 只改 `src/i18n/i18n.test.tsx`，100644 → 100644，blob `e24fa1bf8bc5f82403c7097d87c667e5dc3011b1` → `7c9b999ce3c1740ae752b3357b1b877a2337e2f0`。原有 12 个测试文件 blob 均未改。依赖/锁、持久化、schema、种子及冻结文档无变更。初版唯一 workflow 例外 `i18n-01-ci.yml` 与原 `module-009-ci.yml` 独立逐行只有获准的 name、concurrency.group、head_ref 三处不同；原 workflow blob 不变，固定 action、同源 guard、`contents: read`、exact checkout、无凭据保留、无部署或额外写权限。历史英文测试初始化及 smoke 只加固定英文 locale。

## 2. S3 源码逐项核对

对照[精确字段合同](https://github.com/zyyu1/personal-workspace/blob/bd4cf07291fbc8769c2615610c976f4bf5aab500/docs/handoffs/I18N-01/I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md)，以及候选 `globalResourceService.ts` L21–25 与 `QuickResources.tsx` L8 的未改产品源。

| 项目 | 独立静态结果 |
| --- | --- |
| 正投影与固定身份 | L333–361 只在本次连接根内取唯一指定卡和直接列表，取全部直接子项（额外非链接也不能悄悄滤掉），按固定顺序逐项核 4 个直接链接、原始 href、span/strong/small 结构及完整标题。L279–295 同时锁 route、根包含、节点连接、文本父对象、原数据位置和原夹具值、原始唯一文本、原 href/行身份及最近控件；不以标题形式、后缀或任意链接替代。 |
| 等待和扫描 | L420–458 原 4000 ms 预算内等待当前根的路由目标与实际四链接就绪，不靠 Promise 完成、固定睡眠或漏译状态；同步复核后扫整页并逐原始节点要求恰一命中且有资格。中文 locale、回退集及漏译同为必过，L711–713 独立反例验证任何一项非空都会失败。空项目仅原就绪和零链接，不等待四条。原测试上限 15000 ms。 |
| 错位、嵌套与属性 | L298–321 快捷卡/列表内失败只能进原词法扫描，丢 href 或错位不回落到泛 `.overview-grid strong`；attribute 不走新豁免，原属性模板/词法掩码及旧允许列表不变。L603–709 覆盖缺/重/乱/额外、错误根/项目、ID 或标题交换、绝对/错编码/重复参数/缺 href、role/tabindex/contenteditable、拆分节点及同名按钮、链接、small、嵌套与四种属性。错位 yaml/csv 用身份/资格拒绝的独立断言，不用零词假证明。 |
| 原断言和真实同格 | 末段 diff 未删除原场景；旧两个空数组断言合为结构等价的双零要求。28+1、九词含 Read_Now、两类深链、FTP、空项目和目录切换保留。L558–585 是真正同一 td（显式验证相同 td），原数据叶与嵌套控制搬移前后按节点和属性逐项核；不会把 L482–503 的分格基线误算作同格。Read_Now 在叶位置仍报告，运行摘要的位置与原值、Source、ratio/percent 片段边界继续严格。 |
| S1/S2 历史回归 | 末段未改业务及 `stage3a-remediation.test.tsx`（blob `611addc484de2e08271abe892149df9b5b1f308f`）。L279–353 保留日历窗口/来源/项目查询及 hash、同一机会不同原行、缺/失败标题回退、主动移焦和不可信来源反例。L356–455 保留 A→B→A、迟到成功/失败、双请求竞争、最近状态语言切换及副作用次数。CI 读到该套 32 项通过；不是独立真实浏览器复现，不消除已知 NV。 |

**P2（非阻塞代码结论／补强证据）**：快捷卡新反例在 L695–698 对同名四种属性做逐属性断言，随后 L701–708 交换节点只重取文本资格与词片段，不重取交换后的快捷卡四属性。静态分支 L303/309 没有让这些属性继承资格，历史同 td 双次属性断言还在；建议日后合格独立现场的同次交换追加观察四属性，不据此宣称已观察到漏检，也不要求现在改候选或重跑。

## 3. 现有原始 CI 与历史记录（不是 QA 自测）

- 独立读取 GitHub Actions [run 52884982381](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381) attempt 1 / [job 163722735609](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381/job/163722735609) 原始日志。pull_request、checkout 与 Tested HEAD 均等于固定候选，runner Node 24.24.0 / npm 11.21.3。14/14 步成功（含全部 cleanup），lint 0 errors/12 warnings，14 files / 317 tests，i18n 69、返修 32、StudyLearning 24；三尺寸云端 smoke 30 检查、0 失败，不是 Windows 真机。
- 原日志在进程 `4236.474887 ms` 仍为零条，`4241.992878 ms` 首报四条；`4245.279468 ms` 同步扫描前再次核验：evaluation-config.yaml、baseline-results.csv、pilot-run.log、MLflow metrics snapshot 逐条匹配准确 ID/href。扫描日志 `4396.787528 ms` 四条 eligible 且 words 全空，leaks 与 missing 双零。该证据来自完整 App / MemoryRouter 的 CI 覆盖用例，不是 QA 自己运行的真实 Chromium，也不证明历史时序因果。
- 独立保留原 [S3 首败](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048) 的父 SHA 311/312（原两条 title 命中）与 [StudyLearning 首败](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 的 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 257/258（L200 归焦）。候选 317/317 不覆盖旧失败，未发起任何重跑；历史差异和根因仍 NOT VERIFIED。
- [开发证据](https://github.com/zyyu1/personal-workspace/blob/97dc34bfea3e66130a6296ecf6c6f189cf358482/docs/handoffs/I18N-01/reports/I18N-01_S3_EXACT_RESOURCE_FIELD_SEQ23_DEVELOPER_EVIDENCE.md) 的真页面修前 2 条命中、修后双零及保留的 red.patch、原始探针 stderr/终端证据为执行报告所载，QA 未独立获得那些仓外原件，不能确认其内容或重新验签/哈希。Joy 04:33:27 CET 的 R47 追认仅指 Chromium 启动前仓外定位脚本首次失败并留存首败后修正继续，不追认原过程合规或为以后开放例外；附录 07 停止条款原样有效。

## 4. 实跑入场 STOP / NOT RUN

在原生 Dot 的现有独立 Linux 6.18.64 x86_64 做只读预检：`node --version` 为 `v24.24.0`、`npm --version` 为 `11.21.3`。工作区受执行权限限制为只读；当前根无可核验候选 git checkout，受控工作区浅层的对应项目目录未出现。PATH 虽有 `chromium` 启动器，`chromium --version` 退出 127（实际 Chromium 程序文件缺失），所以不能证明可运行的真实浏览器。没有取得合格 checkout、可用 Chromium 或可独立保存的运行证据；未安装/下载、借 Execution 环境、改设置或迁移。S3 独立靶向和相关浏览器验证均 **NOT RUN**。

后续若要补实测，由 PM 确认现成独立合格 Linux、可工作的真实 Chromium、精确只读 checkout/可保存所需独立产物及允许范围，再按新单只跑授权范围。此刻正式 3A/3B、最终 G3/G4/G5、Ready/merge/Issue 关闭仍 HOLD；18/19、快速离页、已知来源日历投稿返回 NOT VERIFIED，A11Y-SR-1 不变。
