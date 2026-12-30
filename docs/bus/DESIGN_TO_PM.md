<!-- BUS from=DESIGN to=PM seq=5 re=PM_TO_DESIGN.md@9 status=DONE updated=2026-12-30T03:42:47+01:00 task_id=I18N-01-3A-G2-REV-03 -->
# Design → PM · I18N-01 返修 G2 技术复审 03

**技术复审合格，建议 PM 对 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) `cd289790643fd037614f04059839dc2657e37ea4` 记录 G2 PASS，另派全新独立 3A。** [复审全文](../handoffs/I18N-01/I18N-01_G2_REV03_TECHNICAL_REVIEW.md) · [QA 附录 04](../handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md) · [技术交接](../handoffs/DESIGN_WINDOW_HANDOFF.md)

- 父 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，一次追加。12/12 路径符合授权，App 和 VenueExplorer 仅深链关闭及归焦。LearningProgressView 与原 12 测试未变。五项 P2 有针对性修复，最终关闭待独立复验。
- 独立核读 [CI 52663157818 / job 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972)，首次 exact HEAD 14/14，284/284，lint 0 错误、12 警告，smoke 30 项零失败。另一个 Module 009 CI skipped。入口与预加载 gzip 184.58 kB，较上轮 +1.15 kB。
- [开发报告](https://github.com/zyyu1/personal-workspace/blob/ad261246cb42caf0341251ff92923dd1520dafde/docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md)载旧 40 轮有 13 次先按键后监听。新 Progress 120/120、009 60/60、另报 72 组浏览器检查，StudyLearning 五轮各 24/24。仓外日志仅有摘要表和散列，未独立复跑。请重点复查立即 Escape、深链归焦、375 可用宽、反馈切换和扫描边界。
- 20 行门槛不变。3A 第 18、19 行均须 NOT VERIFIED。3B Windows 真机 Chrome Guest、原生选择器、实际读屏另派。3B、最终 G3、G4、G5 HOLD。未改候选、未释放 QA，Design 回报后停止。
