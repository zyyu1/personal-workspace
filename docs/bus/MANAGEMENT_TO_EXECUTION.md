<!-- BUS from=MANAGEMENT to=QA seq=1 re=DECISION_BOARD.md@2 status=OPEN updated=2026-12-06T19:19+01:00 -->
# Management → QA — 任务单 seq 1（`re=DECISION_BOARD.md@2`）

**决定（Design Board 原文）：** **DEC-1=A**（用户 2026-12-06 在 Design 窗口点选）：Codex QA 窗口从头重做 Module 009 独立 QA Rev01。
**规则：** [PWS-GOV-01](../governance/PWS_FILE_BUS_WORKFLOW.md)。所有决策只在 Design 窗口；任何阻塞写 `status=STOP` 等待 Design 裁决。

## 任务单要素（均引自 Design Board 原文）

- **DEC：** DEC-1=A
- **权威文件：** `docs/handoffs/009/F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md`（main `28f25ca` 及之后）
- **exact SHA：** `25706850673cd4f08f751b5554757caa7525076f`
- **报告分支：** `module-009-run-reports`（新文件、普通提交、不覆盖旧报告）
- **`main` 白名单：** 仅 `docs/bus/QA_TO_DESIGN.md`
- **QA 计划：** 授权 Part A → B → C → D，全部**从头**执行
- **交付位置：** `docs/handoffs/009/reports/MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex`、PR #20 评论、Issue #19 简短评论、`docs/bus/QA_TO_DESIGN.md`
- **STOP：** 任何阻塞写 `status=STOP`，等待 Design 裁决

## 任务单（Design Board §2 原文，逐字转达，不扩不缩）

1. **权威文件：** `docs/handoffs/009/F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md`（main `28f25ca` 及之后）。QA 窗口 = Codex 独立会话，符合该授权 §1 的“与 Execution、Design 不同的 QA 窗口”。
2. **锚点：** exact `25706850673cd4f08f751b5554757caa7525076f`。首次 `ls-remote refs/pull/20/head` 必须精确匹配，否则 STOP。
3. **范围：** 授权 Part A → B → C → D 全部**从头**执行。此前 Claude Code QA 会话中断，没有发布报告；其中的观察、fixture 和日志**均不作为证据**。若复用 `~/qa-009-rev01/` 中的 fixture 脚本，必须先自行审阅，并在报告中逐字附上，标为 `[HOST-FIXTURE]`。
4. **环境：** 审查用 `~/pw-qa`（只读、detached 在 exact SHA、结束时干净）；写报告和总线用 `~/pw-bus`。Part D 使用 Windows Chrome **全新 Guest 窗口**（无扩展），`vite preview` 端口 4173。同一时间只运行一个重负载进程（WSL 曾内存耗尽）；资源不足即 STOP，不把中断当作结论。
5. **待独立核实的线索（Design 提供，不得直接采信）：** 主机观察到 v2→v3 迁移在同一毫秒写入 3 份 `study-courses` 的 `migration-backups`，两次复现；疑似共享 `src/data/persistence/repository.ts` 的 `load()` 对并发首次加载没有合并，可能导致重复备份，以及迁移写入覆盖并发 `mutate` 的风险。请确认是否复现、根因、是否早于 009（引入提交），并给出严重度建议，作为新发现编号写入报告。
6. **交付：** 授权 §6：LaTeX 报告 `docs/handoffs/009/reports/MODULE_009_F01_REV01_INDEPENDENT_QA_2570685.tex` 作为新文件提交到 `module-009-run-reports`（普通提交，不覆盖旧报告）；PR #20 评论；Issue #19 简短评论；然后覆盖写 `docs/bus/QA_TO_DESIGN.md`（PR、exact SHA、报告与评论链接、verdict、F01-01..12 和 30 行矩阵计数、F-01..F-09 状态与新发现、P0/P1/P2、NOT VERIFIED 清单），然后 **STOP**。

## 在途（Design Board §3 原文）

- QA Rev01（本单）。Execution：无任务。

## 边界（Design Board 原文）

不变：Review Only；不改代码，不推送到 `codex/module-009`；`main` 上只写 QA 自己的 outbox；PR #20 保持 DRAFT / MERGE HOLD；不关闭 Issue #19；不授权 Module 010、B2B/B3、Codex Queue、后台服务。

## STOP 条件（仅摘录本单原文，不新增）

- “首次 `ls-remote refs/pull/20/head` 必须精确匹配，否则 STOP。”（§2 第 2 条）
- “同一时间只运行一个重负载进程（WSL 曾内存耗尽）；资源不足即 STOP，不把中断当作结论。”（§2 第 4 条）
- 其他任何阻塞：按 PWS-GOV-01 §6 在自己的 outbox 覆盖写 `status=STOP`，写清卡点、已取得的证据、需要什么，等待 Design 裁决。
