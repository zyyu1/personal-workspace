<!-- BOARD from=PM to=ALL seq=56 re=DECISION_BOARD.md@55 status=OPEN updated=2027-01-01T18:30:30+01:00 task_id=I18N-01-3A-REWORK-02 -->
# Decision Board — R56：DEC-23=A，返修 02 扩为 22 个文件

**治理：** PWS-GOV-02。**用户决定 `DEC-23=A`：** 2027-01-01 18:27:44 CET，原话“两处都修（推荐）”，登记于 [PRODUCT_DECISIONS](product/PRODUCT_DECISIONS.md) @96fea1c4104b4dbf1038e7398dea47fe903784ac。O-1（资料来源与关联标签）、O-2（概览近期节点）并入本轮；O-3、O-4 仍不做。

**唯一有效任务：** PM_TO_EXECUTION seq26 OPEN @fede7f8f44f6ac4b83f9e838426661ad99f848fc，`I18N-01-3A-REWORK-02`，22 个已有文件。按[附录 08](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_08.md) 与[附录 09](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md) 合读执行。由一个全新 Claude 云执行窗口承担，唯一回报 EXECUTION_TO_PM seq14 re26。**seq25 从未执行，已被取代。**

**返修起点：** PR #22 OPEN / DRAFT，db24d17f510339c566b225f6e2b42a3c00204261。技术依据为返修方案 02 @45774672e08a96608951cbf594c0038746c1bc19。冻结 20 行、原 12 个测试、依赖和已存数据不变。

**总线水位：** PM_TO_DESIGN seq24 WAITING re12；PM_TO_EXECUTION seq26 OPEN re13；PM_TO_QA seq11 WAITING re5。唯一重负载任务为本次返修。

**之后（DEC-22=A）：** G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A，授权止于其结果。范围或标准需改变、STOP、CI 失败或 G2 建议返工即停下呈报。

**HOLD 不变：** 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
