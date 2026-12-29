# I18N-01 G2 定向复审 Rev02

Design · 2026-12-29 · [I18N-01-G2-REV-02](https://github.com/zyyu1/personal-workspace/blob/1e4261a4047fadba5fd42982ef3b7415ed4ec2da/docs/bus/PM_TO_DESIGN.md)

**建议 PM 对下列候选裁定 G2 PASS。** [前次评审 §3](I18N-01_G2_TECHNICAL_REVIEW.md) 三项返工已在代码及开发测试层面关闭。首次 CI 的焦点失败仍须在 G3 独立复核。现有证据不支持为此先改 Study 或放宽断言。本文不释放 QA。

## 1. 锚点与范围

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。原起点 `cec428511eec1060f838feece68f8c32cc83e74d`，唯一父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，新 HEAD `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。派单基线 `ed7d4e837c78e08a522b760e9a334adfec3e496b` 至 `1e4261a4047fadba5fd42982ef3b7415ed4ec2da` 仅 PM 派单及状态文件变化。
- [Git 提交](https://github.com/zyyu1/personal-workspace/commit/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8) 的 Git Data API 记录与本地 Git 一致，tree `53067d48277e56e7194a6d414c2cc78e149a1c66`，作者 `yu ziyi`。远端跟踪引用从父提交单步快进，无合并或历史分叉。开发报告记录通过 API 非强制更新，提交图可核实快进关系，无法还原当时请求参数。
- 对照[返工授权 §3](EXECUTION_AUTHORIZATION_ADDENDUM_02.md)，父至子仅下述五个文件，+106/−9，diff check 干净。App、workflow、持久化、schema/types、迁移、种子、依赖与锁文件、冻结文档和原 12 个测试文件均零新增改动。原起点至今唯一变化的测试文件为新增的 i18n 套件。DEC-13 已明记 workflow 的 name、concurrency.group、head_ref 三处差异，原只读约束不变。
- [新开发报告](https://github.com/zyyu1/personal-workspace/blob/e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af/docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md) 相对 `2899c804fde398353f99fd2ee926a718914c553b` 只追加一个文件。[PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8194110979) 同时披露失败与复跑。

## 2. 五文件与三项修复

1. **空资源和真实标题，关闭。** `src/features/research/components/ContinueResearch.tsx` 按 note、paper、repository、localFolder 是否存在禁用并保护点击，固定 id 作 key，图标使用原始 Available / connected。`src/i18n/i18n.test.tsx` 在中文、英文、回中文三次检查四个按钮全禁用，并实际点击可用的 No shortcuts 笔记，断言传出原题。图标判断经源码核对，新增测试没有直接断言图标。
2. **打开详情后切换语言，关闭。** ContinueResearch 传原始标题与状态，`src/components/Inspector.tsx` 收窄载荷类型，渲染时调用 td。测试复用同一 panel，核对 Research / Adaptive Agents 和 不可用 → Unavailable → 不可用，逐次检查切换按钮焦点，Escape 后面板消失且焦点回触发器。该用例使用程序聚焦，真实键盘可达性留给 G3。
3. **扫描范围与披露，关闭。** 旧 26 条加 venue opportunity 和 submission 深链共 28 条，两条均查目标面板。另测 AddResourceDialog 打开、输入 ftp://example.org 和中文拒绝提示，扫描前后文案及回退集。`src/i18n/locales/en.ts` 与 `src/i18n/locales/zh-CN.ts` 仅增 User Reported 和 Only HTTP or HTTPS links are supported。独立提取两表各 1608 个不同键，集合相同。新增测试文件内容仅追加或插入，原断言保留，36 → 42。报告已更正旧计数并披露同名演示字面量、数字与标点掩码及 tx/tm 透传盲区。28 条不代表所有交互状态均已验证。

## 3. 两次 CI 与 Study 焦点风险

自然 pull_request run `52572429917`，两个 job 的 head_sha 和原始日志 Tested HEAD 均为本报告新 HEAD。核验时最新 attempt 为 2。两次 lint 均 0 errors / 12 warnings，i18n 42 项均通过，云端 smoke 各 30 checks / 0 failures。

| 原始证据 | 结果 |
| --- | --- |
| [attempt 1 · 162667741261](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) | FAIL，257/258。Test 失败，Post Setup Node 跳过，其余 12 步成功。StudyLearning 23/24，套件 1435 ms |
| [attempt 2 · 162678532026](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) | 同 SHA 唯一受控全量复跑，14/14 步成功，13 文件 258/258，StudyLearning 24/24，套件 450 ms |

[第 200 行](https://github.com/zyyu1/personal-workspace/blob/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8/src/features/study/StudyLearning.test.tsx#L195-L203) 首次 Escape 后预期 New learning unit 输入框，实际仍为 Close learning unit inspector 按钮。此处在等待焦点前没有单独确认面板卸载。LearningProgressView 提交时保存输入框引用，创建后通过路由参数选中单元并异步刷新。InspectorShell 在 effect 内聚焦首控件、注册 Escape，卸载清理时归还焦点。面板进入 DOM、监听生效、路由更新和清理之间可能存在时序窗口。日志无法区分未接收 Escape、关闭延迟或重新挂载。

**判断为既有路径上的疑似时序抖动，非本次 G2 阻断项。** 用例直接渲染 CourseWorkspace，未走 Research 的 Inspector。返工未动 Study、InspectorShell、该测试或测试配置，新键与此交互无关。两个套件耗时差异和同 SHA 复跑支持时序假设，但不能证明 CI 并发是根因，也无法断言返工前已复现。

按 [R3 任务](https://github.com/zyyu1/personal-workspace/blob/37177fcb1105a8e6e47a47d97c886812f7ac3a56/docs/bus/PM_TO_EXECUTION.md) 交叉核对新报告、PR 评论与 Execution 回报。云端独立容器 Node v24.22.3 单文件 5/5，每次 24/24，耗时依次 1.90、1.29、1.20、1.18、1.57 秒。未附五份原始终端日志，Design 未自行复跑，独跑结果不能排除整套并行时失败。若 G3 再现，保留首次失败及焦点轨迹回 PM，不以重复运行冲销。

## 4. 体积与交接

两次 build 日志一致。按开发报告的预加载清单复算 gzip kB，index 121.87 + persistence 55.68 + globalResourceService 3.96 + globalTaskService 1.32 + timeEntryService 0.60 = **183.43**。较前版 183.34 增 0.09（主包 +0.05、persistence +0.04），较原始 133.66 增 **49.77**。没有独立网络抓包，无法把全部增量单独归因于两个键，组件也有变化。

DEC-14 原登记值为 +49.68。双词典同步加载及回退架构未变，返工增量约为前版总量的 0.05%，技术上仍属同一已接受权衡。建议 PM 按实登记更新值。后续按 [QA 附录 02](QA_PLAN_ADDENDUM_02.md) 保留全部 20 行及原先布局、扫描与主机验证要求。
