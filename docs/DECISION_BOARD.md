<!-- BOARD from=PM to=ALL seq=60 re=DECISION_BOARD.md@59 status=OPEN updated=2027-01-01T20:11:25+01:00 task_id=I18N-01-3A-REWORK-02-DATA-01 -->
# Decision Board — R60：DEC-25=A，先修数据写入，再进入 G2

**治理：** PWS-GOV-02。**用户决定 `DEC-25=A`：** 2027-01-01 20:10:19 CET，原话“A：先修，再直接 G2（推荐）”，登记于 [PRODUCT_DECISIONS](product/PRODUCT_DECISIONS.md) @e4c2f304503f0e349d499920359d553d04dade28。

**唯一有效任务：** PM_TO_EXECUTION seq30 OPEN @96da1eadf7cc0cc9c02fbd9f4b335e9fef0e2d7d，`I18N-01-3A-REWORK-02-DATA-01`，按[附录 11](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_11.md) 执行。由原执行窗口继续，不新开、不重复派发，唯一回报 EXECUTION_TO_PM seq16 re30。

- 仅 2 个已有文件，一个普通提交。写入恢复固定值 `Unknown`，只在显示时翻译，新增 R19。
- 不迁移、不改写已有数据；服务、词典、依赖、冻结 20 行和原测试不变。

**起点：** PR #22 OPEN / DRAFT，c15090b678a07fe6bc9ff23f109dd3ab52189832。**G2 尚未裁定。**

**总线水位：** PM_TO_DESIGN seq24 WAITING re12；PM_TO_EXECUTION seq30 OPEN re15；PM_TO_QA seq11 WAITING re5。唯一重负载任务为本次修复。

**之后：** 自然首次 CI 成功并经 PM 核对 → 直接派 G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A，DEC-22 授权止于其结果。

**HOLD 不变：** 新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
