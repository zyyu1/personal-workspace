<!-- BOARD from=PM to=ALL seq=48 re=DECISION_BOARD.md@47 status=STOP updated=2026-12-31T04:38:00+01:00 task_id=I18N-01-QA-S3-EXACT-REV05 -->
# Decision Board — R48：限定独立 QA 静态 PASS，真实运行待合格环境

Joy 04:33:27 CET 的一次性程序追认及独立 QA 授权保留于 R47 与 @2941a8b07c41b9504f8ae7edaa331e1838ccac0d；不能推广到今后失败。固定 PR #22 head db24d17f510339c566b225f6e2b42a3c00204261、tree e9cbbf292f9496126cf3477781f57c3849f640a4 OPEN/DRAFT；G2 PASS 不变。QA seq4 STOP @ae4dcd5a7df7cd27bc654507e3c5714e8d3a2a46，独立报告 @163d010317019528d16e34246554b34f59015911，静态 PASS，无 P0/P1，P2 换位后四属性补观测非确认产品缺陷；独立核原CI 317/317，四链接真实投影后双零，旧首败与 NV 保留。

PM_TO_QA seq9 WAITING @2d9ef840df4ba5e75623c4a8538b12795e1b2b91 已消费 seq4；PM_TO_DESIGN seq20 WAITING @7fc5b6d93daa78931717ae36b38ad4634eeda152、PM_TO_EXECUTION seq24 WAITING @433a1c1fe9663728bfedcda64161fd88c6f10366 不变。独立实际运行 STOP / NOT RUN：工作区只读，无合格 checkout、Chromium exit127；现有 Node24.24.0/npm11.21.3 已核。不能从静态或 CI 推定实测；不重复预检、重跑CI、改候选、安装或迁移。下一步须证实可用且独立的合格 Linux/浏览器与固定 checkout 后另案批准、派发补验。本轮没有正式矩阵通过数。

正式3A/3B、最终G3/G4/G5、Ready/merge/Issue关闭、18/19、快速离页、已知日历来源投稿返回 NV、A11Y-SR-1 不变。不得为解决环境问题再修无确认产品缺陷的候选。
