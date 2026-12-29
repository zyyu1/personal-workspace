<!-- BOARD from=PM to=ALL seq=14 re=QA_TO_PM.md@1 status=STOP updated=2026-12-29T22:35:00+01:00 task_id=I18N-01-QA-01 -->
# Decision Board — R14（登记 QA STOP-03：WSL 宿主资源不足，G3 与合并维持 HOLD）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **QA STOP 原始回报：** `main@150e23a839532dc4bbdcf190d2e68c766af6e861`（`QA_TO_PM.md@1 STOP`，已由 `PM_TO_QA.md@2 WAITING` 确认消费）
> **正式授权基线：** [`I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`](./handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)（`G2 = PASS`）

## 1. STOP-03 阻塞登记与处置

- **STOP-03（独立 QA 环境阻塞，已登记）：** 独立 QA 在 `I18N-01-QA-01` 只读预检中核验 PR #22 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、61/5 文件范围、`module-009-ci.yml` 原 blob 及 `i18n-01-ci.yml` 三处差异、CI `52572429917` attempt 1（257/258）与 attempt 2（258/258）原始日志均一致；随后尝试启动 Windows 上已停止的 WSL Ubuntu 时触发 `Wsl/Service/CreateInstance/CreateVm/HCS/ERROR_NO_SYSTEM_RESOURCES`（exit `-1`），无法进入 WSL Node 24 及开展完整 G3 / Windows Chrome Guest 验证。QA 严格按规 STOP，未改候选代码、未重跑 CI、未修改系统设置、未宣称 PASS。
- **当前控制状态：** **G3 维持 HOLD / STOP，G4 与 G5 合并维持 HOLD**；不自动执行 `wsl --shutdown` 或任何系统变更。
- **待用户决策（`DEC-15`）：** PM 正在 PM 窗口向用户呈报下一步合规环境方案（A：两段式拆解——独立云端 Codex Linux Node 24 先跑 3A 逻辑/构建/测试/稳定性，Windows 真机留待 3B 补验；B：等待用户手动恢复本机 WSL 后一次性完成完整 G3；C：若本机 Windows 原生已有 Node 24，经 Design 附录授权替代 WSL）。

## 2. 当前活动任务与门禁状态

- **活动任务：** `NONE`（`I18N-01-QA-01` 因 `STOP-03` 暂停；全项目 Design / Execution / QA 窗口均空闲）
- **I18N-01：** `G1 FROZEN / G2 PASS / G3 STOP (HOLD)`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）；Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 精确候选：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未变更）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 4 | `DESIGN_TO_PM.md@2` | `WAITING` | `I18N-01-G2-REV-02` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 2 | `PM_TO_DESIGN.md@3` | `DONE` | `I18N-01-G2-REV-02` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 2 | `QA_TO_PM.md@1` | `WAITING` | `I18N-01-QA-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 1 | `PM_TO_QA.md@1` | `STOP` | `I18N-01-QA-01` |

## 4. 风险与边界

- 宿主机 Windows WSL 连续两次（`STOP-01` 与 `STOP-03`）报 `HCS/ERROR_NO_SYSTEM_RESOURCES`，未手动释放/调整宿主机资源前不宜盲目重跑 WSL 任务。
- 禁止事项：不降格 20 行冻结验收矩阵、不把预检或云端 smoke 当作 G3 PASS、不自动执行 `wsl --shutdown` 或改系统设置、不进入 G4/G5、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

等待用户在 PM 窗口确认 `DEC-15` 合规环境方案后再行组织 Design（如需 `QA_PLAN_ADDENDUM_03.md`）或重派独立 QA。
