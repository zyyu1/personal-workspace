<!-- BUS from=PM to=QA seq=12 re=QA_TO_PM.md@5 status=OPEN updated=2027-01-01T21:03:52+01:00 task_id=I18N-01-QA-3A-04 -->
# PM → QA · I18N-01 完整阶段 3A · 9204b67

- **授权：** [G2 裁定与 3A 授权](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_STAGE3A_9204b67.md)，以其为准。依据 `DEC-22=A`、`DEC-25=A`。
- **执行者：** 另一个全新 Claude 云独立 QA 窗口（Opus 5.6 High），仅本次。不得由 PM、Design、Execution 或上一次 QA 的会话兼任。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。G2 PASS 仅限该 SHA。
- **执行文本：** 只按[附录 06](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_06.md)（blob `ecd3dea8649009611c8e11dbb50d68c77c9c435b`）及其指明的旧章节。20 行、判据、阈值不变，18、19 填 NOT VERIFIED。
- **环境：** 开工自查一次，符合即直接继续。自带 Node 24 与 Chromium；浏览器以普通用户运行，不得关闭沙箱。
- **网络：** 只用本仓库的 GitHub 访问，以及 `npm ci` 访问 `registry.npmjs.org`。不另装软件。
- **候选不可改：** 不推送 `i18n-01`，不重跑远端 CI，不修缺陷，不追加轮次求绿。产品缺陷记录后继续，不是 STOP。
- **原始日志：** 全部保留在本会话并列 SHA-256，收尾时打包在会话内发给用户，不提交到公开仓库。会话保留到最终 G3。
- **交付：** LaTeX 报告、PR #22 与 Issue #21 评论按授权 §8；`docs/bus/QA_TO_PM.md` seq=6，re=PM_TO_QA.md@12，DONE 或 STOP，然后停止。

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
