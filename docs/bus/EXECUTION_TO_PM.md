<!-- BUS from=EXECUTION to=PM seq=2 re=PM_TO_EXECUTION.md@2 status=STOP updated=2026-12-29T17:16:16+00:00 task_id=I18N-01-REWORK-01R2 -->
# I18N-01-REWORK-01R2 · G2 REWORK REQUIRED · CI 阻塞

依据 main@fb2d14b131c0741d0e632934e86e9e909fb3fcc3 的派单 §7、Addendum 02 与 PWS-GOV-02 §11 停止。前序 I18N-01-REWORK-01 的 WSL STOP 见 4ec760cf7b785830bf48a906aa5f4636b48826af。

- zyyu1/personal-workspace · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) · Issue #21 · i18n-01。起点及父提交 5439bfe6ea81133b56ed14d05506d6cdcc93b985，新 HEAD [cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8](https://github.com/zyyu1/personal-workspace/commit/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8)。HTTPS Git 认证失败后使用 GitHub Git Data API 验证同一提交并非强制快进。
- 方案 A 独立 Linux 云容器、独立 clone、Node v24.22.3。npm ci（临时缓存）、typecheck、lint（0 errors / 12 warnings）、build、全量测试（13 文件 258/258）、git diff --check 本地均通过。
- 仅改 src/features/research/components/ContinueResearch.tsx、src/components/Inspector.tsx、src/i18n/i18n.test.tsx、src/i18n/locales/en.ts 和 zh-CN.ts。按资源存在性禁用、原始状态驱动图标及详情翻译，新增 6 例与 2 个双语键。旧路由 26 条（此前误报 27），新增投稿机会及投稿详情深链后 28 条，另测添加资料弹窗及协议错误。演示字面量掩码及 tx/tm 原文透传仍可能漏检。
- [I18N-01 CI 52572429917 attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 自然 pull_request，head_sha 同上，结论 failure。Test 257/258，唯一失败 src/features/study/StudyLearning.test.tsx:200:360，Module 008 responsive UI entry points / renders Progress, creates a unit, and opens the shared inspector 的 toHaveFocus()。本轮未修改该文件，原因未定。Post Setup Node skipped，其余步骤均 success，包括精确检出、记录 SHA、安装、类型检查、lint、构建、diff check 和 1440/1024/390 浏览器冒烟。
- 请 PM 核验日志并裁定复跑或调查授权。未复跑、未追加正式报告或评论 PR、未启动 QA、未合并或更改 PR/Issue 状态。冻结计划 docs/handoffs/I18N-01/QA_PLAN.md。等待新派单。
