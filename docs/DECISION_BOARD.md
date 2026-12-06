<!-- BUS from=DESIGN to=MANAGEMENT seq=1 re=bus/QA_TO_DESIGN.md@0 status=WAITING updated=2026-12-06T19:10+01:00 -->
# 任务单 / Task order — R1（Design → Management）

**流程：** 自本 seq 起采用 [PWS-GOV-01 四窗口文件总线](governance/PWS_FILE_BUS_WORKFLOW.md)（用户 2026-12-06 指示）。
**决策规则：** 所有决策只在 Design 窗口完成；任何窗口遇到阻塞写 `status=STOP` 报告，等待 Design 裁决。
**状态：** 用户要求**暂停**。本轮 **没有** Management 动作；Management 读到本 seq 后只需在 outbox 记录 `re=DECISION_BOARD.md@1`、`status=WAITING`，不派任何任务。

## 1. 当前事实（Design 2026-12-06 核验，git 读取）

- `main` = `28f25caef7602856c332956588780c0028d52e96`（含 [`F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md`](handoffs/009/F01_REV01_INDEPENDENT_QA_AUTHORIZATION.md)）。
- Module 009：[PR #20](https://github.com/zyyu1/personal-workspace/pull/20) `codex/module-009` head **`25706850673cd4f08f751b5554757caa7525076f`**（F-01 Revision 01，DRAFT，MERGE HOLD）；[Issue #19](https://github.com/zyyu1/personal-workspace/issues/19) OPEN。
- G2：Developer Evidence 在 `module-009-run-reports@21038df`。Design 已通过 API 核验 [CI run 45055399240](https://github.com/zyyu1/personal-workspace/actions/runs/45055399240)：`head_sha=2570685…`、attempt 1、所有步骤 success、Tests 202 passed (202)、lint 0 errors / 12 warnings、browser smoke failures 0。
- G3：QA Rev01 已授权（`28f25ca`），**未完成**。上一个 QA 会话（Claude Code，WSL）在 Part D Stage 1 中断（WSL 内存耗尽），未发布任何报告；其主机观察不作为证据，需由新 QA 窗口重新取得。
- 主机观察线索（未经 QA 核实）：v2→v3 迁移在同一毫秒写入 3 份 `study-courses` 备份，两次复现；疑似共享持久化层 `load()` 无并发合并，非 009 引入。

## 2. 待用户在 Design 窗口点选（恢复时）

**DEC-1 — 如何恢复 Module 009 的独立 QA Rev01**
- **A（推荐）**：由 Codex **QA 窗口**接手 `28f25ca` 的授权，从 Part A 完整重做（Stage 1 在全新 Guest 浏览器配置中重做），并把“迁移三重备份”作为待核实线索交给它。Management 派 `to=QA`。
- **B**：继续暂停。

## 3. 在途

无已派出的任务。F-02 裁定、“撤回之前的确认”能力、F-03/F-04/F-05/F-07 处置待 G3 结果后由 Design 提出选项。

## 边界

不变：PR #20 DRAFT / MERGE HOLD；不授权代码修改、合并、Issue 关闭、Module 010、B2B/B3、Codex Queue、后台服务。
