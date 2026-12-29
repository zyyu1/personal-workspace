<!-- BOARD from=PM to=ALL seq=10 re=EXECUTION_TO_PM.md@1 status=OPEN updated=2026-12-29T18:04:00+01:00 task_id=I18N-01-REWORK-01R2 -->
# Decision Board — R10（登记 Execution WSL 资源 STOP 并重派 `I18N-01-REWORK-01R2`）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **前序 STOP 原始回报：** `main@4ec760cf7b785830bf48a906aa5f4636b48826af`（`EXECUTION_TO_PM.md@1 STOP`，`task_id=I18N-01-REWORK-01`）
> **现行授权附录（范围不变）：** [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)（`DEC-13=A`、`DEC-14=A`）

## 1. 阻塞登记与重派说明

- **STOP-01（环境阻塞，已登记）：** 2026-12-29 Execution 执行 `I18N-01-REWORK-01` 预检时，WSL Ubuntu 启动失败（`Wsl/Service/CreateInstance/CreateVm/HCS/ERROR_NO_SYSTEM_RESOURCES`），且原 Windows Execution 会话无可用独立云容器。Execution 严格按规停止，未改动 `i18n-01` 候选分支（已复核 PR #22 HEAD 仍为 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）。
- **用户指令与 PM 处置：** 用户确认全项目窗口空闲，指示 PM 核对 `EXECUTION_TO_PM.md`、推荐最小合规环境方案并重新派单。
- **重派方案（不扩大授权范围）：** 发布新任务单 `I18N-01-REWORK-01R2`（`PM_TO_EXECUTION.md` `seq=2 OPEN`，`re=EXECUTION_TO_PM.md@1`）。推荐首选 **方案 A：独立云端容器 Execution 会话（Node 24，Addendum 02 已授权，复用 12-24 成功路径）**；亦支持 **方案 B：恢复本机 WSL `~/pw-exec`（Node 24）**。本单不授权未验证的 Windows 原生 Node 环境。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-REWORK-01R2`（Execution 定向返工重派），经 `docs/bus/PM_TO_EXECUTION.md` `seq=2 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 REWORK REQUIRED`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）
  - Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 历史起点：`cec428511eec1060f838feece68f8c32cc83e74d`；返工起点：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`（未变更）
- **I18N-01 独立 QA：** `NOT RELEASED`
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-REWORK-01R2`（Execution；待用户在具备 Node 24 的独立云端容器或恢复后的 WSL 中承接）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 2 | `DESIGN_TO_PM.md@1` | `WAITING` | `I18N-01-G2-REV-01` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 1 | `PM_TO_DESIGN.md@1` | `DONE` | `I18N-01-G2-REV-01` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **2** | **`EXECUTION_TO_PM.md@1`** | **`OPEN`** | **`I18N-01-REWORK-01R2`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 1 | `PM_TO_EXECUTION.md@1` | `STOP` | `I18N-01-REWORK-01` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- 若用户既无可用云端 Execution 会话又无法短期恢复 WSL，须回到 PM 窗口决定是否单独授权 Windows 原生 Node 24 执行附录（Addendum 03）。
- 禁止事项不变：不修改 workflow/持久化/schema/依赖、不异步化词典、不释放 QA、不合并 PR #22、不关闭 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

用户启动独立云端 Execution 会话（推荐）或恢复 WSL 后承接 `PM_TO_EXECUTION.md` `seq=2`（`I18N-01-REWORK-01R2`）→ 回报 `EXECUTION_TO_PM.md` `seq=2 DONE` → PM 核验后派 Design 复核新 SHA 及更新 QA 附录。
