<!-- BOARD from=PM to=ALL seq=17 re=QA_TO_PM.md@2 status=OPEN updated=2026-12-29T23:26:00+01:00 task_id=I18N-01-3A-FIX-DESIGN -->
# Decision Board — R17（登记阶段 3A QA 5 FAIL / 5 P2，派 Design 出具返修技术方案）

> **治理版本：** `PWS-GOV-02`（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
> **阶段 3A 独立 QA 回报：** `main@1a62ca9c2c638c8bded614feb870c9fc880edac1`（`QA_TO_PM.md@2 DONE`，已由 `PM_TO_QA.md@4 WAITING` `957fe2d` 确认消费）
> **阶段 3A 完整报告：** `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`（`I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`）

## 1. 阶段 3A 独立 QA 核验结论（原样保留）

- **目标候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01`）精确 SHA `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（未改动），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）。
- **冻结 20 行矩阵（阶段 3A）：** **10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED**（P0=0, P1=0, **P2=5**）。
  - **FAIL：** 行 2（打开详情后键盘 Tab 无法抵达语言切换器）、行 3（`MaterialImportWizard` 成功提示切英文残留中文）、行 5（`Venue Explorer` 中文表头 `Track` 未翻译）、行 14（390px 时间线整页溢出 + 1024px 英文 `Venue Explorer` 按钮越界侧栏）、行 15（英文 Progress 已有单元打开后立即 Escape 一次未关闭 + 目录键盘受限）。
  - **PARTIAL：** 行 12（扫描器编号 10–12 为无效实验路径且放行 `Track`）、行 17（CI attempt 1 失败仍有效且根因未定）、行 20（007/008 浏览器回归命中缺陷 2 与缺陷 4）。
  - **NOT VERIFIED（留待阶段 3B）：** 行 18（真实 Windows Chrome Guest）、行 19（真实读屏 / `A11Y-SR-1`）。
- **PM 处置：** 严格不降门槛、不跳过修复。因缺陷 1（`InspectorShell` 焦点陷阱契约）与缺陷 4（`LearningProgressView` / `InspectorShell` 立即 Escape 失效生命周期）涉及共享架构与跨模块回归契约，按 `PWS-GOV-02` 先派 Design 出具返修技术方案与精确白名单（`I18N-01-3A-FIX-DESIGN`），随后由 PM 派 Execution 实施修复，并在新 SHA 上重走 G2 与重锚 3A/3B。

## 2. 当前活动任务与门禁状态

- **活动任务：** `I18N-01-3A-FIX-DESIGN`（Design 阶段 3A 缺陷根因分析与返修技术设计），经 `docs/bus/PM_TO_DESIGN.md` `seq=7 OPEN` 派发。
- **I18N-01：** `G1 FROZEN / G2 PASS (cd95f29) / STAGE 3A DEFECTS — REMEDIATION DESIGN`（**3B、最终 G3、G4、G5 严格 HOLD**）
- **Module 007 / 008 / 009：** `MERGED / FINAL ACCEPTED`
- **B2B V1.1：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`（Execution 与 QA 均空闲；Design 为只读源码分析与设计）

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| **PM → Design** | `docs/bus/PM_TO_DESIGN.md` | **7** | `DESIGN_TO_PM.md@3` | **`OPEN`** | **`I18N-01-3A-FIX-DESIGN`** |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 3 | `PM_TO_DESIGN.md@5` | `DONE` | `I18N-01-QA-ADDENDUM-03` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 4 | `EXECUTION_TO_PM.md@3` | `WAITING` | `I18N-01-REWORK-01R3` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 3 | `PM_TO_EXECUTION.md@3` | `DONE` | `I18N-01-REWORK-01R3` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 4 | `QA_TO_PM.md@2` | `WAITING` | `I18N-01-QA-3A-01` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 2 | `PM_TO_QA.md@3` | `DONE` | `I18N-01-QA-3A-01` |

## 4. 风险与边界

- 任何修复产生的新 SHA 必须重新过 G2 并按 `QA_PLAN_ADDENDUM_03.md §1` 重新验证阶段 3A 与阶段 3B，旧 `cd95f29` 报告与 `dist/` 清单仅留作历史。
- 禁止事项：不降门槛、不绕过 Design 直接让 Execution 猜改 `InspectorShell` / `LearningProgressView`、不提前派发 3B、不合并 PR #22、不关 Issue #21。

## 5. 下一步允许动作

Design 返回 `I18N-01_STAGE3A_REMEDIATION_DESIGN.md`（`DESIGN_TO_PM.md` `seq=4 DONE`）→ PM 审校（必要时就交互取舍呈用户确认）→ PM 发布 `EXECUTION_AUTHORIZATION_ADDENDUM_03.md` 并派独立云端 Execution 实施修复 → G2 复审 → 重锚阶段 3A 与 3B。
