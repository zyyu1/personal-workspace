<!-- BOARD from=PM to=ALL seq=8 re=DECISION_BOARD.md@7 status=OPEN updated=2026-12-29T17:37:00+01:00 task_id=I18N-01-G2-REV-01 -->
# Decision Board — R8（I18N-01 G2 技术评审派发）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **产品文档与 DEC-9 附录提交：** `main@35b9ff5ec4bdf4f4279a237718c24a17f97aa165`
> **说明：** 本文件由 PM 唯一维护，仅作项目决策、门禁与状态登记；Design、Execution、QA 仅响应各自配对 `PM_TO_*.md` 总线任务单。

## 1. 现行有效用户决定（2026-12-29，PM 窗口）

- **DEC-8=A：** 先完成 `PWS-GOV-02` 治理切流（已完成），再在新架构下推进 I18N-01 G2 与独立 QA。
- **DEC-9=A：** 正式追认 I18N-01 云端容器执行与新增只读 `.github/workflows/i18n-01-ci.yml`（已落盘于 [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md)）；`+49.7 kB` 首屏包体积交 Design G2 评估。
- **DEC-10=A / DEC-11=A：** `PWS-GOV-02` 经 Design 设计、PM 审校与用户批准，21 文件一次性切流完成，单写者规则全面生效。
- **DEC-12=A：** PM 已建立 `docs/product/` 四份初始产品文档与 `EXECUTION_AUTHORIZATION_ADDENDUM_01.md`，并现通过 `docs/bus/PM_TO_DESIGN.md`（`seq=1`）派发 `I18N-01-G2-REV-01`。

## 2. 当前活动任务与门禁状态

- **活动任务：** `I18N-01-G2-REV-01`（Design G2 架构符合性评审 + `QA_PLAN_ADDENDUM_01.md`），经 `docs/bus/PM_TO_DESIGN.md` `seq=1 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / IMPLEMENTATION RETURNED / G2 IN REVIEW`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）
  - Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - Exact start：`cec428511eec1060f838feece68f8c32cc83e74d`
  - Exact candidate head：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`（parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`）
  - Developer Evidence：`i18n-01-run-reports@2899c804fde398353f99fd2ee926a718914c553b`
  - CI run：`51604926292`（待 Design 独立核验）
- **I18N-01 独立 QA：** `NOT RELEASED`（须待 `G2 PASS`）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`（本次 Design 评审为只读技术审计，非 WSL 重负载构建/浏览器任务）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| **PM → Design** | `docs/bus/PM_TO_DESIGN.md` | **1** | `DESIGN_TO_PM.md@0` | **`OPEN`** | **`I18N-01-G2-REV-01`** |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 0 | `PM_TO_DESIGN.md@0` | `WAITING` | `NONE` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 0 | `EXECUTION_TO_PM.md@0` | `WAITING` | `NONE` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 0 | `PM_TO_EXECUTION.md@0` | `WAITING` | `NONE` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- 待评估：I18N-01 首屏预加载 JS `+49.7 kB gzip` 增长与已披露已知限制。
- 禁止事项：不授权修改 `i18n-01` 代码、不释放 G3 QA、不合并 PR #22、不关闭 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

等待 Design 完成 `I18N-01-G2-REV-01` 并在 `docs/bus/DESIGN_TO_PM.md` 返回 `seq=1 DONE`（或 `STOP`）→ PM 核验后形成 G2 结论（如涉及 `+49.7 kB` 返工或权衡决策，呈报用户决定）。
