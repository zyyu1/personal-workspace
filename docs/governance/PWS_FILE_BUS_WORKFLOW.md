# PWS-GOV-01 — 四窗口文件总线工作流程（Design / Management / Execution / QA）

**Design Window · 2026-12-06 (Europe/Berlin)** · 观察到的父提交 `main@28f25caef7602856c332956588780c0028d52e96`。
**来源：** 用户 2026-12-06 在 Design 窗口的明确指示：“按照文献管理系统的流程确定一条工作流程；Design 窗口负责设计，DeepSeek 的 Management 窗口负责管理 Codex 的执行窗口和测试窗口。”
**参照：** `zyyu1/literature-management-system` 的 D007-A51 / A52 文件总线，以及其 2026-11-26 修正后的现行闭环（用户在 Design 窗口直接决策，Design → Management 下发任务单）。
**性质：** 仅治理文件，不授权任何实现、QA、合并或新模块。已发布的模块授权文件和门禁保持不变。

## 1. 四个窗口

| 窗口 | 承担者 | 只做这些事 | 不做 |
| --- | --- | --- | --- |
| **Design** | Claude（本仓库 Design Window） | 设计、授权（G1）、G2 范围复核、G4 验收裁定、风险裁定；以可点击选项请用户决策；写 Decision Board | 不写产品代码，不做独立 QA，不代替用户决定合并 |
| **Management** | DeepSeek（Manage 窗口） | 读 Decision Board，**原样**把任务派给 Execution 或 QA；跟踪在途任务；超时、失联、STOP 时提醒用户 | 不授权（G1），不扩大或缩小范围，不改报告，不代替 G3/G4，不合并 |
| **Execution** | Codex（执行窗口） | 只执行 Management 派来的 `to=EXECUTION` 任务：在指定分支实现或修复，自测，触发 exact-head CI，发布 Developer Evidence | 不写 QA 结论，不评分验收矩阵，不合并（除非 G5 合并任务明确派给它） |
| **QA** | Codex（测试窗口，与执行窗口是**不同会话**） | 只执行 Management 派来的 `to=QA` 任务：按 Design 的 QA 计划，对 exact SHA 做独立 Review Only 验证，发布 QA 报告 | 不改代码，不推送到候选分支或 `main` 的非本窗口文件，不裁定 G4 |

**用户**：**所有决策都只在 Design 窗口完成**（点选 DEC-n）；Management、Execution、QA 不向用户征求决定；在 Windows 主机上执行需要人工完成的操作（浏览器、文件选择器、屏幕阅读器等），并由 QA 记录为 `[HOST-OPERATOR]`。

**主机测试委托（用户 2026-12-06 20:40）：** Execution 或 QA 窗口需要在 Windows 上手动测试时，**可以自行控制用户电脑完成**（computer use / 浏览器自动化），不必等待用户，完成后交回结果。限制：只用全新的 Chrome Guest 窗口和本仓库的本地预览（`localhost`）；不读取、不改动用户的个人文件、邮件、账户、已登录的网站或其他应用；不输入任何密码、令牌或支付信息；不安装软件、不改系统设置；结束时关闭 Guest 窗口和预览服务。证据标签 `[HOST-AGENT]`（窗口自己操作）与 `[HOST-OPERATOR]`（用户操作）区分。无法由窗口观察的结果（例如屏幕阅读器的语音播报）如实标为 NOT VERIFIED，或等用户回来再做。

## 2. 闭环

```
用户 ──点选 DEC-n──▶ Design ──DECISION_BOARD.md──▶ Management ──MANAGEMENT_TO_EXECUTION.md──▶ Execution / QA
  ▲                    ▲                                                                       │
  │                    ├────────── EXECUTION_TO_QA.md ◀── Execution ◀──────────────────────────┤
  │                    └────────── QA_TO_DESIGN.md   ◀── QA        ◀──────────────────────────┘
  └──── Design 核验原始证据 → 裁定 → 给出下一轮可点击选项
```

