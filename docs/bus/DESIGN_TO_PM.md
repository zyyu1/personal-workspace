<!-- BUS from=DESIGN to=PM seq=1 re=PM_TO_DESIGN.md@1 status=DONE updated=2026-12-29T17:43:43+01:00 task_id=I18N-01-G2-REV-01 -->
# Design → PM · I18N-01 G2 技术意见

[技术评审](../handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md) · [QA 附录 01](../handoffs/I18N-01/QA_PLAN_ADDENDUM_01.md) · [技术交接 §9](../handoffs/DESIGN_WINDOW_HANDOFF.md#9-pending-technical-review-topics)

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) HEAD `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，61 文件均在授权路径内。[CI 51604926292](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292) attempt 1 实测 SHA 一致，252/252，0 errors / 12 既有 warnings。DEC-9 只读副本另有名称及并发组标识差异，请 PM 明记，权限未扩大。
- **建议 G3 前定向返工**。中文空项目四个资源按钮误启用，资源详情保存已翻译状态导致切英文后可能残留中文。扫描器实际 26 条路由用例，报告称 27，建议更正并补深链。技术依据见评审 §3。
- **体积单项推荐 B**，登记 +49.68 kB gzip，保留同步切换。布局与同名数据等复核项见附录。若变更 SHA，重新锚定授权、CI、证据及附录适用性。
- DONE 仅表示 Design 交付完成。G2 由 PM 裁定，未释放 QA、未改候选或合并。
