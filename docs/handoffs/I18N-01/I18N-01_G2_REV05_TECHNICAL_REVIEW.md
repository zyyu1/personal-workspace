# I18N-01 · G2 技术复审 05 · 快捷资源标题

Design · 2026-12-31 · `I18N-01-S3-EXACT-RESOURCE-FIELD-G2` · [R45](https://github.com/zyyu1/personal-workspace/blob/7bcc43d33ed391a7072d6b336010a7a7392984e1/docs/DECISION_BOARD.md) · [seq19](https://github.com/zyyu1/personal-workspace/blob/8ce76f8f778e6b3da147c2623ef276c982af9418/docs/bus/PM_TO_DESIGN.md)

**技术符合性建议 PASS，正式 G2 建议 HOLD，回报 STOP。** 在本次静态审阅范围内未发现需再次改候选的缺陷。PM 需先处理 §5 的总线水位与执行过程例外。未运行测试、重跑 CI 或签发 QA。

## 1. 锚点与范围

[PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT。PR API、分支及 pull head 同为 `db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。唯一父 `c768c927e55f297127a693133c137a417d110b97`，父 tree `c8c5aae0f275dedd719c8303c62294e78c7caf46`。作者 `yu ziyi`。[增量](https://github.com/zyyu1/personal-workspace/commit/db24d17f510339c566b225f6e2b42a3c00204261)仅 `src/i18n/i18n.test.tsx`，100644，+226/−9。与 [06](EXECUTION_AUTHORIZATION_ADDENDUM_06.md)、[07](EXECUTION_AUTHORIZATION_ADDENDUM_07.md) 的路径一致。产品、夹具声明、依赖、配置、workflow 和其他测试零增量。起点 cec4285 以来净差 62 文件。

[Execution seq13](https://github.com/zyyu1/personal-workspace/blob/f00265b2cb2bbe652fdc85859d709ecc22766962/docs/bus/EXECUTION_TO_PM.md)、[开发报告](https://github.com/zyyu1/personal-workspace/blob/97dc34bfea3e66130a6296ecf6c6f189cf358482/docs/handoffs/I18N-01/reports/I18N-01_S3_EXACT_RESOURCE_FIELD_SEQ23_DEVELOPER_EVIDENCE.md)及[PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8241628718)锚点相符。报告提交只追加 seq23 文件，保留 085760d 的 seq12 STOP 记录。

## 2. 对照[固定设计](https://github.com/zyyu1/personal-workspace/blob/bd4cf07291fbc8769c2615610c976f4bf5aab500/docs/handoffs/I18N-01/I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md) §§2–5

| 检查 | 源码结论 |
| --- | --- |
| §2 投影 | [L333–373](https://github.com/zyyu1/personal-workspace/blob/db24d17f510339c566b225f6e2b42a3c00204261/src/i18n/i18n.test.tsx#L333-L373) 固定 adaptive-agents 的四对 ID、原题。已连接根内唯一指定卡及直接列表，取全部直接元素子项，逐索引核四项。原始 getAttribute('href') 严格等于项目 files 路径和唯一编码 ID，错序、错项目、额外参数或编码别名均失败。 |
| §3 直接叶 | [L277–323](https://github.com/zyyu1/personal-workspace/blob/db24d17f510339c566b225f6e2b42a3c00204261/src/i18n/i18n.test.tsx#L277-L323) 核路由、当前 container 包含、连接状态、原 dataNodes、原值及精确 fixtureData 成员。唯一直接 span 内为 strong 后接 small。strong 仅一个文本子节点，父子对象、首节点、原文、片段、全文和对应行标题相等。最近控件须为该链接，链接、span、strong 的 role、tabindex、contenteditable 均被拒绝。 |
| §3 错位和属性 | 快捷卡或列表内判定失败直接进入原词法检测，缺 href 也不能退回普通 overview strong。small、兄弟、嵌套操作无连带豁免。属性不走标题分支。没有放开普通链接、词表、格式掩码或阈值。yaml、csv 即使无词命中也独立检查资格。 |
| §4 就绪 | [L420–458](https://github.com/zyyu1/personal-workspace/blob/db24d17f510339c566b225f6e2b42a3c00204261/src/i18n/i18n.test.tsx#L420-L458) 只对目标概览在原 4000 ms 内联合等待投影与当前根目标。扫描前同步再核，逐节点全页采集，每个标题恰一次且资格为真。等待不依赖漏译消失，未延长 15000 ms 上限。空项目走原目标并断言零列表链接，未等四项。 |
| §4 回退 | 保留语言组并增加 zh-CN 检查。leaks 和累计 fallbacks 同时断言，两种单独失败有反例。原 beforeEach 之外没有中途清空。资格断言若先失败，可能先于最终汇总抛出，但不会错误放行，扫描前日志已有 fallback 快照。 |
| §5 回归 | [L590–716](https://github.com/zyyu1/personal-workspace/blob/db24d17f510339c566b225f6e2b42a3c00204261/src/i18n/i18n.test.tsx#L590-L716) 新增五项，覆盖缺、重、乱序、额外行、错根/路由/值、缺参、绝对地址及错 ID。后两标题分别测伪装控件、错位、拆分、嵌套、属性和节点互换。按节点检查四种属性，换位后重判文本资格与操作命中。属性未在每次换位后逐一重采，建议独立 QA 补看。 |

原 64 项保留，路由目标选择范围收窄至本次容器，原两条空数组断言合为等价结构断言。28+1、九词含 Read_Now、文献同格交换、运行摘要数值与末位单位、深链、FTP、空项目按钮及目录切换均保留。未修改测试之外的真实数据。

## 3. 先红后绿与证据等级

开发报告记录真实 App / MemoryRouter 在保持旧分类、仅增加等待和观察时，单例和文件顺序各自从零链接到四项，扫描前再核。进程内四项出现 → 扫描复核分别为 3307.567 → 3347.474 和 5696.377 → 5703.461 ms。两次退出 1，文件 63/64。第 3 项 pilot-run.log 报 pilot/run/log，第 4 项 MLflow metrics snapshot 报 metrics/snapshot，fallback 均 0。修后对应 3055.267 → 3137.375 和 6237.163 → 6246.372 ms，单例 1/1、文件 69/69，双零。以上为开发记录，各进程时间不可横比。

**NOT VERIFIED**：仓外 red.patch、原始红绿日志、探针、归档及其散列未独立取得。报告可核对时序和结果，不能独立证明修前补丁只含等待及观察。本次新 CI 可直接证明修后路径。[旧自然 CI 311/312](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048)、历史 257/258 均保留。[诊断 02](https://github.com/zyyu1/personal-workspace/blob/0a9c2aaf4fa309e01e97d94e137020cc861b3672/docs/handoffs/I18N-01/reports/I18N-01_S3_CI_DIAG02_DEVELOPER_EVIDENCE.md) 的早扫与本轮强制就绪后的红灯不能还原历史 DEV 和 CI 各自的 DOM，历史因果 NOT VERIFIED。

## 4. §6 开发与独立核读 CI

开发者报告原独立 Linux 实例、官方签名与校验和核对、临时 Node 24.24.0 / npm 11.21.3、Chromium 156.0.8078.79，回报称已清理。报告列 npm ci、类型、lint、构建、全套 317/317、差分检查、StudyLearning 五轮各 24/24、双构建一致、S1/S2 16/16、S3 双语对照及手工 Source 保持命中、三尺寸 72/72、Progress 120/120、009 归焦 60/60、375 px 双语和 smoke 30/30。运行时来源核验过程、隔离、临时 PATH 与清理、各轮原始输出、dist 全量散列和浏览器轨迹均未独立验证。

独立读取 [run 52884982381](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381) 和 [job 163722735609](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381/job/163722735609)。pull_request attempt 1，run/job head、checkout ref、Tested HEAD 一致。14/14 步成功，lint 0 错误 12 警告，14 文件 317/317，i18n 69、返修 32、StudyLearning 24，云端 smoke 30 项零失败。入口与四项预加载按 Vite gzip 显示值为 122.89 + 55.82 + 3.96 + 1.32 + 0.60 = 184.59 kB。

CI 原始日志进程时间 4236.474887 ms 仍零行，4241.992878 ms 出现四项，4245.279468 ms 扫描前相同。依次是 resource-eval-config / evaluation-config.yaml、resource-run-report / baseline-results.csv、resource-run-log / pilot-run.log、resource-external-metrics / MLflow metrics snapshot。四条 href 均为指定项目精确路径。4396.787528 ms 输出四个 eligible=true、words=null、leaks=[]、missing=[]。该次真实路由测试没有在零行时通过。

## 5. 回 PM 协调

- [治理 §§5.1、5.4、11](../../governance/PWS_FILE_BUS_WORKFLOW.md)要求反向配对。seq18 已确认 DESIGN_TO_PM.md@9，但 seq19 写成 EXECUTION_TO_PM.md@13，后者属 PM_TO_EXECUTION seq24 的水位。直接派单与 R45 可确定技术目标，不能替代配对水位。请 PM 消费本次 seq10 STOP，按下一合法序号以 re=DESIGN_TO_PM.md@10 恢复正确配对，Execution 证据写在正文，不改旧历史。
- 附录 07 要求失败留证并 STOP。开发报告披露 S3 仓外探针依赖旧无参签名，Chromium 启动前定位失败，保留 stderr 后修正仓外定位继续。未见候选断言失败或 CI 重跑，但未见该次继续的单独授权。请 PM 明确此探针预检是否触发停止条款并登记处理，不能从后续绿灯推定过程已合规。

只有 PM 处理上述事项、核定证据并裁决 G2 PASS 后，才可另派全新独立原生 Dot GPT-6.2 Sol High QA。正式 3A、3B、最终 G3、G4、G5、Ready、合并及关闭 Issue 均 HOLD。18、19、快速离页、已知日历来源投稿返回维持 NOT VERIFIED，保留 A11Y-SR-1。