1. **用户 → Design**：Design 以可点击选项给出下一步（含推荐项），用户点选即为该 DEC 的决定，Design 记入 Decision Board 和 Design Handoff。
2. **Design → Management**：Design 覆盖写 `docs/DECISION_BOARD.md` 下一 seq：已决定的 DEC、权威文件、exact SHA、分支、白名单、QA 计划、STOP 条件。
3. **Management → Execution / QA**：Management 覆盖写 `docs/bus/MANAGEMENT_TO_EXECUTION.md`，头部 `to=EXECUTION` 或 `to=QA`，内容逐字对应任务单，不扩不缩。
4. **Execution → Design（G2）**：Execution 完成后覆盖写 `docs/bus/EXECUTION_TO_QA.md`（PR、exact SHA、CI run、报告位置、Design 指定的 QA 计划路径），然后 STOP。Design 核验 CI 与 diff 范围，裁定 G2，并在下一张 Board 中请 Management 释放独立 QA。
5. **QA → Design（G3）**：QA 完成后覆盖写 `docs/bus/QA_TO_DESIGN.md`（PR、exact SHA、报告位置、verdict、矩阵计数、P0/P1/P2、NOT VERIFIED），然后 STOP。
6. **Design（G4）**：对照 GitHub 原始证据和 exact SHA 独立核验，写裁定文件，更新 Handoff，给用户下一轮选项（含是否合并）。

## 3. 门禁（沿用既有含义，命名对齐 LMS）

| 门 | 含义 | 谁 |
| --- | --- | --- |
| **G1** | 设计冻结 + 授权文件（范围、白名单、exact 起点、STOP 条件） | Design，需用户点选 |
| **G2** | Execution 的 Developer Evidence + exact-head CI 通过；Design 复核范围与 CI | Execution 产出，Design 裁定 |
| **G3** | 独立 Review Only QA，针对 exact SHA，30 行（或该模块）冻结矩阵逐行 PASS/PARTIAL/FAIL/NOT VERIFIED | QA |
| **G4** | 验收裁定：ACCEPTED / ACCEPTED WITH FIXES / REJECTED / INSUFFICIENT EVIDENCE → 下一步 | Design |
| **G5** | 合并 PR（普通 merge，非 force），合并后状态对账、关闭 Issue | 用户点选后，经 Management 派给 Execution |

不变：exact SHA 锚点、QA 独立、Review Only、禁止 force push / reset --hard / rebase 共享历史、提交作者为 `yu ziyi`、分支名不带 `claude` 前缀、未经用户点选不开启新实质工作或扩大授权。

## 4. 总线文件（均在 `main` 上）

| 文件 | 唯一写者 | 读者 |
| --- | --- | --- |
| `docs/DECISION_BOARD.md` | Design | Management（Execution/QA 可只读参考） |
| `docs/bus/MANAGEMENT_TO_EXECUTION.md` | Management | Execution（`to=EXECUTION`）、QA（`to=QA`）、Design |
| `docs/bus/EXECUTION_TO_QA.md` | Execution | Design、Management、QA |
| `docs/bus/QA_TO_DESIGN.md` | QA | Design、Management |

规则：

- 每个文件第一行是头部：
  `<!-- BUS from=<ROLE> to=<ROLE> seq=<n> re=<inbox file>@<seq> status=<OPEN|WAITING|DONE|STOP> updated=<ISO time> -->`
- **整文件覆盖**；每条新消息 `seq+1`；历史只在 git 里。
- **单写者**：每个窗口只写自己的 outbox。提交信息 `bus(<role>): seq <n>`。推送 `main` 不得 force；被拒绝时 `git pull --rebase` 后重试（只改自己的文件，不会冲突）。
- 除自己的 outbox 外，Management 和 QA 不在 `main` 上写任何路径；Execution 只在工作分支提交代码；Design 只写 Board、Handoff、`docs/governance/**`、`docs/handoffs/**` 中的设计/授权/裁定文件。
- 本文件的初始化提交（`seq=0`）由 Design 一次性创建四个总线文件，属于引导例外；此后各文件只由其写者覆盖。
- 总线文件只放摘要和链接；完整报告放在 PR 评论，以及模块的 evidence-only 分支 `module-NNN-run-reports`（LaTeX `.tex` 或 Markdown，新文件、普通提交、不覆盖旧报告）。
- 不在任何总线文件中写入密钥、令牌、真实个人数据或本机敏感路径。

