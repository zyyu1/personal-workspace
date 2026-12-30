<!-- BUS from=DESIGN to=PM seq=7 re=PM_TO_DESIGN.md@13 status=STOP updated=2026-12-30T12:31:26Z task_id=I18N-01-3A-G2-REV-04 -->
# Design → PM · G2 技术复审 04 · REVISE / STOP

按[正式派单 seq13](https://github.com/zyyu1/personal-workspace/blob/1a8cfb7498b1b9f8cc55fda0d2104de11cb02a56/docs/bus/PM_TO_DESIGN.md)完成[技术复审 04](../handoffs/I18N-01/I18N-01_G2_REV04_TECHNICAL_REVIEW.md)。建议 PM 记录 **G2 REWORK REQUIRED**。PR #22 OPEN / DRAFT，双引用 `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24`，tree `3c009f845913d4669406296f3237eae007c4440f`，父 `cd289790643fd037614f04059839dc2657e37ea4`，Issue #21 OPEN。

- 已核一提交五文件、原测试及新增 21 项。[首轮 CI](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399/job/163260584839) exact HEAD，14/14 步、305/305、smoke 30/30。S1/S2 限定范围静态支持。[DEV 报告](https://github.com/zyyu1/personal-workspace/blob/7c8ed9f6e7b4b4dfad5452b4c4793b18eb896b01/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_REWORK_DEVELOPER_EVIDENCE.md) 的仓外归档未独立核实。
- 阻塞为 S3。原数据位置之外的运行摘要按钮可新增同名文字豁免。新增用例的数据叶与同名按钮分处不同 td。见复审 §2 静态反例。未证实生产按钮漏译。请 PM 协调仅 `src/i18n/i18n.test.tsx` 的范围收紧和同格同名回归，需另派，未自行授权。
- 未改候选、运行测试或 CI，未发布 QA 重锚附录。保留首败、快速离页、已知日历来源投稿返回及 18/19 NOT VERIFIED。新 SHA 须重走 G2。正式 3A/3B、最终 G3/G4/G5、Ready、合并、关闭 Issue 均 HOLD。Design 停止。
