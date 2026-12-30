# I18N-01 — Execution Authorization Addendum 03B（STOP-06 后唯一独立 Execution 接替）

- **Owner：** 临时接替 PM（用户批准，Dot GPT-6.2 Sol High；不是原 Antigravity PM 或 Execution），按 PWS-GOV-02 §6 写入。
- **User authorization：** 2026-12-30 01:57:49 Europe/Berlin，Dot 对话选择“批准两项独立接替（推荐）”。本项批准 PW 旧 seq6 正式停止未交付、旧执行权撤回，唯一独立执行接替／新任务 seq7；旧现场不可核验时允许从确切远端候选独立重新实现，不能静默重建原 VM。
- **旧任务：** `I18N-01-3A-REWORK-01R2` / `PM_TO_EXECUTION.md@6`（[原始派单](https://github.com/zyyu1/personal-workspace/blob/1378a615def8049a992f20bc8bae5079d4d2766a/docs/bus/PM_TO_EXECUTION.md)）；[R20](https://github.com/zyyu1/personal-workspace/blob/1378a615def8049a992f20bc8bae5079d4d2766a/docs/DECISION_BOARD.md)，R21 STOP-06 `e3fb21fe63d2009ed6e94a4107ff50106056ffc3`。
- **拟新任务：** `I18N-01-3A-REWORK-01R3` / seq7，仅在 PM 独立消费 seq4 STOP 后正式发出 `OPEN` 生效；本附录不是 OPEN 总线，不授权实现或启动重负载。
- **固定起点：** `i18n-01` / PR #22 head `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，OPEN / DRAFT；Issue #21 OPEN。历史起点 `cec428511eec1060f838feece68f8c32cc83e74d`。首次与提交前核对两个远端引用及 main 正式任务；禁止 force/rebase/reset --hard/merge main。
- **Supplement：** Addendum 03 / 03A、Design §1–§6、PWS-GOV-02 与冻结的 20 行矩阵及历史证据继续有效；仅修改执行者/会话接替，非技术范围重开。3B/最终 G3/G4/G5 HOLD。

## 1. 原任务终止与接替登记（唯一可立即执行的轻量操作）

原 Gemini 和同 VM Claude 恢复会话均终止于配额／系统中断，12 文件未提交改动及原始 40 轮 trace 未经核验；PR 与远端分支仍旧 SHA，报告未发布，旧 CI 与旧 G2/G3 不可移用。本决定撤回所有旧任务执行者权限，**不得再运行、重复、推送、覆盖旧回报、清理旧 VM 或删除其证据**。无旧现场实际进程/工作区核验，不得写成零副作用或主动抹除。

唯一新 Execution 继任者应以自身角色（独立于本 PM、Design、QA；注明接替身份与用户决定）先只读核对最新 main、R21、原 seq6/seq3、PR 与候选，不访问原 VM、不运行测试、不重建工作区。若确切匹配，在本轮唯一合法的自身执行回报中登记：

```
<!-- BUS from=EXECUTION to=PM seq=4 re=PM_TO_EXECUTION.md@6 status=STOP updated=<实际 ISO8601 时间> task_id=I18N-01-3A-REWORK-01R2 -->
```

正文写明原任务已于 R21 撤权、旧 UI 显示中断但原进程/12 文件/diff/trace **NOT VERIFIED**，自己仅核验远端及文档；无任何旧执行者签名、零副作用断言或测试结论。引用 R20/R21/03B，候选不变，自己未开启任何执行；记录尚未完成的验证及唯一新执行继任者的身份／隔离环境预检计划。普通提交 `bus(execution): seq 4 I18N-01-3A-REWORK-01R2`，作者 `yu ziyi`，只改自身总线文件。回报后停止，PM 独立读取并消费 seq4。若状态漂移或不能合法写总线，STOP 等 PM、不得伪造。原任务不再生效。

## 2. 新 seq7 OPEN 的前置条件与执行范围（现在尚未释放）

- PM 独立核对上述 seq4 STOP 与候选远端不变，确认唯一合法执行继任者、无其他获准重任务；按 GOV-02 §5.3 消费 seq4 后仅一次派发 seq7，引用旧 STOP、固定起点及本附录。
- 允许的实际执行环境为**全新独立会话与独立 Linux Node 24 工作区**，包括用户本次批准、被核实等效的独立 Dot 云计算环境；也可使用 03A 的独立 Codex Cloud Linux Node24。不得使用 PM/Design/QA 共享工作区或原 Antigravity VM；普通共享环境不等于独立隔离，若隔离无法证明则 STOP。先独立预检 Linux、能取得 Node 24.x、仓库外无头 Chromium、干净独立 clone、无共享持久化或用户数据访问；任何不符 STOP。
- 不可核验的原 diff 或 trace 不得迁入或声称完成，也不得触碰原 VM。用户本次明确允许在新唯一合法环境从旧确切 SHA 重新实现，不属于原任务重跑；如有以后取得可信原始证据，须保留历史并经 PM 批准才可纳入，无推定许可。必须从未改旧 SHA 生成属于新任务的原始 40 轮时间轴，之后再改白名单；不引用旧 UI 摘要代替新证据。若新 trace 证实 `LearningProgressView.tsx` 有必要变更，本轮仍 **禁止修改**，完整留痕 STOP 回 PM，不自动释放条件路径。
- **唯一直接修改 12 路径和用途见 Addendum 03 §2**：InspectorShell、LanguageSwitcher、AppShell、MaterialImportWizard、ResourceInspector、styles.css、zh-CN.ts/en.ts、i18n.test.tsx、新 stage3a-remediation.test.tsx、VenueExplorer 和 App.tsx 深链关闭（最后两路径仅已授权用途）。其他所有路径禁止；特别是不改原 12 测试、setupTests、smoke、workflow、依赖/锁文件、持久化、schema、迁移、种子、服务、时间计算、冻结文档。Design §1–6 的五项 P2、深链安全回退、layout useLayoutEffect、结构化译文、作用域 CSS、术语及测试掩码判据保持原样。不改变冻结计划。
- 全部原验收：Node 24 独立 Linux 干净环境 `npm ci`、typecheck、lint（0 errors / 已有 12 warnings）、build 与原同口径 gzip、`npm test -- --run`、`git diff --check`、预先固定五轮 StudyLearning 原输出；仓外无头 Chromium 三尺寸 1440×900/1024×768/390×844、双语，真实键盘，Progress 新建／既有 × 立即／稳定（每格至少5轮，40轮完整旧 SHA trace、修改前后新证据分离），009 各尺寸 5 轮创建／卡片，全部 Design 要求。任何边界不符 STOP。禁止伪造 Windows 标签、改变断言标准或缩小覆盖。
- 只普通提交 `i18n-01`，作者 `yu ziyi`；等待自然触发的新 exact-head `I18N-01 CI` 一次，失败立即 STOP，禁止重跑；向 evidence-only 分支追加新开发报告，保留所有历史报告；PR #22 写事实评论。新实际回报应为 `EXECUTION_TO_PM.md seq=5 re=PM_TO_EXECUTION.md@7 status=DONE/STOP task_id=I18N-01-3A-REWORK-01R3`（唯有 seq7 正式生效后）。成功仍不构成 G2/G3 PASS；无 merge/Ready/Issue close/3B 释放。

## 3. 独立设计与 QA 继续原门禁

新候选交付后由 PM 独立核验 exact SHA、CI、提交差异与新旧证据，再派 Design G2 技术复审与 `QA_PLAN_ADDENDUM_04.md` 重锚。后续独立 QA 需另派单；3B、最终 G3、G4、G5 全部 HOLD。本附录不改变治理或批准合并。
