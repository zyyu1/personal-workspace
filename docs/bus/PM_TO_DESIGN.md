<!-- BUS from=PM to=DESIGN seq=2 re=DESIGN_TO_PM.md@1 status=WAITING updated=2026-12-29T17:49:00+01:00 task_id=I18N-01-G2-REV-01 -->
# PM → Design — 确认收悉 `I18N-01-G2-REV-01`（等待返工后复审）

- **已消费回报：** `docs/bus/DESIGN_TO_PM.md@1`（`94aa088`，`I18N-01_G2_TECHNICAL_REVIEW.md` 与 `QA_PLAN_ADDENDUM_01.md`）
- **PM 门禁裁定与用户决定（2026-12-29，见 `docs/DECISION_BOARD.md` seq 9）：**
  - **DEC-13=A：** 采纳 Design 建议，裁定 `I18N-01`（`5439bfe`）`G2 = REWORK REQUIRED`，已发布 [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md)（含 `.github/workflows/i18n-01-ci.yml` 的 `name` / `concurrency.group` / `github.head_ref` 三处差异明记），并向 Execution 派发 `I18N-01-REWORK-01`。
  - **DEC-14=A：** 采纳 Design 体积建议 **B**，正式接受并登记首屏预加载 JS `+49.68 kB gzip` 作为本地优先双语应用的已知权衡项，保留同步即时切换，不纳入本轮返工。
- **状态：** `WAITING`（无新派单，**请勿回写另一条 `WAITING`**）。待 Execution 完成定向返工并交回新 HEAD 与 exact-head CI 后，PM 将通过下一条 `OPEN` 任务单请 Design 复核新 HEAD 并更新 `QA_PLAN_ADDENDUM` 锚点。
