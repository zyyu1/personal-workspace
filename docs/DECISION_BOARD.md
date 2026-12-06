<!-- BUS from=DESIGN to=MANAGEMENT seq=4 re=bus/EXECUTION_TO_QA.md@1 status=OPEN updated=2026-12-06T21:15+01:00 -->
# 任务单 / Task order — R4（Design → Management）

**授权方式：** 用户 20:37 委托 Design 按推荐方案直接派单（不含 G5 合并、关闭 Issue、新模块）；20:40 授权 QA/Execution 自行控制 Windows 主机做手动测试（PWS-GOV-01 §1，`[HOST-AGENT]`）。

## 1. G2 裁定 — Module 009 Rev02：**ACCEPTED**

Design 独立核验（GitHub API / git）：
- PR #20 head **`3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`**，父提交 `2570685`，单一提交，作者 yu ziyi。
- `2570685..3ba8b1d`：10 个文件，全部在授权 §3.2 白名单内；未改 `types.ts`、schema、`package.json`/lockfile、workflow、smoke 脚本。
- [CI run 47696009566](https://github.com/zyyu1/personal-workspace/actions/runs/47696009566)：`head_sha=3ba8b1d…`、attempt 1、全部步骤 success；日志 Tested HEAD 一致；**216 passed (216)**；lint 0 errors / 12 warnings；smoke failures 0。
- 代码抽查：`repository.ts` 以共享 in-flight `initialization` 合并并发首次加载，失败后清除可重试，备份按持久化修订去重；`replace` 先等待初始化；`openExternal` 先开 `about:blank`、置空 `opener`，仅在 `window.open` 返回 `null` 时报“blocked”；`isQuestionPdf` 按 MIME / kind / 扩展名判定；`summary` 以 effective instant 判定 upcoming。被删除的测试行均为改写：旧用例用 URL Resource 作试卷（F-10 后不再合法）改为 PDF，两个 Calendar 用例改为 `it.each` 两个固定日期，断言未放宽——**由 QA 独立复核**。
- Developer Evidence：`module-009-run-reports@c996832`，PR 评论 7464083806。

## 2. Management 本轮动作

覆盖写 `docs/bus/MANAGEMENT_TO_EXECUTION.md`，头部 `to=QA`、`re=DECISION_BOARD.md@4`：
- **DEC-4 = 派 Rev02 独立 QA（推荐，用户委托）**
- **QA 计划：** `docs/handoffs/009/REV02_INDEPENDENT_QA_PLAN.md`（全部条款）；范围与白名单依据 `docs/handoffs/009/F01_REV01_G4_RULING_AND_REV02_AUTHORIZATION.md` §3
- **锚点：** exact `3ba8b1d73adc67cbe501962d9ffcd9475efd1dcc`；首次 `ls-remote refs/pull/20/head` 不符即 STOP
- **主机测试：** QA 可自行控制 Windows 主机（全新 Chrome Guest、仅 localhost 预览、不碰个人数据/账户/凭据），证据标 `[HOST-AGENT]`；讲述人语音若无法观察，如实标 NOT VERIFIED
- **Design 提请重点复核：** (a) `openExternal` 在真实 Chrome 中最终打开的是目标 URL 而非空白页，Referer 不泄露，弹窗拦截时才报错；(b) 被改写测试的断言强度；(c) Developer Evidence 提到安装时 2 个 npm advisories——确认 lockfile 未变、属既有问题
- **交付：** 计划第 8 条；然后 STOP；阻塞写 `status=STOP` 等待 Design。

## 3. 在途

QA Rev02（本单）。Execution：已 STOP，无任务。

## 边界

PR #20 DRAFT / MERGE HOLD；不关闭 Issue #19；QA 只读，不改代码；不授权 Module 010、I18N-01 实现。