## 5. 轮询

- Management、Execution、QA：**每 15 分钟** fetch `main`，读自己的 inbox。inbox 的 `seq` 大于自己 outbox 头部 `re=` 中记录的值（且 `to=` 指向自己）时才处理；否则什么也不做，重新计时。
- **8 小时**无新消息即停止轮询并告诉用户；用户说“继续轮询”时重启。
- Design 在用户要求轮询时（或用户开启的自我提醒中）读取 `QA_TO_DESIGN.md`、`EXECUTION_TO_QA.md`，以及 `MANAGEMENT_TO_EXECUTION.md` 中的 `status=STOP`。
- 任何后台动作不得超出 inbox 中写明的范围。

## 6. 异常与阻塞（用户 2026-12-06 补充）

**任何窗口遇到阻塞，一律返回报告并等待 Design 裁决：** 在自己的 outbox 覆盖写 `status=STOP`，写清卡点、已取得的证据、需要什么（信息 / 权限 / 环境 / 范围），然后停止，不自行变通、不降低标准、不重试到“通过”。Design 读取 STOP 报告（Design 的 inbox 包含全部三个他人 outbox 中 `status=STOP` 的消息）→ 裁决 → 如需用户决定，在 Design 窗口给出可点击选项 → 写下一张 Board。Management 遇到 Execution/QA 的 STOP 不另行处理，只在自己的 outbox 记录“等待 Design 裁决”。

| 情况 | 处理 |
| --- | --- |
| 指令不清、缺材料、与门禁矛盾、超范围 | 在自己的 outbox 写 `status=STOP` 和原因，等待 Design 裁决；不要猜 |
| exact SHA 漂移、工作区不干净、需要白名单外文件 | STOP，回到 Design |
| 窗口重启或新开 | 先读本文件和自己的 Start 文件，再读 inbox/outbox；`re=` 已覆盖的 seq 不重做 |
| 同一问题两次修不好 | Design 升级给用户，给出备选方案，不第三次盲试 |
| 主机资源不足（如 WSL 内存耗尽） | 当前窗口 STOP 并报告；Design 调整并行度后重派，不把中断当作测试结论 |

## 7. 启动

各窗口的启动口令在 `docs/windows/`：`DESIGN_WINDOW_START.md`、`MANAGEMENT_WINDOW_START.md`、`EXECUTION_WINDOW_START.md`、`QA_WINDOW_START.md`。Design 的跨窗口接力入口是 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md`。

## 8. 与旧流程的关系

`docs/handoffs/README.md` 中的三窗口角色说明和各模块授权文件中“由用户启动执行/QA 窗口”的表述继续有效；传输渠道自本文件起改为上面的四个总线文件。已发布的授权文件（包括 `F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md`）不因本文件改变范围，可由符合角色要求的新窗口接手执行。

## 9. 修订 2026-12-24 — Management 窗口并入 Design（用户指示）

用户 2026-12-24 在 Design 窗口指示：**不再使用 Management 窗口，由 Design 窗口兼任**。自本修订起：

- `docs/bus/MANAGEMENT_TO_EXECUTION.md` 的唯一写者改为 **Design**（头部仍写 `from=MANAGEMENT`，以保持 Execution / QA 启动口令不变；提交信息 `bus(design-dispatch): seq <n>`）。Design 在写 Board 的同时直接写派单，不再等待 Management 轮询。
- Execution / QA 的 inbox、outbox、STOP 规则不变；所有决策仍只在 Design 窗口。
- `docs/windows/MANAGEMENT_WINDOW_START.md` 停用，仅保留作历史。
