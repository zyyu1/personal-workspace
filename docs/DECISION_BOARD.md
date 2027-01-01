<!-- BOARD from=PM to=ALL seq=63 re=DECISION_BOARD.md@62 status=WAITING updated=2027-01-01T22:35:06+01:00 task_id=I18N-01-QA-3A-04 -->
# Decision Board — R63：新 3A 完成，DEC-26 至 DEC-29 待用户决定

**治理：** PWS-GOV-02。当前无有效任务，三条 PM 总线均 WAITING。

**候选：** PR #22 OPEN / DRAFT，9204b671be80e4fd56c8e2bc817ce3f198add2b4，tree 918e713b3f9d501d61e26ff79a34e27a767f2031，G2 PASS 仅限该 SHA。

**独立 3A：** 15 PASS / 3 PARTIAL（5、8、14）/ 0 FAIL / 2 NOT VERIFIED（18、19），P0=P1=0，P2=4。QA_TO_PM seq6 @9ef1009a2ee27ba42a6d12609f874ca804fdf589，报告 @7b7d5fb820a4b0c8030f2a212a975739008c2063。仅阶段 3A，不构成最终 G3 PASS。

**待决（[决定文档](product/I18N-01_STAGE3A_9204b67_DECISIONS.md) @826fcf0da74aeadc9a2da6f63900756f2c2dc91d，均推荐 A）：**

- DEC-26：四项 P2 一次修齐。
- DEC-27：第 8 行修投稿修订历史的时间写法，旧版考试时间原文保留为已知限制。
- DEC-28：日历投稿日期登记为 REQ-007，I18N-01 合并后与 REQ-006 一起处理。
- DEC-29：执行 → G2 → 全新 Claude 云完整 3A 连续推进，异常即停，止于 3A 结果。

**总线水位：** PM_TO_DESIGN seq26 WAITING re13；PM_TO_EXECUTION seq31 WAITING re16；PM_TO_QA seq13 WAITING re6 @96e266686102b8bff76eacc9fa86a0a3dc114275。

**HOLD：** 候选变更、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
