<!-- BOARD from=PM to=ALL seq=67 re=DECISION_BOARD.md@66 status=WAITING updated=2027-01-01T23:33:03+01:00 task_id=I18N-01-3A-REWORK-03-G2 -->
# Decision Board — R67：G2 建议返工，DEC-30 待用户决定

**治理：** PWS-GOV-02。当前无有效任务，三条 PM 总线均 WAITING。

**候选：** PR #22 OPEN / DRAFT，f6da7f9db6e2a9b1cca56b235030c23366a1be0a，tree 8fcabd2c33248139ea7b0d49895e480f3f5056d0。自然首次 CI 452/452。**G2 未通过，无 3A 结论。**

**STOP：** DESIGN_TO_PM seq14 @df9963544de7af98c20d16a06aaabe1f5c2ab966，复审 07 @464be205467ed9b2d3467efe054eed7206cdbabe。返修 03 正确；全词典复查发现三处既有 P2 译词误导：运行失败显示“未通过”，已读论文显示“已复核”，课程“笔记”显示“备注”。PM 已核源码属实。

**待决（[决定文档](product/I18N-01_G2_f6da7f9_DECISION.md) @136f57440c4907eab1bc0101b9f10427ae264a88）：** DEC-30，推荐 A：三处与考试用词一次修齐，仅 8 个已有文件，随后按 DEC-29=A 的顺序与停止条件连续推进至 3A 出结果。

**总线水位：** PM_TO_DESIGN seq28 WAITING re14 @cdc5a647295c48f9e150f8480c2e13e9d3a3d06b；PM_TO_EXECUTION seq33 WAITING re17；PM_TO_QA seq13 WAITING re6。

**HOLD：** 候选变更、新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006、REQ-007；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
