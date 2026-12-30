# I18N-01 — Execution Authorization Addendum 04 · S1–S3 限定返修

- Owner：临时 PM，依据 PWS-GOV-02 §§4.1、5、6。
- 用户裁决 DEC-16=A：2026-12-30 10:08:13 Europe/Berlin，用户在五文件限定修复问卡明确选择“批准五文件限定修复（推荐）”。批准新路径及旧路径新用途，修复后重新 G2 / 独立 QA，不合并。
- 固定 Design seq6 与 [技术方案](I18N-01_S1S2S3_TECHNICAL_DESIGN.md) @bc74329beef3c76b32098cd074aad40ae05ad6c5（blob eb8c0e7f7df3662ea4639d576f6446acc64ea219）全部作为本轮限定技术依据；[诊断报告](https://github.com/zyyu1/personal-workspace/blob/dba578b342794cd1f2a7cad0bc759c3fbc060ac2/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_DIAGNOSTIC_DEVELOPER_EVIDENCE.md) 支撑 S1–S3。保留冻结设计、原 03/03C 及 QA 附录04。Design 的新技术范围用户已明确批准，不改变其他冻结门禁。
- Task ID：I18N-01-3A-S1S2S3-REWORK-02。PR #22 OPEN/DRAFT、Issue #21 OPEN、i18n-01 两远端引用及 sole start cd289790643fd037614f04059839dc2657e37ea4 / tree 94db205d7a01e64bc0730a2f34db8852ddd6f1c1。旧 G2 PASS 仅旧 SHA。
- 唯一继任执行窗口：已独立完成 S1–S3 诊断的云端 Execution R4（原实际 Linux 实例 a6c375498c648191919d1ce6d2625e77）；用户明确允许复用角色/合格独享环境。必须重新核验当前独立 Linux Node24/npm、仓外真实 Chromium、新干净 clone、实际双引用，不能借旧构建、其他角色/本机或旧日志冒充新证据。无法证实环境或资源不足即 STOP，不能另开重复任务。

## 1. 唯一允许的五文件及用途（候选 i18n-01）

1. `src/components/GlobalCalendarPage.tsx`：新增 S1 路径，限定日历明确来路、月份/项目/source/原查询/hash/稳定 item.id 归还、一次正确归焦及缺项标题 fallback。
2. `src/features/research/submissions/components/VenueExplorer.tsx`：扩大旧路径用途，仅已知可信 Calendar → opportunity 的关闭返回，保留无来源直达、安全站内 fallback、普通查询；不扩展投稿路径。
3. `src/features/research/resources/components/ResourceInspector.tsx`：S2 仅安全链接消息与资源 ID、选择代次、最新请求归属；实际写入语义不变。
4. `src/i18n/stage3a-remediation.test.tsx`：追加 S1/S2 精确集成回归，保留旧16项。
5. `src/i18n/i18n.test.tsx`：S3 仅收窄嵌套控件可见文本误豁免，原数据规则和属性扫描保留，追加真实叶/控件反例并保留旧52项。

逐条遵守冻结技术方案 §2–6，尤其 S1 原生回退仅可信直接 PUSH，真实条目 ID 区分同一机会的两条截止日期，防过期/用户主动移焦，保留首次异常；S2 A→B→A、延迟成功/失败与竞争、切语言且一次写入；S3 同容器同名数据与嵌套控件和属性去重前命中，真实 Source 手工分类保持原命中，不称存在已证产品漏译。不得改 App、服务、词典、样式、其他代码、原测试、CI 配置、依赖、数据/持久化/schema、冻结文档等；额外路径或新用途即留证 STOP。

## 2. 验证与交付
- 仅独立 DEV 修复与原验收、自测。保留首次异常，使用新干净 Node24 clone/独立构建、typecheck、lint、原样 npm test -- --run、差分检查、入口+modulepreload gzip 及固定五轮 StudyLearning、真实 Chromium（按 Design §6）和三组回归日志。诊断/探针/新原始输出仓外，不能减弱原断言。未验证项目如实登记。
- 只普通追加一提交（作者 yu ziyi）；新 exact HEAD 自然 pull_request CI 首次 attempt、checkout/Tested HEAD/各步骤原始日志；失败即 STOP，不自行重跑远端 CI。无 merge、force/rebase、squash 或额外路径。
- Evidence-only 分支 i18n-01-run-reports 追加 `docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_REWORK_DEVELOPER_EVIDENCE.md`、PR #22 事实评论、最终 EXECUTION_TO_PM seq8 re13 DONE/STOP，附 exact SHA/tree/parent/范围和原始证据。结束即停。无正式独立 QA 或自身 G2 宣告；新 G2 另审及 QA 计划重新锚定，正式3A/3B、最终 G3/G4/G5、Ready/合并/关闭 Issue HOLD；18/19 NOT VERIFIED。只在 PM seq13 OPEN 发出后生效。