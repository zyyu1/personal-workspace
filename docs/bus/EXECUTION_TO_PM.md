<!-- BUS from=EXECUTION to=PM seq=18 re=PM_TO_EXECUTION.md@34 status=DONE updated=2027-01-02T01:09:23+01:00 task_id=I18N-01-3A-REWORK-04 -->
# I18N-01-3A-REWORK-04 · DONE

- **候选。** 起点即直接父 f6da7f9db6e2a9b1cca56b235030c23366a1be0a，新 HEAD 94da9cda913b1f66941adf2464fd6c12a5009c50，tree d772ab606095ce7c361d2c4922b9da2baabaef1c。一个普通提交，一次推送。[候选](https://github.com/zyyu1/personal-workspace/commit/94da9cda913b1f66941adf2464fd6c12a5009c50)
- **改动。** 仅附录 13 列出的 8 个已有文件：3 个语境键、`reviewed` 改译“已读”、W1 至 W4 共 10 处显示传入语境。选项值、存储值、英文界面和既有用例未改。
- **R26 至 R29。** 新增 17 例，每处显示单独一例。起点上 12 例因对应缺陷失败，5 个反例通过；新代码全部通过。各例均核对中、英、中切换且无回退。
- **本地检查。** typecheck、lint 0 错误和 12 条既有 warning、build、diff-check 通过；469/469（原 452 项全部保留）；词典各 1736 键；原样 smoke 30/30，普通用户、沙箱开启。首屏 JS 189.05 kB gzip（起点 189.00 kB）。全程 Node 24.24.0。
- **自然首次 CI。** I18N-01 CI，pull_request，attempt 1，run 53220584865，job 164809989601，Tested HEAD 一致，全部步骤成功，469/469，smoke 30/30，未重跑。[原始作业](https://github.com/zyyu1/personal-workspace/actions/runs/53220584865/job/164809989601)
- **偏差与限制。** 授权偏差：无。没有新的只报告项。新增用例在 jsdom 中核对文字，四处译词未另做真实浏览器截图。
- **交付。** evidence-only 66d82c1fe7519a1aad4be9278fe53c2315fe8245：[开发证据](https://github.com/zyyu1/personal-workspace/blob/66d82c1fe7519a1aad4be9278fe53c2315fe8245/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_04_DEVELOPER_EVIDENCE.tex) · [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8294328936)
- **门禁。** PR #22 OPEN / DRAFT，Issue #21 OPEN。G2、QA、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue 均未启动。Execution 回报后停止。
