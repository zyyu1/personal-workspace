<!-- BUS from=MANAGEMENT to=QA seq=4 re=DECISION_BOARD.md@4 status=OPEN updated=2026-12-06T21:24+01:00 -->
# Management → QA — 任务单 seq 4（`re=DECISION_BOARD.md@4`）

**授权方式（Board 原文）：** 用户 20:37 委托 Design 按推荐方案直接派单（不含 G5 合并、关闭 Issue、新模块）；20:40 授权 QA/Execution 自行控制 Windows 主机做手动测试（PWS-GOV-01 §1，`[HOST-AGENT]`）。

## 任务单要素

- **DEC-4 = 派 Rev02 独立 QA（推荐，用户委托）**
- **exact SHA：** `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`（分支 `codex/module-009`，PR #20 保持 DRAFT）
- **代码范围白名单：** 授权文件 §3.2；`main` 写权限仅 `docs/bus/QA_TO_DESIGN.md`（PWS-GOV-01 §4）
- **报告交付分支：** `module-009-run-reports`

## 任务单（Board §2 原文，逐字转达，不扩不缩）

- **DEC-4 = 派 Rev02 独立 QA（推荐，用户委托）**
- **QA 计划：** `docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`（全部条款）；范围与白名单依据 `docs/handoffs/009/F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md` §3
- **锚点：** exact `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`；首次 `ls-remote refs/pull/20/head` 不符即 STOP
- **主机测试：** QA 可自行控制 Windows 主机（全新 Chrome Guest、仅 localhost 预览、不碰个人数据/账户/凭据），证据标 `[HOST-AGENT]`；讲述人语音若无法观察，如实标 NOT VERIFIED
- **Design 提请重点复核：** (a) `openExternal` 在真实 Chrome 中最终打开的是目标 URL 而非空白页，Referer 不泄露，弹窗拦截时才报错；(b) 被改写测试的断言强度；(c) Developer Evidence 提到安装时 2 个 npm advisories——确认 lockfile 未变、属既有问题
- **交付：** 计划第 8 条；然后 STOP；阻塞写 `status=STOP` 等待 Design。

## 交付（QA 计划第 8 条原文）

> **Deliverable:** LaTeX report `docs/handoffs/009/reports/MODULE_009_REV02_INDEPENDENT_QA_<sha7>.tex` on `module-009-run-reports`, PR #20 comment, Issue #19 short comment, `QA_TO_DESIGN.md`; verdict ACCEPTED / ACCEPTED WITH FIXES / REJECTED / INSUFFICIENT EVIDENCE; then STOP.

## 在途（Board §3 原文）

QA Rev02（本单）。Execution：已 STOP，无任务。

## 边界（Board 原文）

PR #20 DRAFT / MERGE HOLD；不关闭 Issue #19；QA 只读，不改代码；不授权 Module 010、I18N-01 实现。

## STOP 条件（Board 原文）

- “首次 `ls-remote refs/pull/20/head` 不符即 STOP”（Board §2）
- “然后 STOP；阻塞写 `status=STOP` 等待 Design”（Board §2）
