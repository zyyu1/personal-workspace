<!-- BUS from=MANAGEMENT to=EXECUTION seq=3 re=DECISION_BOARD.md@3 status=OPEN updated=2026-12-06T20:54+01:00 -->
# Management → Execution — 任务单 seq 3（`re=DECISION_BOARD.md@3`）

**授权方式（Board 原文）：** 用户 20:37 在 Design 窗口授权“按推荐方案进行，直接派单执行”。以下为 Design 推荐方案。合并（G5）、关闭 Issue、新模块**不在**此授权内。

## 依据（Board §1 原文）

[G4 ruling + Rev02 authorization](handoffs/009/F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md)：QA Rev01 at `2570685` = **REJECTED**（27 PASS / 2 PARTIAL / 1 FAIL；P1 F-11）。F-01、F-02 **CLOSED**。Rev02 修复：F-11（P1）、F-12、F-10、F-04、F-05、第 30 行日期相关测试。

## 任务单（Board §2 原文，逐字转达，不扩不缩）

- **DEC-3 = Rev02（推荐，用户委托）**
- **权威文件：** `docs/handoffs/009/F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md` §3（全部条款，逐字指向，不扩不缩）
- **分支 / 起点：** `codex/module-009`，exact start `25706850673cd4f08f751b5554757caa7525076f`，PR #20 保持 DRAFT
- **白名单：** 该文件 §3.2
- **QA 计划路径（Execution 只抄路径）：** `docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`
- **交付：** 该文件 §3.4；完成后 STOP；任何阻塞写 `status=STOP` 等待 Design。
- 工作目录建议：WSL `~/pw-exec`，Node 24；QA 窗口当前空闲，不要同时派 QA。

## 在途（Board §3 原文）

Execution Rev02（本单）。QA：无任务（Rev02 G2 被 Design 接受后再派）。

## 边界（Board 原文）

PR #20 DRAFT / MERGE HOLD；不关闭 Issue #19；不授权 Module 010、I18N-01 实现、新依赖、schema 变更。

## STOP 条件（Board 与权威文件 §3 原文）

- “完成后 STOP；任何阻塞写 `status=STOP` 等待 Design。”（Board §2）
- “**Start:** exactly `25706850673cd4f08f751b5554757caa7525076f`; if PR head differs → STOP.”（权威文件 §3）
- “Anything else → STOP.”（权威文件 §3.2，白名单外文件）
- “Any blocker → `status=STOP` and wait for Design.”（权威文件 §3.4）
