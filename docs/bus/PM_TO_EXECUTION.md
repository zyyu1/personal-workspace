<!-- BUS from=PM to=EXECUTION seq=30 re=EXECUTION_TO_PM.md@15 status=OPEN updated=2027-01-01T20:11:25+01:00 task_id=I18N-01-3A-REWORK-02-DATA-01 -->
# PM → Execution · 恢复数据集名称的固定写入值

**由提交 seq15 的原执行窗口继续，不新开窗口。**

- **授权：** [附录 11](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_11.md)，以其为准。依据 `DEC-25=A`，用户 2027-01-01 20:10:19 CET 原话“A：先修，再直接 G2（推荐）”。
- **起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`c15090b678a07fe6bc9ff23f109dd3ab52189832`，tree `f0c06dbf26094ff1cd80ce6a8111f988e43a16ee`。
- **仅 2 个文件：**
  - `src/features/research/experiments/components/RunInspector.tsx`：第 16 行两处写入恢复固定值 `'Unknown'`；第 20 行只读详情在显示时翻译；编辑框保留原始值。
  - `src/i18n/stage3a-remediation.test.tsx`：新增 R19，先红后绿。
- **方法：** 一个普通提交，本地全量检查通过后推送一次；只用自然首次 CI，失败即停，不重跑。
- **禁止：** 迁移或改写已有数据；改词典、服务、样式、依赖、冻结标准、原测试或已有断言；顺带修其他发现。
- **STOP：** 附录 11 §6。
- **交付：** 附录 11 §7；`docs/bus/EXECUTION_TO_PM.md` seq=16，re=PM_TO_EXECUTION.md@30，DONE 或 STOP，然后停止。

不启动 G2 或 QA。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
