<!-- BUS from=PM to=QA seq=14 re=QA_TO_PM.md@6 status=OPEN updated=2027-01-02T02:03:25+01:00 task_id=I18N-01-QA-3A-05 -->
# PM → QA · I18N-01 完整阶段 3A · 94da9cd

- **授权：** [G2 裁定与 3A 授权](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_STAGE3A_94da9cd.md)，以其为准。依据 `DEC-29=A`、`DEC-30=A`。
- **执行者：** 另一个全新 Claude 云独立 QA 窗口（Opus 5.6 High），仅本次。不得由 PM、Design、Execution 或前两次 QA 的会话兼任。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`。G2 PASS 仅限该 SHA。
- **执行文本：** 只按[附录 07](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_07.md)（blob `daac71b1b3872186c49fdfe700468c33ceb973ad`）及其指明的旧章节。完整 3A，不缩减；20 行、判据、阈值不变，18、19 填 NOT VERIFIED。N12 至 N16 必做。
- **环境与权限：** 授权 §5 的表格为准。开工自查一次，符合即直接继续。自带 Node 24 与 Chromium；浏览器以普通用户运行，不得关闭沙箱。
- **网络：** 只用本仓库的 GitHub 访问，以及 `npm ci` 访问 `registry.npmjs.org`。不另装软件。
- **候选不可改：** 不推送 `i18n-01`，不重跑远端 CI，不修缺陷，不追加轮次求绿。产品缺陷记录后继续，不是 STOP，并注明合并基线是否已有。
- **原始日志：** 全部保留在本会话并列 SHA-256，收尾时打包在会话内发给用户，不提交到公开仓库。会话保留到最终 G3。
- **交付：** LaTeX 报告、PR #22 与 Issue #21 评论按授权 §8；`docs/bus/QA_TO_PM.md` seq=7，re=PM_TO_QA.md@14，DONE 或 STOP，然后停止。

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、REQ-006、REQ-007、B2B、Module 010、B3 均 HOLD。
