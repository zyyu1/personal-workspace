<!-- BOARD from=PM to=ALL seq=58 re=DECISION_BOARD.md@57 status=OPEN updated=2027-01-01T19:13:33+01:00 task_id=I18N-01-3A-REWORK-02 -->
# Decision Board — R58：DEC-24=A，返修 02 由原执行窗口继续

**治理：** PWS-GOV-02。**用户决定 `DEC-24=A`：** 2027-01-01 19:12:16 CET，原话“A：11 项全修，同类漏译直接修（推荐）”，登记于 [PRODUCT_DECISIONS](product/PRODUCT_DECISIONS.md) @0b45d74090ac78b2d58d230f8034c2aad65265d3。

**唯一有效任务：** PM_TO_EXECUTION seq28 OPEN @d9ed987242bb5a05a3eeaeabde614bd54822cae6，`I18N-01-3A-REWORK-02`。附录 08、09、[附录 10](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_10.md) 合读。由提交 seq14 的原执行窗口继续，不新开、不重复派发，唯一回报 EXECUTION_TO_PM seq15 re28。

- 11 项并入：六句 ZIP 拒绝原因，5 个应用标签。
- 同类漏译在 22 个已有文件内、仅限词典或显示的，直接修复并写入报告，由 G2 复核。
- 服务、已存数据、依赖、冻结 20 行、原 12 个测试不变。需要越过这些边界、候选漂移或出现原因不明的失败时 STOP。

**返修起点：** PR #22 OPEN / DRAFT，db24d17f510339c566b225f6e2b42a3c00204261，尚未改动。

**总线水位：** PM_TO_DESIGN seq24 WAITING re12；PM_TO_EXECUTION seq28 OPEN re14；PM_TO_QA seq11 WAITING re5。唯一重负载任务为本次返修。

**之后（DEC-22=A）：** G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A，授权止于其结果。

**HOLD 不变：** 新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
