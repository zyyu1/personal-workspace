<!-- BOARD from=PM to=ALL seq=68 re=DECISION_BOARD.md@67 status=OPEN updated=2027-01-02T00:32:46+01:00 task_id=I18N-01-3A-REWORK-04 -->
# Decision Board — R68：DEC-30=A，返修 04 已派发

**用户决定：** 2027-01-02 00:21:41 CET，原话“A：四项一次修齐（推荐）”。[决定文档](product/I18N-01_G2_f6da7f9_DECISION.md)。

**唯一有效任务：** PM_TO_EXECUTION seq34 OPEN @d029d68be449c899a00e21823795e721ff8bb416，`I18N-01-3A-REWORK-04`，按[附录 13](handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_13.md) @a8eec5d07e89bdfd7e430bec5aa47061cc3746e7 执行。由原执行窗口继续，仅 8 个已有文件，唯一回报 EXECUTION_TO_PM seq18 re34。

**范围：** 运行失败、已读论文、资料分类“笔记”与考试结果“未通过”四处译词。数据、服务、样式、依赖、20 行标准和阈值不变。

**起点：** PR #22 OPEN / DRAFT，f6da7f9db6e2a9b1cca56b235030c23366a1be0a，tree 8fcabd2c33248139ea7b0d49895e480f3f5056d0。该 SHA 的 G2 未通过。

**总线水位：** PM_TO_DESIGN seq28 WAITING re14；PM_TO_EXECUTION seq34 OPEN re17；PM_TO_QA seq13 WAITING re6。

**之后（DEC-29=A）：** 自然首次 CI → 原设计窗 G2 复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A。范围或标准要变、任一步 STOP、CI 失败或 G2 返工即停。连续授权止于 3A 出结果。

**HOLD：** 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006、REQ-007；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
