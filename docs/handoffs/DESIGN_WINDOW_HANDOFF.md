# Design Window — Canonical Handoff / 设计窗口交接主文件

**唯一 Design 跨窗口接力入口。** Repository `zyyu1/personal-workspace`。建立于 2026-12-06（Europe/Berlin），观察到的父提交 `main@28f25caef7602856c332956588780c0028d52e96`。新 Design 窗口必须先 fetch 最新 `main`、核对在途 PR exact HEAD 和原始评论，再把本文件中的时间敏感内容当作当前事实。

## 现行工作闭环（2026-12-06，用户指示）

见 [PWS-GOV-01](../governance/PWS_FILE_BUS_WORKFLOW.md)：用户在 Design 窗口点选 → Design 写 `DECISION_BOARD.md` → Management（DeepSeek）派单给 Execution（Codex）或 QA（Codex）→ 结果经 `EXECUTION_TO_QA.md` / `QA_TO_DESIGN.md` 回到 Design → Design 核验、裁定、给出下一轮选项。

## 0. 当前快照（每次更新时覆盖）

**截至 2026-12-06 22:45 +01。QA Rev02 = ACCEPTED WITH FIXES（29/1/0）；Design G4 ACCEPTED at `3ba8b1d`（[ruling](009/REV02_G4_RULING.md)）；等待用户选择 G5。**

| 模块 | PR / exact SHA | 门禁 | 下一步（需用户点选） |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c714` | FINAL ACCEPTED 24/0/0 | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a8` | FINAL ACCEPTED 30/0/0 | — |
| 009 Exams & Past Papers | [PR #20](https://github.com/zyyu1/personal-workspace/pull/20) `2570685`（DRAFT） | G1 F-01 Rev01（`2f9d957`）；G2 dev evidence `21038df`；Design 已核 CI run 45055399240：head `2570685`、attempt 1、全部步骤 success、202/202 tests、lint 0 errors/12 warnings、smoke failures 0；G3 Rev01 at `2570685` = REJECTED 27/2/1（F-11 P1, row 28 FAIL）；[G4 ruling + Rev02](009/F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md) 已派 Execution；上次 G3 `a042be2` = INSUFFICIENT EVIDENCE 26/4/0 | G4 ACCEPTED → 等待用户选择 G5 合并 |
| I18N-01 中文默认 + 语言切换 | — | [DESIGN_DRAFT](I18N-01/DESIGN_DRAFT.md)；DEC-2=A：现在设计，009 合并后实现；中文+English；只翻译界面文字 | Design 完成 OSS 评审与冻结草案 |
| Dispatch B1/B2A | — | 历史 | — |
| B2B / B3 / Codex Queue / 010 | — | 暂停 / 未授权 | — |

**009 未决事项：** F-02 CI 披露裁定；“撤回之前的确认”能力（开发者 Rev01 §7.1，需单独设计）；F-03 瞬时 body 焦点 / 屏幕阅读器；F-04 已过期 legacy 考试仍列为 upcoming；F-05 “Available” 但 Open 禁用无说明；F-06 时区外观问题；F-07 smoke `checks` 计数含义；第 18/29/30 行 Windows、权限、真实浏览器证据；新线索：v2→v3 迁移同毫秒三重备份（共享 `repository.ts` `load()` 无并发合并，待 QA 核实）。

**记录约束：** PR 打开期间不在 `main` 上改模块 `STATUS.md`（分支也在改，会导致 PR 冲突）；实时状态记在 Board 和本文件，合并时统一对账 STATUS / INDEX。

**环境：** Windows 主机（DESKTOP-M70S9LP）+ WSL Ubuntu；nvm Node v24.23.0（默认，CI 一致）与 v22.23.5；QA 只读 clone `~/pw-qa`（`2570685`）。2026-12-06 WSL 在同时运行 Claude Code CLI、vite preview、Chrome DevTools 时内存耗尽、窗口被关闭 ⇒ Management 一次只派一个重负载任务；建议在 `%UserProfile%\.wslconfig` 设定 `memory=` 与 `swap=`。

**Design 写入通道：** 用户 2026-12-06 授予 Design 会话 git 推送权限；Design 直接提交到 `main`（作者 `yu ziyi`，普通提交，不 force）。

**决策与阻塞规则（用户 2026-12-06）：** 所有决策只在 Design 窗口完成；任何窗口遇到阻塞都写 `status=STOP` 报告并等待 Design 裁决。

## 1. 首次阅读顺序

本文件 → [PWS-GOV-01](../governance/PWS_FILE_BUS_WORKFLOW.md) → [`DECISION_BOARD.md`](../DECISION_BOARD.md) → 四个总线文件 → [`handoffs/INDEX.md`](INDEX.md)（INDEX 中 009 一行已过时，以本文件为准）→ 当前模块的 `DESIGN_APPROVED.md`、授权文件、QA 报告（`module-NNN-run-reports` 分支）。

## 2. 事件记录（只追加）

- 2026-12-06：Design 获得推送权限并通过 API 核验 CI run 45055399240（exact `2570685`，SUCCESS，202/202）。
- 2026-12-06：采用 PWS-GOV-01 四窗口文件总线；发布 QA Rev01 授权 `28f25ca`；QA 会话 Stage 1 中断（WSL OOM），无报告；用户要求暂停。
- 2026-12-06 19:15：用户恢复进程，DEC-1=A，Board seq 2 发布。
- 2026-12-06 20:05：用户新需求“中文默认界面、页面可切换”；DEC-2=A（009 合并后实现）、中文+English、只翻译界面文字；发布 I18N-01 DESIGN_DRAFT。未改 Board（避免 Management 覆盖在途的 to=QA 任务单）。
- 2026-12-06 20:34：QA Rev01 报告（`f1b828b`）REJECTED；20:37 用户委托 Design 按推荐方案直接派单（不含合并/关 Issue/新模块）；20:50 G4 裁定，F-01/F-02 CLOSED，Board seq 3 派 Rev02。
- 2026-12-06 21:13：Execution Rev02 回传 `3ba8b1d`；21:17 Design G2 ACCEPTED，Board seq 4 派 QA Rev02。
- 2026-12-06 22:40：QA Rev02 ACCEPTED WITH FIXES（`05806c6`）；22:45 Design G4 ACCEPTED，已知限制 A11Y-SR-1 / F-12 残留 / F-03/F-06/F-07。
