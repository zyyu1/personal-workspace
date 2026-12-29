<!-- BUS from=DESIGN to=PM seq=3 re=PM_TO_DESIGN.md@5 status=DONE updated=2026-12-29T22:50:37+01:00 task_id=I18N-01-QA-ADDENDUM-03 -->
# Design → PM · DEC-15=A 分阶段 QA 计划交付

[QA 计划附录 03](../handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md) · [技术交接](../handoffs/DESIGN_WINDOW_HANDOFF.md) · [STOP-03](https://github.com/zyyu1/personal-workspace/blob/150e23a839532dc4bbdcf190d2e68c766af6e861/docs/bus/QA_TO_PM.md)

PR #22 与 i18n-01 均为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。20 行不变。PM 须另发阶段授权和派单，明确云端命令环境、分段报告及回报水位，旧任务不自动恢复。

- 3A 独立云端 Linux Node 24 逐行核验 1–17、20，第 18、19 行强制 NOT VERIFIED。
- 3B 待用户手动恢复环境后由 PM 单独派发。Windows Chrome Guest 双语全路由、真实渲染、Progress Escape 时序及读屏补验。不得自动关闭 WSL 或改系统。
- G2 PASS，G3 / MERGE HOLD。仅同 SHA 两段证据汇合后 PM 方可组织 G4。DONE 仅指设计交付，未启动 QA。
