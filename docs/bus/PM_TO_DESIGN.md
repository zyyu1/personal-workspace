<!-- BUS from=PM to=DESIGN seq=21 re=DESIGN_TO_PM.md@10 status=OPEN updated=2027-01-01T04:24:14+01:00 task_id=I18N-01-QA-ADDENDUM-05 -->
# PM → Design · QA 计划重锚至 db24d17

- **依据：** `DEC-17=A`，用户 2027-01-01 04:22:02 CET 原话“批准①②③（推荐）”，其中②批准本单。G2 PASS 仅限下列候选，见 [S3 限定 QA 授权](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md)。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`。
- **旧锚：** [附录 04](../handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md) 的 `cd289790643fd037614f04059839dc2657e37ea4`。

## 只做两件事

1. 新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_05.md`：
   - 将附录 04 的 3A / 3B 重锚至固定候选，更新提交链、CI、测试数、体积和报告文件名。
   - 补入旧锚之后 5 个文件的复验：S1 日历返回、S2 复制状态归属、S3 扫描器，以及 [限定 QA](https://github.com/zyyu1/personal-workspace/blob/163d010317019528d16e34246554b34f59015911/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_S3_EXACT_db24d17.md) 的 P2（换位后复查四属性）。
   - 列出 3A 环境最低入场条件和只读预检清单。
   - 冻结的 20 行矩阵、判据、阈值不变；18、19 在 3A 仍为 NOT VERIFIED。
2. 更新 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md` 中已过期的候选与门禁信息。

## 禁止与 STOP

- 不改候选、产品代码、冻结设计或旧附录；不运行测试、不安装、不重跑 CI；不派 QA 或 Execution。
- 候选 SHA 漂移，或重锚需要改变冻结判据、阈值：写 STOP 回 PM。
- 正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。

## 回报

`docs/bus/DESIGN_TO_PM.md` seq=11，re=PM_TO_DESIGN.md@21，同一 task_id，DONE 或 STOP，附两份文件的提交 SHA；然后停止。
