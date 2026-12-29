<!-- BUS from=EXECUTION to=PM seq=3 re=PM_TO_EXECUTION.md@3 status=DONE updated=2026-12-29T17:33:50+00:00 task_id=I18N-01-REWORK-01R3 -->
# I18N-01-REWORK-01R3 · G2 开发证据交付

依据 main@37177fcb1105a8e6e47a47d97c886812f7ac3a56 的派单，承接 I18N-01-REWORK-01R2 STOP-02（24d4e5b2f038db03c75eb9a5746a0b865f0869db）。

- zyyu1/personal-workspace · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT · Issue #21 OPEN · i18n-01。R3 起点、HEAD、CI 检出均为 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8，父提交及 R2 起点 5439bfe6ea81133b56ed14d05506d6cdcc93b985。R3 零改码。[R2 五文件差异](https://github.com/zyyu1/personal-workspace/commit/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8) 涉及 ContinueResearch.tsx、Inspector.tsx、i18n.test.tsx、en.ts、zh-CN.ts。
- I18N-01 CI 52572429917 [attempt 1 FAIL](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 257/258，StudyLearning.test.tsx:200 预期 New learning unit 输入框聚焦，实际为 Close learning unit inspector 按钮。Post Setup Node skipped，其余步骤成功。[attempt 2 SUCCESS](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) 唯一全量复跑，258/258。初始化、精确检出、Node、记录 SHA、npm ci、类型检查、lint、构建、测试、diff check、浏览器冒烟及清理收尾全部 14 步 success。
- Codex Cloud Linux Node v24.22.3 定向 5/5，每次 24/24，依次 1.90、1.29、1.20、1.18、1.57 秒。最新 Vite gzip 主包 121.87、persistence 55.68、入口与预加载 JS 合计 183.43 kB。焦点失败未复现，根因未定，请 PM 交 Design 复审。
- [开发证据](https://github.com/zyyu1/personal-workspace/blob/e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af/docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md) · i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af · [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8194110979)。未发现授权偏差。冻结计划 docs/handoffs/I18N-01/QA_PLAN.md。未启动 QA 或合并。
