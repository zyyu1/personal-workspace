<!-- BOARD from=PM to=ALL seq=20 re=DECISION_BOARD.md@19 status=OPEN updated=2026-12-30T01:06:00+01:00 task_id=I18N-01-3A-REWORK-01R2 -->
# Decision Board — R20（登记 R2 执行会话模型额度中断 STOP-05，裁定同一隔离执行会话切换可用模型原地续作，`seq=6` 不变）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **有效授权（逐字不变）：** [`EXECUTION_AUTHORIZATION_ADDENDUM_03.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md) + [`EXECUTION_AUTHORIZATION_ADDENDUM_03A.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03A.md)；派单 [`PM_TO_EXECUTION.md`](./bus/PM_TO_EXECUTION.md) `seq=6`

## 1. STOP-05 登记（模型额度中断，任务未完成）

- 用户报告：`I18N-01-3A-REWORK-01R2` 的原隔离 Antigravity Execution 会话因 Gemini 模型额度耗尽中断（UI 进度 3/7）。据用户转述（**PM 未见原始日志，均为未核实的执行者自述**）：已备 Node `v24.24.0` / npm `11.21.3` / 仓库外 Chromium `159.0.8154.6`；旧 SHA 40 轮 Progress Escape 轨迹 0/40 出现路由回写/重开，因此 `LearningProgressView.tsx` **不满足条件授权，禁止修改**；UI 显示 `12 files changed +963/-95` 本地未提交改动。
- **PM 独立复核（`main@51ed0556eb977599d2eee0ad882cc06f748384e4`）：** `refs/heads/i18n-01` 与 `refs/pull/22/head` 均仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，PR #22 OPEN / DRAFT（5 commits），无新 CI 运行；`EXECUTION_TO_PM.md` 仍为 `seq=3`。**R2 未完成，不构成任何 PASS。**

## 2. PM 裁定：同一隔离执行会话切换可用模型原地续作

依据 `PWS-GOV-02 §6`（“窗口所属会话或模型变化不改变文件所有权”）与 Addendum 03A §2（容器授权不限定模型）：

1. **批准**原隔离 Antigravity Execution 会话（同一对话、同一 VM、同一工作区）切换至可用 Claude 模型继续 `I18N-01-3A-REWORK-01R2`；**不重建容器、不重新 clone、不重复已完成修改**。该会话仍须与 PM / Design / QA 会话隔离，PM 会话不代写代码。
2. **无需新授权文件，`PM_TO_EXECUTION.md` 保持 `seq=6 OPEN` 不变**；回报仍为 `EXECUTION_TO_PM.md` `seq=4 re=PM_TO_EXECUTION.md@6`（`DONE` 或 `STOP`），`task_id=I18N-01-3A-REWORK-01R2`。
3. **续作前强制现场核对（任一不符立即 `STOP`）：**
   - `git status` / `git diff --stat` / `git diff` 全量核对：本地 HEAD 仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，远端未变；全部改动路径 ⊆ Addendum 03 §2 的 12 个直接授权文件；**`LearningProgressView.tsx` 不得出现在 diff 中**；仓库内不得有探针、trace、截图等未跟踪产物（须在仓库外）；不得触及任何禁止项文件。
   - 核对正在运行与已结束的进程（如残留 dev server / Chromium / vitest），确认无半写入状态；残留进程仅可在本 VM 内正常结束，**不得触碰宿主系统或 WSL**。
   - 核对已有原始日志与 40 轮轨迹证据确实存在于仓库外且可追溯；**缺失或不可复核的证据不得引用，须在本会话重新生成**，未核实结果不得当 PASS。
   - 逐条对照 Design §1–§6 判定每项修改“已完成 / 未完成”，只补未完成部分，禁止扩大范围。
4. **后续验证全部按原规则在续作会话内实际重跑并留原始输出**（`node -v` 须为 `v24.x`）：`npm ci`、typecheck、lint、build + gzip、`npm test -- --run`、`git diff --check`、预固定 5 轮 `StudyLearning.test.tsx`、仓库外无头 Chromium 全量核验；然后普通提交推送 `i18n-01`，自然 exact-head `I18N-01 CI` **失败即 STOP，不得复跑**。
5. **现场丢失**（工作区/改动不可恢复、无法确认改动来源）或**边界不符**时，写 `seq=4 status=STOP` 附证据回流 PM，不得自行重建后静默继续。

## 3. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-3A-REWORK-01R2`（原隔离 Antigravity Execution 会话切换可用 Claude 模型续作；或额度恢复后的同会话），`PM_TO_EXECUTION.md` `seq=6 OPEN`。
- **I18N-01：** `G1 FROZEN / STAGE 3A REMEDIATION IN PROGRESS`（**3B、最终 G3、G4、G5 严格 HOLD**）；PR #22 OPEN / DRAFT，Issue #21 OPEN；起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未变更）。
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`

## 4. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 8 | `DESIGN_TO_PM.md@4` | `WAITING` | `I18N-01-3A-FIX-DESIGN` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 4 | `PM_TO_DESIGN.md@7` | `DONE` | `I18N-01-3A-FIX-DESIGN` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **6** | `EXECUTION_TO_PM.md@3` | **`OPEN`** | **`I18N-01-3A-REWORK-01R2`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 4 | `QA_TO_PM.md@2` | `WAITING` | `I18N-01-QA-3A-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 2 | `PM_TO_QA.md@3` | `DONE` | `I18N-01-QA-3A-01` |

## 5. 风险与边界

- 模型切换后上下文可能不完整：续作会话必须以仓库与仓库外原始证据为准，不得依赖 UI 摘要或前序模型自述。
- 禁止事项：不改冻结门槛、不由 PM 代写代码、不擅自复跑失败 CI、不自动关 WSL 或改宿主系统、不释放 QA、不转 Ready、不合并 PR #22、不关 Issue #21。

## 6. 下一步允许动作

原隔离 Execution 会话切换可用 Claude 模型 → 现场核对 → 续作并回报 `EXECUTION_TO_PM.md` `seq=4 re=PM_TO_EXECUTION.md@6`（`DONE` / `STOP`）→ PM 独立核验新 SHA 与 exact-head CI → 派 Design G2 复审与 `QA_PLAN_ADDENDUM_04.md` 重锚。
