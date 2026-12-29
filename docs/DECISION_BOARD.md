<!-- BOARD from=PM to=ALL seq=9 re=DESIGN_TO_PM.md@1 status=OPEN updated=2026-12-29T17:50:00+01:00 task_id=I18N-01-REWORK-01 -->
# Decision Board — R9（I18N-01 G2 裁定 REWORK REQUIRED 并派发定向修复）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **Design G2 评审提交：** `main@94aa088`（`DESIGN_TO_PM.md@1 DONE`，已由 `PM_TO_DESIGN.md@2 WAITING` 确认消费）
> **本轮授权附录：** [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)（`main@3a21dbd`）

## 1. 本轮用户决定（2026-12-29，PM 窗口）

- **DEC-13=A：** 采纳 Design `I18N-01_G2_TECHNICAL_REVIEW.md` 意见，裁定 I18N-01（`5439bfe`）`G2 = REWORK REQUIRED`，派 Execution 在 PR #22 原授权范围内定向修复 3 项问题（空项目 4 个资源按钮误启用、详情面板切语言残留中文、扫描器补齐深链/弹窗/错误态并更正报告计数）；同时正式明记 `.github/workflows/i18n-01-ci.yml` 的 `name`、`concurrency.group` 与 `github.head_ref` 三处差异（无权限扩大）。
- **DEC-14=A：** 采纳 Design 体积建议 **B**，正式接受并登记首屏预加载 JS 增长 `+49.68 kB gzip`（`133.66 → 183.34 kB`）为本地优先双语应用的已知权衡项，保留同步即时切换，不纳入本轮返工。

## 2. 当前活动任务与门禁状态

- **活动任务（唯一重负载任务）：** `I18N-01-REWORK-01`（Execution 定向返工），经 `docs/bus/PM_TO_EXECUTION.md` `seq=1 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 REWORK REQUIRED`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）
  - Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 历史起点：`cec428511eec1060f838feece68f8c32cc83e74d`；返工起点：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **I18N-01 独立 QA：** `NOT RELEASED`（须待返工新 HEAD 通过 G2 复审及 Design 更新 QA 附录锚点后释放）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `I18N-01-REWORK-01`（Execution；完成并回传前禁止同时派发 QA）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 2 | `DESIGN_TO_PM.md@1` | `WAITING` | `I18N-01-G2-REV-01` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 1 | `PM_TO_DESIGN.md@1` | `DONE` | `I18N-01-G2-REV-01` |
| **PM → Execution** | `docs/bus/PM_TO_EXECUTION.md` | **1** | `EXECUTION_TO_PM.md@0` | **`OPEN`** | **`I18N-01-REWORK-01`** |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 0 | `PM_TO_EXECUTION.md@0` | `WAITING` | `NONE` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

## 4. 风险与边界

- 新返工提交将产生新的候选 HEAD；当前 `QA_PLAN_ADDENDUM_01.md`（锚定 `5439bfe`）不自动扩展至新 SHA，须在返工完成后由 Design 复核并更新锚点。
- 禁止事项：不修改 workflow/持久化/schema/依赖、不异步化词典、不释放 QA、不合并 PR #22、不关闭 Issue #21、不恢复 B2B、不启动 Module 010 / B3 / Codex Queue。

## 5. 下一步允许动作

等待 Execution 完成 `I18N-01-REWORK-01` 并经 `docs/bus/EXECUTION_TO_PM.md`（`seq=1 DONE`）回报新 HEAD 与 exact-head CI → PM 核验后派 Design 复核新 SHA 及更新 QA 附录 → 录 `G2 PASS` 后释放独立 QA。
