# I18N-01 · DEC-23=A · 两处同类英文一并修掉

PM · 2027-01-01 · **已决定：DEC-23=A。** 用户 2027-01-01 18:27:44 CET 原话“两处都修（推荐）”。执行以[附录 09](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md) 与 `PM_TO_EXECUTION` seq26 为准，seq25 未执行即被取代。以下保留呈报时的选项。

Design 在[返修方案 02 §7](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) 中另外发现两处中文界面仍显示英文的地方。它们不在 3A 报告内，因此不属于 DEC-20 已批准的范围。PM 已在候选源码中确认两处都会显示给用户。

| 编号 | 用户会看到什么 | 修改代价 |
| --- | --- | --- |
| O-1 | 资料详情的位置来源显示 `Browser file permission`、`External URL` 等，关联名显示 `Submission target` | 不增加文件，新增 5 个词典键，只改显示 |
| O-2 | 研究概览的“近期节点”显示 `Atlas Research Conference · Abstract registration (Demo)`；同一事件在日历中将改为中文 | 增加第 22 个文件 `src/features/research/components/UpcomingMilestones.tsx`，复用本轮的标题函数 |

## 选项

- **A（推荐）：两处都并入本轮。** 白名单由 21 个变为 22 个文件。不改冻结标准、依赖和已存数据，并补同样的回归测试。现在加最省事：以后再改会产生新 SHA，须重走 G2 和完整 3A。
- **B：都不加，按原范围执行。** 两处登记为已知限制。返修可以正常完成，但新的 3A 可能把它们计入第 5 行，届时要再返修一轮，或由用户豁免。

## 能否不等决定先做

**能。** `PM_TO_EXECUTION` seq25 已按原 21 个文件发布，不依赖本决定。建议先请用户选定，再开执行窗口：

- 窗口未开时选 A：PM 以新派单替换 seq25，再开窗口。
- 窗口已按 seq25 开工：不中途改范围，两处留待后续另行决定。

## 一并登记，不需决定

- **O-3：** 旧版课程升级数据的考试时间原文，以及机会修订历史的原始时间，保持原样。前者的英文显示被原有测试锁定。新 3A 可能在第 8 行提到它们。
- **O-4：** 已存任务和计时标题中的英文，如 `Prepare submission: …`，属已存数据，沿用既有已知限制。
