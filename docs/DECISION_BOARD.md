<!-- BOARD from=PM to=ALL seq=49 re=DECISION_BOARD.md@48 status=OPEN updated=2027-01-01T04:24:14+01:00 task_id=I18N-01-QA-ADDENDUM-05 -->
# Decision Board — R49：DEC-17，PM 接任与 QA 计划重锚

**治理：** PWS-GOV-02。**用户决定 `DEC-17=A`：** 2027-01-01 04:22:02 CET 在 Dot 选择，原话“批准①②③（推荐）”，登记于 [PRODUCT_DECISIONS](product/PRODUCT_DECISIONS.md) @b1938133482848e108a25000b8f70b94723ab5d3。

1. Claude PW PM 窗口接任唯一 PM，仅写本项目 PM 所属文档与总线；Dot 不再写 PM 文件。
2. Design：PM_TO_DESIGN seq21 OPEN @7bc50f247496633eda3b56a8609a0254b1b93047，`I18N-01-QA-ADDENDUM-05`，只做附录 05 重锚与 Design handoff 更新，不改冻结判据、阈值、候选或产品代码。
3. 环境预检：Dot 派独立 Astra High 子代理，仅准备可写目录并预检 Chromium / Node，不运行正式 3A / 3B；结果经 Dot 回传 PM，不作为 QA 证据。

**固定候选：** PR #22 OPEN / DRAFT，db24d17f510339c566b225f6e2b42a3c00204261，tree e9cbbf292f9496126cf3477781f57c3849f640a4。G2 PASS 仅限该 SHA。限定 QA 静态 PASS、实际运行 STOP / NOT RUN（QA seq4 @ae4dcd5a7df7cd27bc654507e3c5714e8d3a2a46），历史首败与 NOT VERIFIED 保留。

**总线水位：** PM_TO_DESIGN seq21 OPEN re10；PM_TO_EXECUTION seq24 WAITING re13；PM_TO_QA seq9 WAITING re4。Execution、QA 无有效任务，当前无重负载任务。

**HOLD 不变：** 正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；18 / 19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B（PR #13、Issue #12）PAUSED BY USER；Module 010、B3 未授权。

**下一步：** Design 以 DESIGN_TO_PM seq11 re21 回报，Dot 回传预检事实；PM 核对后呈用户决定是否派正式 3A。Board 不构成启动授权。
