# I18N-01 独立 QA 计划附录 02 · Rev02 重锚

Design · 2026-12-29 · I18N-01-G2-REV-02 · [技术复审](I18N-01_G2_REV02_TECHNICAL_REVIEW.md)

**本附录不释放 QA。** 须由 PM 记录 G2 PASS 并通过 PM_TO_QA 正式派发。与 [QA_PLAN](QA_PLAN.md)、[附录 01](QA_PLAN_ADDENDUM_01.md)、[冻结矩阵](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 和[返工授权](EXECUTION_AUTHORIZATION_ADDENDUM_02.md)合读。仅替换旧候选、证据、CI 与报告锚点并增加下列检查。原 20 行编号、逐行评分、禁止项和其余验证要求全部保留。

## 1. 唯一有效候选

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) `i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。独立只读 clone 首次预检及交付前均核对 PM 任务、实时 PR、分支和 checkout 为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。父 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`。漂移、越权或关键证据缺失立即 STOP 回 PM。
- 完整起点至候选按[原授权](EXECUTION_AUTHORIZATION.md)和 [DEC-9](EXECUTION_AUTHORIZATION_ADDENDUM_01.md)核对，再单查父至候选五文件与附录 02 §3。检查作者、快进链、原 12 测试不变及 i18n 断言未减。核对[返工证据](https://github.com/zyyu1/personal-workspace/blob/e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af/docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md)及[评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8194110979)。区分原实现环境和 R2/R3 云端 Node v24.22.3。
- DEC-13 明记 name、concurrency.group、head_ref 三项差异。复查附录 01 的权限、同源分支、固定 action SHA、无 secrets 和部署等全部限制，返工不得改 workflow。DEC-14 已接受同步双词典权衡，旧增量 49.68，当前 49.77 kB gzip。独立核对构建入口及实际预加载清单，报告相对 133.66 和 183.34 的差值，记录第 16 行。

## 2. CI 和焦点稳定性（第 13、15、17、20 行）

1. 读取 `52572429917` [首次失败](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261)及[受控复跑成功](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026)原始日志，逐次核对 head_sha、Tested HEAD、步骤、257/258 与 258/258。保留首次 Test failure 和 Post Setup Node skipped。旧 run 51604926292 仅为父提交历史。不得自行复跑远端 CI。
2. 保留原计划 WSL Node 24 全套检查和原样 `npm test -- --run`。另在干净候选独立运行 `npx vitest run src/features/study/StudyLearning.test.tsx`，记录次数、耗时、环境、并发设置与每次结果，分列 Execution 的 5/5。不得放宽断言或靠复跑消除失败。
3. Windows Guest 双语进入 Progress，创建学习单元后立即 Escape，另测面板稳定后 Escape。记录面板出现、关闭按钮首次聚焦、Escape、面板消失、输入框重新聚焦的顺序及耗时。再从单元按钮打开并退出，应归还原按钮。记录活动元素、目标节点是否仍连接、是否重开或键盘失效。若再现，保留首败日志、语言及步骤回 PM，区分自动化时序与真实交互问题，不预判原因。

## 3. 三项返工及交付

- 空项目中文 → 英文 → 中文均四项禁用。真实 `No shortcuts` 标题可打开且原文保持。核对原始可用和连接状态驱动图标，禁用态不随译文改变。
- 中文打开 Research / Adaptive Agents 目录，连续切英文再切中文，保持同一详情和原标题，状态为不可用 → Unavailable → 不可用。检查键盘能否到达切换器、切换按钮焦点及 Escape 后原触发器焦点。区分程序聚焦与真实操作。
- 独立检查双语各 1608 键、参数一致及零回退。核实 26+2 条路由，分别确认 venue opportunity、submission 深链详情真正出现。检查 AddResourceDialog 的外链输入 `ftp://example.org` 和中英文拒绝提示。抽查掩码同名文案、数字标点及 tx/tm 透传。保留至少 40 条中文抽样、1440/1024/390 双语全路由、时间线及窄栏、日期与 DST、存储备份及 007–009 回归。第 18 行真实 Windows Chrome Guest 按治理 §9 记录主机证据，第 19 行实际语音不可观察须标 NOT VERIFIED。
- 在 `i18n-01-run-reports` 追加 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_cd95f29.tex`，不得覆盖原报告。逐行给出 PASS / PARTIAL / FAIL / NOT VERIFIED、证据、缺陷分级及独立 verdict。按原计划发布 PR 评论、Issue #21 短评，核对工作区干净。仅通过 `docs/bus/QA_TO_PM.md` 按实际派单回报 DONE 或 STOP。
