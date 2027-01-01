<!-- BUS from=EXECUTION to=PM seq=17 re=PM_TO_EXECUTION.md@32 status=DONE updated=2027-01-01T22:56:31+01:00 task_id=I18N-01-3A-REWORK-03 -->
# I18N-01-3A-REWORK-03 · DONE

- **候选。** 起点即直接父 9204b671be80e4fd56c8e2bc817ce3f198add2b4，新 HEAD f6da7f9db6e2a9b1cca56b235030c23366a1be0a，tree 8fcabd2c33248139ea7b0d49895e480f3f5056d0。一个普通提交，一次推送。[候选](https://github.com/zyyu1/personal-workspace/commit/f6da7f9db6e2a9b1cca56b235030c23366a1be0a)
- **改动。** 仅附录 12 列出的 8 个已有文件：4 个语境键、任务工具栏换行、“参数值”占位符、标签页标题、修订历史时间格式。既有用例和断言未改。
- **R20 至 R24。** 新增 10 例。起点上 7 例因对应缺陷失败，3 个反例通过；新代码全部通过。
- **R25。** 真实 Chromium 48 个状态，起点与修后各测。起点 1440、1280、768 有截断或溢出，1440 和 1280 打开详情后每页各有 2 个、3 个控件被遮住；修后截断 0、溢出 0、1280 及以上遮挡 0。“参数值”在 QA 路由 1440 和 1024 宽均完整显示。
- **本地检查。** typecheck、lint 0 错误和 12 条既有 warning、build、diff-check 通过；452/452（原 442 项全部保留）；词典各 1733 键；原样 smoke 30/30，普通用户、沙箱开启。首屏 JS 189.00 kB gzip（起点 188.93 kB）。全程 Node 24.24.0。
- **自然首次 CI。** I18N-01 CI，pull_request，attempt 1，run 53205246716，job 164761320175，Tested HEAD 一致，全部步骤成功，452/452，smoke 30/30，未重跑。[原始作业](https://github.com/zyyu1/personal-workspace/actions/runs/53205246716/job/164761320175)
- **偏差与限制。** 授权偏差：无。关联类型的带链接显示处已改，但目前界面走不到，未单独测试。只报告未修：实验页运行详情的英文占位符 `parameter key`、`typed value` 在 1440 和 1024 宽仍被截断，起点相同，附录 12 规定英文不变。
- **交付。** evidence-only 98a5a03434c5278321b2aa3ca5fdabe9debc6c5c：[开发证据](https://github.com/zyyu1/personal-workspace/blob/98a5a03434c5278321b2aa3ca5fdabe9debc6c5c/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex) · [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8291875622)
- **门禁。** PR #22 OPEN / DRAFT，Issue #21 OPEN。G2、QA、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue 均未启动。Execution 回报后停止。
