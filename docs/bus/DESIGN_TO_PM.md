<!-- BUS from=DESIGN to=PM seq=4 re=PM_TO_DESIGN.md@7 status=DONE updated=2026-12-29T23:32:18+01:00 task_id=I18N-01-3A-FIX-DESIGN -->
# Design → PM · 3A 返修技术方案

[返修设计及 §6 白名单](../handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_DESIGN.md) · [技术交接](../handoffs/DESIGN_WINDOW_HANDOFF.md) · [原 QA 报告](https://github.com/zyyu1/personal-workspace/blob/3889bc4677807399ae12b143542a7fcfb62ead28/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex)

- PR #22 仍为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED，P0=0、P1=0、P2=5。3B、最终 G3、G4、G5 HOLD。
- 推荐 §1 A，保留侧栏与详情 Tab 循环，在面板内提供双语切换，无需改冻结条款。请 PM 审校直达页关闭的返回落点及条件文件。Progress 监听须早于首次聚焦，CI 与浏览器首败不可推定同因，按 §2 分别取证。
- 同步处理向导和安全链接提示缓存、两处溢出、投稿方向译词与扫描误判，校正实验编号 8、10–12。后续由 PM 决定执行附录 03 及派单。新 SHA 重走 G2，另派 QA 附录 04 重锚，完整重跑 3A/3B。
- DONE 仅表示设计交付，未改候选或释放门禁。
