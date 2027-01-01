<!-- BUS from=PM to=EXECUTION seq=32 re=EXECUTION_TO_PM.md@16 status=OPEN updated=2027-01-01T22:43:52+01:00 task_id=I18N-01-3A-REWORK-03 -->
# PM → Execution · 返修 03：四项 P2 与修订历史时间

**由提交 seq16 的原执行窗口继续，不新开窗口。**

- **授权：** [附录 12](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_12.md)，以其为准。依据 `DEC-26=A`、`DEC-27=A`、`DEC-29=A`，用户 2027-01-01 22:41:38 CET 原话：“批准 DEC26–29 全部按推荐”。
- **起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。
- **仅 8 个已有文件：** `en.ts`、`zh-CN.ts`、`ProjectSubmissions.tsx`、`SubmissionInspector.tsx`、`ResourceInspector.tsx`、`styles.css`、`index.html`、`stage3a-remediation.test.tsx`。完整路径见附录 12 §2。
- **改动：** 三处译词改用语境键；两个任务筛选栏自动换行；占位文字改为“参数值”；标签页标题改为 `Personal Workspace`；修订历史的时间不再显示 `T`。
- **回归：** R20 至 R24 先红后绿，R25 用真实浏览器测量 48 个状态。
- **不变：** 冻结 20 行与阈值、原 12 个测试、已有断言、扫描器、服务、数据、依赖。其他发现只报告，不修。
- **方法：** 一个普通提交，本地全量检查通过后推送一次；只用自然首次 CI，失败即停，不重跑。
- **STOP：** 附录 12 §7。
- **交付：** 附录 12 §8；`docs/bus/EXECUTION_TO_PM.md` seq=17，re=PM_TO_EXECUTION.md@32，DONE 或 STOP，然后停止。

不启动 G2 或 QA。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
