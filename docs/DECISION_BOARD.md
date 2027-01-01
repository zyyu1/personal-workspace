<!-- BOARD from=PM to=ALL seq=54 re=DECISION_BOARD.md@53 status=OPEN updated=2027-01-01T17:37:50+01:00 task_id=I18N-01-3A-REWORK-02-DESIGN -->
# Decision Board — R54：DEC-20 至 22=A，第二轮返修方案已派发

**治理：** PWS-GOV-02。**用户决定：** 2027-01-01 17:34:20 CET，原话“批准 DEC20–22 全部按推荐”，登记于 [PRODUCT_DECISIONS](product/PRODUCT_DECISIONS.md) @b17014a3f22f5c13da0c0c6fbe49e00af31e5b57。

- **DEC-20=A：** P1-1 与 P2-1 至 P2-6 一次修齐，含源码同类缺键。
- **DEC-21=A：** 接受本轮 184.59 kB gzip（+1.16 kB，约 0.6%），G4 再报实测值。
- **DEC-22=A：** 按原标准连续推进：Design 方案 → 新 Claude 云执行窗口返修 → G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A。每步仍须 PM 派单。范围或标准需改变、任一步 STOP、CI 失败或 G2 建议返工即停下呈报。授权止于新 3A 结果。

**唯一有效任务：** PM_TO_DESIGN seq23 OPEN @37a598b62fdae1ae39895bcdf872fa127153c992，`I18N-01-3A-REWORK-02-DESIGN`，由原 Design 窗口执行，唯一回报 DESIGN_TO_PM seq12 re23。

**返修起点：** PR #22 OPEN / DRAFT，db24d17f510339c566b225f6e2b42a3c00204261，3A 不通过。报告 @d4c5b3037b868e8dd5a1123e638074a44f02a38b。旧 QA 会话的原始日志须保留至最终 G3。

**总线水位：** PM_TO_DESIGN seq23 OPEN re11；PM_TO_EXECUTION seq24 WAITING re13；PM_TO_QA seq11 WAITING re5。无重负载任务。

**HOLD 不变：** 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
