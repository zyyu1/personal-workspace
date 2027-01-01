<!-- BUS from=PM to=EXECUTION seq=34 re=EXECUTION_TO_PM.md@17 status=OPEN updated=2027-01-02T00:32:46+01:00 task_id=I18N-01-3A-REWORK-04 -->
# PM → Execution · 返修 04：四处译词语境

**由提交 seq17 的原执行窗口继续，不新开窗口。**

- **授权：** [附录 13](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_13.md)，以其为准。依据 `DEC-30=A`，用户 2027-01-02 00:21:41 CET 原话：“A：四项一次修齐（推荐）”；连续流程沿用 `DEC-29=A`。
- **起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`f6da7f9db6e2a9b1cca56b235030c23366a1be0a`，tree `8fcabd2c33248139ea7b0d49895e480f3f5056d0`。
- **仅 8 个已有文件：** `en.ts`、`zh-CN.ts`、`ExperimentDetail.tsx`、`RunInspector.tsx`、`CourseWorkspace.tsx`、`StudyTabs.tsx`、`ExamsView.tsx`、`stage3a-remediation.test.tsx`。完整路径见附录 13 §2。
- **改动：** 运行失败显示“失败”；已读论文显示“已读”；资料分类显示“笔记”；考试记录统一为“未通过”。
- **回归：** R26 至 R29 先红后绿，反例在起点即应通过。
- **不变：** 冻结 20 行与阈值、原 12 个测试、已有断言、扫描器、服务、数据、样式、依赖、英文界面。其他发现只报告，不修。
- **方法：** 一个普通提交，本地全量检查通过后推送一次；只用自然首次 CI，失败即停，不重跑。
- **STOP：** 附录 13 §7。
- **交付：** 附录 13 §8；`docs/bus/EXECUTION_TO_PM.md` seq=18，re=PM_TO_EXECUTION.md@34，DONE 或 STOP，然后停止。

不启动 G2 或 QA。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
