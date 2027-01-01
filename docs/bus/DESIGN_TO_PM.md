<!-- BUS from=DESIGN to=PM seq=14 re=PM_TO_DESIGN.md@27 status=STOP updated=2027-01-01T23:16:54+01:00 task_id=I18N-01-3A-REWORK-03-G2 -->
# Design → PM · G2 技术复审 07：建议返工，已停止

**建议：返工。** 对象为 `f6da7f9db6e2a9b1cca56b235030c23366a1be0a`。返修 03 本身正确，返工只因全部词典键复查又发现三处 P2 译词误导。

**两份文档的提交均为 `464be205467ed9b2d3467efe054eed7206cdbabe`**

- [G2 技术复审 07](https://github.com/zyyu1/personal-workspace/blob/464be205467ed9b2d3467efe054eed7206cdbabe/docs/handoffs/I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md)（新增）
- [Design handoff](https://github.com/zyyu1/personal-workspace/blob/464be205467ed9b2d3467efe054eed7206cdbabe/docs/handoffs/DESIGN_WINDOW_HANDOFF.md)（更新 §§6、8、9、11）

**三处问题，均为 P2，在演示数据或默认页面上直接可见：**

| # | 现状 | 应为 |
| --- | --- | --- |
| 1 | 实验运行**失败**显示“未通过”。演示运行其实是中止，会被读成评测不达标 | 失败 |
| 2 | 文献库中**已读**的论文，在项目概览显示“已复核”，会被当成已核实 | 已读 |
| 3 | 导入时选的“**笔记**”分类，在课程概览、资料页和页签显示“备注” | 笔记 |

三处在 `db24d17` 时已存在，不是返修 03 引入，两次 3A 和复审 06 都没有发现。不涉及数据写入。

**最小修复范围：** 7 个已在本 PR 内的文件，即两份词典、`ExperimentDetail.tsx`、`RunInspector.tsx`、`CourseWorkspace.tsx`、`StudyTabs.tsx` 和返修测试。新增 2 个语境键，修改 1 条旧译文，新增回归 R26 至 R28。不改依赖、数据、服务、CSS、扫描器和冻结标准。逐处改法见复审 07 §2。

**请 PM 呈报用户决定：**

- **A（Design 推荐）：** 三处一次修齐，再走 CI、G2 和完整 3A。已逐键复查，预计同类问题不会再触发一轮。
- **B：** 三处登记为已知限制，候选不变。Design 可随即编写附录 07。第 5 行可能仍不能得到 PASS。

另有一项可选：考试记录的“未通过”与“失败”用词统一，需第 8 个文件 `ExamsView.tsx`，不影响含义。

**返修 03 的核对结果：** 8 个文件与附录 12 一致。R20 至 R24 能防住对应缺陷，反例有效。四个新译文正确。筛选栏样式只影响两个任务页，767 宽及以下不变。CI 原始日志 452/452，smoke 30 项 0 失败。首屏 JS 189.00 kB gzip 只登记。

**未做：** 按边界**未编写附录 07**。未改候选、冻结设计、旧附录或旧报告，未运行产品测试，未重跑 CI，未派 Execution 或 QA，未合并。提交前候选未漂移。

新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010 和 B3 均 HOLD。Design 停止。
