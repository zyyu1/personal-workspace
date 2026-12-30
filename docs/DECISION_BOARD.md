<!-- BOARD from=PM to=ALL seq=21 re=DECISION_BOARD.md@20 status=STOP updated=2026-12-30T01:59:00+01:00 task_id=I18N-01-3A-REWORK-01R2 -->
# Decision Board — R21：STOP-06，撤回原 R2 执行权，待唯一新执行继任交接

- **治理：** PWS-GOV-02，特别是 §5.3、§6、§10–11；原 Addendum 03/03A 与 R20 保留历史。
- **登记者：** 用户授权的临时接替 PM（Dot GPT-6.2 Sol High），非原 Antigravity PM、非原 Execution；不代写原执行回报。
- **用户决定：** 2026-12-30 01:57:49 Europe/Berlin，Dot 对话选择“批准两项独立接替（推荐）”；批准 PW 旧 seq6 终止记录及唯一新执行任务 seq7；批准在旧现场无法核验时由新合规独立隔离 Linux Node 24 执行者从冻结远端起点重新实现，不静默重建原 VM，不继承未验证证据。此决定不放宽技术门禁或批准合并。

## 1. STOP-06 — 原任务停止、未交付

- 旧任务 `I18N-01-3A-REWORK-01R2` / [PM_TO_EXECUTION.md@6](https://github.com/zyyu1/personal-workspace/blob/1378a615def8049a992f20bc8bae5079d4d2766a/docs/bus/PM_TO_EXECUTION.md)，R20 [完整记录](https://github.com/zyyu1/personal-workspace/blob/1378a615def8049a992f20bc8bae5079d4d2766a/docs/DECISION_BOARD.md)。
- 原 Antigravity Gemini 3/7 中断；原会话 Sonnet 续作再次在第三方额度错误时终止（Dot 已观察的 UI 终态；不是直接 VM 取证）。UI 曾显示 12 文件 +963/-95、40 轮 trace、0/40 路由回写／重开；**本地未提交 diff、原始 trace、进程和实际 VM 现场均未核验，不能认定零副作用、完成某项修复或 PASS。** 不删除、不覆盖旧现场，不重启原会话／任务。
- 接替 PM GitHub 独立核对：起始 main `1378a615def8049a992f20bc8bae5079d4d2766a`，候选 `i18n-01` 及 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) head 均 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，OPEN / DRAFT、未合并；证据分支 `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`，本轮报告尚未存在；旧 CI 52572429917 成功不覆盖本轮；执行回报仍 seq3，无本轮新远端提交或 CI。
- **自本用户决定起旧 seq6 执行权撤回，STOP／未交付。原 Antigravity、Codex 失效会话以及任何旧执行者不得继续实现、重试、推送或回写任务。** 这是管理侧正式停止决定，不是原执行者签名或证明旧 VM 已清理；任何以后出现的旧工作区证据只可按正式交接授权保全。
- 旧回报未能投递，**STOP — PENDING DELIVERY**。依 GOV-02 §5.3，先由用户批准的唯一独立 Execution 继任者确认接替，并以本身身份（非原执行者）完成 seq4 STOP 记录，PM 消费后才发布 seq7 OPEN。保留 seq6 原始业务文件不覆盖；其 OPEN 字样为待结案历史水位，**不得视作可继续执行的授权**。不可并行另开重任务。

## 2. 后续唯一新任务（尚未生效）

拟任务 ID `I18N-01-3A-REWORK-01R3`，唯一新 seq7。由接替 PM 发布待生效的 Addendum 03B；唯一独立 Execution 继任者只读核对 PR、起点、总线和 STOP 条件后，以自己身份写 `EXECUTION_TO_PM.md seq=4 re=PM_TO_EXECUTION.md@6 status=STOP task_id=I18N-01-3A-REWORK-01R2`，只证明自己所核实的事实；不得写旧 VM 未观察到的事实或原执行者签名。未完成该回报、PM 未核对、seq7 未 OPEN 前不实现、不构建、不测试、不发 CI。正式新任务采用经验证的独立 Linux Node24（独立会话与工作区，不由本 PM 代写产品代码）。旧现场不可核验时，按用户本次新授权独立重新实现，并保留旧证据不冒充续作。12 直接路径及每项用途不变；`LearningProgressView.tsx` 明确禁止本次修改；全部原始验收及自然新 exact-head CI（失败 STOP，不复跑）不变。

## 3. 门禁、水位和其他项目

- I18N-01 阶段 3A 返修 **STOP，等待唯一继任交接**；3B、最终 G3、G4、G5 **HOLD**；不得 Ready、merge、close Issue #21。Module 007/008/009 已验收；B2B 保持用户暂停；Module 010/B3/Real Codex Queue 禁止。无其他重负载任务授权。
- PM→Design seq8 WAITING re4，Design→PM seq4 DONE re7；**PM→Execution seq6 OPEN re3（已撤权，待结案回报）**，Execution→PM seq3 DONE re3；PM→QA seq4 WAITING re2，QA→PM seq2 DONE re3。不得冒充任何其他角色写总线。
- 下一步仅为回收旧任务的实际 STOP 回报，消费 seq4、发布唯一 seq7；后续新候选交付后依原 G2／Design 重锚流程。
