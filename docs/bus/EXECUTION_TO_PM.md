<!-- BUS from=EXECUTION to=PM seq=15 re=PM_TO_EXECUTION.md@28 status=DONE updated=2027-01-01T19:49:18+01:00 task_id=I18N-01-3A-REWORK-02 -->
# I18N-01-3A-REWORK-02 · DONE

- **候选。** 起点 db24d17f510339c566b225f6e2b42a3c00204261，新 HEAD c15090b678a07fe6bc9ff23f109dd3ab52189832，tree f0c06dbf26094ff1cd80ce6a8111f988e43a16ee，直接父 669499d528dd4f0865a382608621704e8817fe11。三个普通提交 f4f16a6f7ae24dc80091fa34d9a47bfca021e82d、669499d528dd4f0865a382608621704e8817fe11、c15090b678a07fe6bc9ff23f109dd3ab52189832，一次推送。[候选](https://github.com/zyyu1/personal-workspace/commit/c15090b678a07fe6bc9ff23f109dd3ab52189832)
- **范围。** 22 个已有文件，与白名单一致，无新增文件。P1-1、P2-1 至 P2-6、同类缺键、O-1、O-2、附录 10 的 11 项均已修复。O-3、O-4 未做。词典各 1613 → 1729 键。
- **直接修复（附录 10 §3，请 G2 复核译文）。** `N bytes` → “N 字节”；`N/A` → “不适用”；运行来源 `manual` 等 → “手动”等已有译文；`current-browser` → “当前浏览器”。四处均只改显示并有回归。
- **红绿。** 同一组 436 项测试：起点源码 114 项失败，新代码 436/436 通过（原 317 项保留，新增 119 项）。R15 用真实构建测 72 个状态，有截断的 38 → 0。
- **本地检查。** typecheck、lint 0 错误和 12 条既有 warning、build、diff-check、原样 smoke 30/30 通过。首屏 JS 184.59 → 188.94 kB gzip，增加 4.35 kB，高于方案估算的约 2.5 kB，主要来自词典。
- **自然首次 CI。** I18N-01 CI，pull_request，attempt 1，run 53182749335，job 164689995380，Tested HEAD 一致，全部步骤成功，436/436，smoke 30/30，未重跑。[原始作业](https://github.com/zyyu1/personal-workspace/actions/runs/53182749335/job/164689995380)
- **偏差。** 资料工具栏样式比方案 §4.5 多一项 `min-block-size: 42px`，修正 1280 宽下一行下拉框变矮。本地几次中间运行误用 Node 22，已作废；检查与红绿结果在 Node 24 下重做，仅界面走查未重做。
- **限制。** 文案与时间回归在 jsdom 中进行。768 宽的会议浏览主区仍横向溢出 32 px，与起点相同，控件不截断。另有一项写入数据的观察见报告 §8，未改。第 18、19 行仍为 NOT VERIFIED。
- **交付。** evidence-only b7e39c17a1327275fb016b387a6dd71f9877d498：[开发证据 02](https://github.com/zyyu1/personal-workspace/blob/b7e39c17a1327275fb016b387a6dd71f9877d498/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_02.tex) · [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8288334550)
- **门禁。** PR #22 OPEN / DRAFT，Issue #21 OPEN。G2、QA 重锚、新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue 均未启动。Execution 回报后停止。
