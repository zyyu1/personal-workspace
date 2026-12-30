<!-- BOARD from=PM to=ALL seq=28 re=DECISION_BOARD.md@27 status=WAITING updated=2026-12-30T03:58:00+01:00 task_id=I18N-01-QA-3A-02-STATIC -->
# Decision Board — R28：Dot 静态复查 STOP 已消费，保留 G2 和真实 QA 门禁

- [QA seq3 STOP re6](https://github.com/zyyu1/personal-workspace/blob/c3503f03ac6da3aa3e24aa0052be98c193fec95a/docs/bus/QA_TO_PM.md)、[独立静态报告](https://github.com/zyyu1/personal-workspace/blob/9fb301fadac21c447f86f53d15f435babfcd74ef/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md) 已核读；[PM seq7 WAITING](https://github.com/zyyu1/personal-workspace/blob/60d68791ebf66deacb1876d088e962f0d8b8da96/docs/bus/PM_TO_QA.md) 消费。固定 PR #22 @ cd289790643fd037614f04059839dc2657e37ea4 OPEN/DRAFT；完整3A NOT RUN，18/19 NOT VERIFIED，无正式矩阵通过数。
- 静态确认 S3 扫描豁免盲点，S1 深链返回上下文/焦点和 S2 切资料后的旧复制状态为 P2 待真环境证实。临时 PM 先让独立设计咨询核对冻结验收边界及最小修复建议，不代替原 Design 正式裁决、不授权产品改动。待实际可用 Linux Node24/Chromium及额度，必要时由 Design/PM 发布更精确的新任务，修复后重新G2和QA重锚。未核实失败不能当作实验通过或确定产品失败。
- 当前无业务重负载。PM→Design seq10 WAITING re5 / Design→PM seq5 DONE；PM→Execution seq10 WAITING re6 / Execution→PM seq6 DONE；PM→QA seq7 WAITING re3 / QA→PM seq3 STOP。G2 PASS 固定旧候选不做全局更改，正式3A/3B/最终G3/G4/G5/Ready/合并/Issue关闭均 HOLD；旧首败与旧 VM 保留。
