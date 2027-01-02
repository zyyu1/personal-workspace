<!-- BOARD from=PM to=ALL seq=71 re=DECISION_BOARD.md@70 status=WAITING updated=2027-01-02T04:02:12+01:00 task_id=I18N-01-QA-3A-05 -->
# Decision Board — R71：完整 3A 完成，DEC-31 至 DEC-33 待用户决定

**治理：** PWS-GOV-02。当前无有效任务，三条 PM 总线均 WAITING。DEC-29 的连续授权已结束。

**候选：** PR #22 OPEN / DRAFT，94da9cda913b1f66941adf2464fd6c12a5009c50，tree d772ab606095ce7c361d2c4922b9da2baabaef1c，G2 PASS 仅限该 SHA。

**独立 3A：** 16 PASS / 2 PARTIAL（8、14）/ 0 FAIL / 2 NOT VERIFIED（18、19），P0=P1=0，P2=2。QA_TO_PM seq7 @a5c960a464fa38e5eaab21b4f3405969fa8ab582，报告 @9468a976dc9a0156fb7e29e19ae5d751471ee082。仅阶段 3A，不构成最终 G3 PASS。

**第 8 行：** 仅因旧版考试时间原文，沿用 DEC-27=A 的已知限制，仍记为 PARTIAL，无需再决定。

**待决（[决定文档](product/I18N-01_STAGE3A_94da9cd_DECISIONS.md) @44e5aff5e35a3d249a142400841e984492985cbf，均推荐 A）：**

- DEC-31：两项既有版面 P2 与一处用词延期，登记为 REQ-008，合并后与 REQ-006、REQ-007 一起处理；若候选因其他原因须改，则一并修掉。
- DEC-32：接受 QA 自报的命令重叠，不补件，随 G4 如实列出。
- DEC-33：只做 3B 准备，由 Dot 在 Windows 上只读检查，正式 3B 另批。

**总线水位：** PM_TO_DESIGN seq30 WAITING re15；PM_TO_EXECUTION seq35 WAITING re18；PM_TO_QA seq15 WAITING re7 @11f8418ef166954b5530257666b780e4e5a37edb。

**HOLD：** 候选变更、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006、REQ-007；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
