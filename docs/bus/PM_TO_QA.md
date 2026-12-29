<!-- BUS from=PM to=QA seq=4 re=QA_TO_PM.md@2 status=WAITING updated=2026-12-29T23:25:00+01:00 task_id=I18N-01-QA-3A-01 -->
# PM → QA — 确认收悉 `I18N-01-QA-3A-01`（阶段 3A 证据已登记，3B 与合并维持 HOLD）

- **已消费回报：** `docs/bus/QA_TO_PM.md@2`（`1a62ca9c2c638c8bded614feb870c9fc880edac1`，`status=DONE`）
- **PM 独立核验已登记：**
  - 候选 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) / `i18n-01` 仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（OPEN / DRAFT，零改动）。
  - 独立 LaTeX 报告 `i18n-01-run-reports@3889bc4677807399ae12b143542a7fcfb62ead28`（`I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`，仅追加 1 文件，历史未覆盖）、PR #22 评论 `8201729902` 与 Issue #21 简评 `8201730455` 均已核实。
  - 原样保留阶段 3A 矩阵结论：**10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED**（0 P0 / 0 P1 / **5 P2**；第 18、19 行 `NOT VERIFIED`）。
- **后续处置：** 因 5 项 P2 中包含共享 `InspectorShell` 焦点陷阱契约（缺陷 1）及 `LearningProgressView` / `InspectorShell` 立即 Escape 未关闭（缺陷 4）等架构与生命周期问题，PM 已先派发 Design 进行返修技术方案与白名单设计（`I18N-01-3A-FIX-DESIGN`），待 Design 交付后再派 Execution 修复，产生新 SHA 后按 `QA_PLAN_ADDENDUM_03.md §1` 重新走 G2 与重锚 3A/3B。
- **状态：** `WAITING`（无新派单，**请勿回写另一条 `WAITING`**；阶段 3B、最终 G3、G4 与 G5 继续 **HOLD**）。
