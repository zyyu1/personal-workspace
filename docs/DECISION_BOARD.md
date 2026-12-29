<!-- BOARD from=PM to=ALL seq=13 re=DESIGN_TO_PM.md@2 status=OPEN updated=2026-12-29T19:06:00+01:00 task_id=I18N-01-QA-01 -->
# Decision Board — R13（裁定 I18N-01 G2 PASS 并正式释放精确 SHA G3 独立 QA）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **Design Rev02 复审提交：** `main@d1d2fa5c641a97649f40b257679f72d59318b820`（`DESIGN_TO_PM.md@2 DONE`，已由 `PM_TO_DESIGN.md@4 WAITING` `ace46a1` 确认消费）
> **PM G2 PASS 与 G3 QA 正式授权：** [`I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`](./handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)（`main@ace46a1`）

## 1. PM 正式 G2 裁定

- **候选对象：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01` → `main`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **精确锚点：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`）
- **G2 门禁结论：** **`G2 = PASS`**（依据 Design `I18N-01_G2_REV02_TECHNICAL_REVIEW.md` 与 PM 独立核验）
- **按实登记的更新数值与风险：**
  - 首屏预加载 JS：`183.43 kB gzip`（较原起点 `133.66 kB` 增 `+49.77 kB`，较父提交 `183.34 kB` 增 `+0.09 kB`），同步双词典架构不变，仍属 `DEC-14=A` 已接受之已知权衡。
  - CI `52572429917` attempt 1 FAIL（`StudyLearning.test.tsx:200`，257/258）与 attempt 2 SUCCESS（258/258）双披露保留；开发单文件 5/5 未附逐次原始日志，根因未定，已作为强制重点交 G3 独立 QA 按 `QA_PLAN_ADDENDUM_02.md §2` 核查。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-QA-01`（独立 Review Only QA，锚定 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`），经 `docs/bus/PM_TO_QA.md` `seq=1 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 PASS / G3 INDEPENDENT QA IN PROGRESS`
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-QA-01`（QA 独立会话；Execution 与 Design 均空闲）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 4 | `DESIGN_TO_PM.md@2` | `WAITING` | `I18N-01-G2-REV-02` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 2 | `PM_TO_DESIGN.md@3` | `DONE` | `I18N-01-G2-REV-02` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| **PM → QA** | `docs/bus/PM_TO_QA.md` | **1** | `QA_TO_PM.md@0` | **`OPEN`** | **`I18N-01-QA-01`** |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- 若本机 WSL 仍受内存资源限制，QA 须按规写 `status=STOP` 回流 PM，不得降低检查要求或跳过 WSL/Windows 真机项。
- 禁止事项：不改候选分支代码、不复跑远端 CI、不放宽 20 行冻结矩阵、不裁定 G4、不合并 PR #22、不关 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

等待独立 QA 完成 `I18N-01-QA-01` 并经 `docs/bus/QA_TO_PM.md`（`seq=1 DONE` 或 `STOP`）回报 → PM 核验原始 QA 报告并组织 G4 验收（含 Design 技术风险意见）→ 呈报用户做 G5 合并决策。
