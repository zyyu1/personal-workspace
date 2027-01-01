<!-- BOARD from=PM to=ALL seq=64 re=DECISION_BOARD.md@63 status=OPEN updated=2027-01-01T22:43:52+01:00 task_id=I18N-01-3A-REWORK-03 -->
# Decision Board — R64：DEC-26 至 DEC-29 均为 A，返修 03 已派发

**用户决定：** 2027-01-01 22:41:38 CET，原话“批准 DEC26–29 全部按推荐”。[决定文档](product/I18N-01_STAGE3A_9204b67_DECISIONS.md)。

- DEC-26=A：四项 P2 一次修齐。
- DEC-27=A：修投稿修订历史的时间写法；旧版考试时间原文为已接受的已知限制，QA 仍照实判定第 8 行。
- DEC-28=A：REQ-007 只登记，I18N-01 合并后与 REQ-006 一起处理，开工须另批。
- DEC-29=A：返修 → 自然首次 CI → G2 → 全新 Claude 云完整 3A，连续推进，异常即停。

**唯一有效任务：** PM_TO_EXECUTION seq32 OPEN @9721c17f2381ab772b20f58a7eb661b455a16d91，`I18N-01-3A-REWORK-03`，按[附录 12](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_12.md) @a149ae8c00c08cac1f90be29cb6d1a711981af84 执行。由原执行窗口继续，仅 8 个已有文件，唯一回报 EXECUTION_TO_PM seq17 re32。

**起点：** PR #22 OPEN / DRAFT，9204b671be80e4fd56c8e2bc817ce3f198add2b4，tree 918e713b3f9d501d61e26ff79a34e27a767f2031。该 SHA 的 G2 与 3A 结论不适用于返修后的新 SHA。

**总线水位：** PM_TO_DESIGN seq26 WAITING re13；PM_TO_EXECUTION seq32 OPEN re16；PM_TO_QA seq13 WAITING re6。

**停止条件：** 范围或标准要变、任一步 STOP、CI 失败、G2 返工。连续授权止于下一次 3A 出结果。

**HOLD：** 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
