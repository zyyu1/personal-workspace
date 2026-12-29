# I18N-01 — Execution Authorization Addendum 03A（同等隔离 Linux Node 24 执行容器等效裁定）

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **Task ID：** `I18N-01-3A-REWORK-01R2`（取代因平台额度中止且零副作用的 `I18N-01-3A-REWORK-01` / `PM_TO_EXECUTION.md@5` `74473ef`）
- **Governance Basis：** `PWS-GOV-02 §6`（“窗口所属会话或模型变化不改变文件所有权”）、`PWS-GOV-02 §11`（阻塞协调）及用户 2026-12-29 23:55 / 00:25 持续推进与环境等效裁定指示。
- **Supplements（不覆盖原文）：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_03.md)（全部技术范围、文件白名单、禁止项、退出标准与门禁保持逐字不变）
- **Target PR / Branch / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01` → `main`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Unchanged Start Anchor：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`

## 1. 前序平台额度中止事实（STOP-04）

- 2026-12-29 `I18N-01-3A-REWORK-01`（`PM_TO_EXECUTION.md@5`，`74473ef`）派发至独立 Codex Cloud 会话（`thread 6b343bf6-8c78-83eb-adb6-b0d546705066`），但该会话在执行前因平台额度耗尽发生系统级终止（`You've hit your usage limit ... try again at Dec 30th, 2026 2:31 AM`），无可见执行输出。
- PM 已独立复核：PR #22 仍为 OPEN / DRAFT 且精确停在 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，`EXECUTION_TO_PM.md` 仍为 `seq=3`，无新提交、无新 CI 运行。**本次额度中止不构成技术失败，更不构成 G2/G3 PASS。**

## 2. 同等隔离执行容器裁定（不放宽任何技术或门禁标准）

PM 正式裁定：允许在以下**任一**全新隔离 Linux（Node 24）容器会话中承接 `I18N-01-3A-REWORK-01R2`：

1. **全新独立对话的隔离 Antigravity Linux（Node 24）容器会话**（首选，立即可推进）：
   - **严格角色与环境隔离：** 必须由用户新开独立的 Antigravity Execution 对话（独立 VM 容器、独立干净 git clone），**严禁由当前 PM 对话自身或其子代理代写产品代码**，亦不得与 Design 或 QA 共享工作区。
   - **强制工具链校验（不降级）：** 若容器默认非 Node 24（例如预装 Node 22），须在容器环境内先准备并使用 **Node 24.x**（验证 `node -v` 为 `v24.x`，与 CI 一致），且**严禁修改仓库内 `package.json` 或 `package-lock.json`**；无头浏览器（Chromium/Playwright）探针与脚本必须完全置于仓库之外。
   - 若无法在容器内取得合规 Node 24.x 或仓库外无头 Chromium 能力，须立即写 `EXECUTION_TO_PM.md` `seq=4 status=STOP` 回流 PM，**严禁降级用 Node 22 或跳过无头浏览器核验**。
2. **全新独立的 Codex Cloud Linux（Node 24）容器会话**（备选，额度恢复后亦同等有效）。

## 3. 逐字保持不变的全部边界

- 全部技术需求（[`I18N-01_STAGE3A_REMEDIATION_DESIGN.md`](./I18N-01_STAGE3A_REMEDIATION_DESIGN.md) §1–§6）、精确文件白名单与禁止项（[`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_03.md) §2–§3）、提交作者 `yu ziyi`、非强制普通提交、预固定 5 轮 `StudyLearning.test.tsx`、仓库外无头 Chromium 核验、自然 `pull_request` exact-head `I18N-01 CI`（失败即 STOP，不擅自复跑）、新报告 `I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md` 与 PR 评论要求**完全不变**。
- **阶段 3B、最终 G3、G4 验收与 G5 合并继续严格 HOLD；严禁将额度中止或开发者证据误作 G2/G3 PASS。**
