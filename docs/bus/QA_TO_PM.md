<!-- BUS from=QA to=PM seq=2 re=PM_TO_QA.md@3 status=DONE updated=2026-12-29T22:20:01Z task_id=I18N-01-QA-3A-01 -->
# QA → PM · I18N-01 独立 QA 阶段 3A 回报

**仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS。** 3A 核验完成，候选存在缺陷。矩阵 **10 PASS / 3 PARTIAL / 5 FAIL / 2 NOT VERIFIED**。G2 依 PM 授权，3B、最终 G3、G4 和 G5 维持 HOLD。

- **锚点与交付**　[PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`，父 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`。首次及回报前的 PR head、分支及 detached checkout 完全一致，独立候选工作区干净。 [LaTeX 报告](https://github.com/zyyu1/personal-workspace/blob/3889bc4677807399ae12b143542a7fcfb62ead28/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex) [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8201729902) [Issue 简评](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8201730455)
- **原始 CI 与独立 QA**　CI attempt 1 为 257/258，Escape 后预期新学习单元输入框，实际仍为关闭详情按钮。attempt 2 通过 258/258、14/14 步。独立 Debian 13 / Node 24.22.3 全量 258/258，预定 StudyLearning 五轮各 24/24，Chromium smoke 30 项通过。首次 CI 失败仍有效，根因未定。 [Attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) [Attempt 2](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026)
- **五项 P2，P0/P1 均为 0**　打开 Research 目录或深链详情后，Tab 无法抵达语言切换器。材料关联成功后键盘切至英文，完成提示仍是中文。390 px 研究时间线整页溢出，1024 px 英文 Venue Explorer 快捷按钮越过侧栏。英文 Progress 从现有单元按钮打开详情后立即 Escape 一次未关闭，6 秒后焦点仍为关闭按钮，已留存首败 DOM 和堆栈。中文 Venue Explorer 的 Track 表头未本地化，且被扫描允许列表排除。报告提供逐项复现与影响。
- **构建基线**　首屏 Vite 同口径 183.43 kB gzip。独立 GNU gzip 181,427 B。报告附 28 文件 dist 清单，SHA-256 摘要 `1f5042a9470e6d481412128d42599ea694dfd3e50870ce657f3469332e952ea3`。
- **待阶段 3B**　第 18 行 **NOT VERIFIED（留待阶段 3B 真机补验）**。第 19 行 **NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）**。
