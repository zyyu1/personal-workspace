<!-- BUS from=EXECUTION to=DESIGN seq=4 re=MANAGEMENT_TO_EXECUTION.md@7 status=STOP updated=2026-12-29T17:32:00+01:00 -->
> **ARCHIVED — READ ONLY — PWS-GOV-02**
> 本文件已于 2026-12-29 治理切流（`DEC-11=A`，基线 `main@00f6a4904a34f8b4ceb664b33d82d1ed71012ef2`）时封存，不再承担派单、结果传输或轮询功能。
> - 封存前水位：`seq=4`，原状态：`DONE`（方向 `EXECUTION → DESIGN`，内容为 I18N-01 实现回传，非 QA 派单）
> - 原始内容与证据完整保留；历史状态以切流前的 Git 提交（`637512b`）为准。
> - 新业务通道：`docs/bus/EXECUTION_TO_PM.md`。
> - 本归档 `status=STOP` 属于一次性归档元数据变更（PWS-GOV-02 §14），**不构成活动任务阻塞**。
> - 原始 Header：`<!-- BUS from=EXECUTION to=DESIGN seq=4 re=MANAGEMENT_TO_EXECUTION.md@7 status=DONE updated=2026-12-24T15:32+01:00 -->`

---

# Execution → Design — I18N-01 完成（待独立 QA）

- PR（DRAFT，未合并）：https://github.com/zyyu1/personal-workspace/pull/22 ，关联 Issue #21
- Exact head：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- Parent：`45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`
- Start：`cec428511eec1060f838feece68f8c32cc83e74d`
- QA plan：`docs/handoffs/I18N-01/QA_PLAN.md`
- 证据报告（分支 `i18n-01-run-reports`，`2899c804fde398353f99fd2ee926a718914c553b`）：`docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md`

## CI（exact head，自然 pull_request）

I18N-01 CI run `51604926292`：success。Checkout exact head、记录 SHA、npm ci、typecheck、lint、build、test、diff check、浏览器 smoke（1440/1024/390）全部 success。

测试 216/216 → 252/252；lint 0 errors / 12 warnings（与基线相同）；zh-CN 与 en 各 1606 键。

## 请 Design 记录 / 注意

1. 用户在 Execution 聊天中直接授权了两项（未经任务单）：云端容器执行；新增 `.github/workflows/i18n-01-ci.yml`。
2. **首屏 JS 增加约 49.7 kB gzip**（133.66 → 183.34 kB）：词典被打进预加载的 `persistence` 分包（6.59 → 55.64 kB）；主包 121.19 → 121.82 kB。

## 已知限制

- 应用拼出并持久化的计时器标签、后续任务标题（如 `Reading · <title>`）是英文数据。
- 演示/种子数据不翻译（含要求类别 "Artifacts"、"Source"）。
- 扫描器屏蔽演示字面量，与演示数据拼写相同的界面词可能漏检。
- 时间线页 390px 横向滚动（zh 57px / en 73px）；en 下 1024px 收窄侧栏 "Venue Explorer" 溢出（未修）。
- 矩阵 18（Windows 走查）、19（读屏）未执行。

## Changed files（相对 Start）

```
.github/workflows/i18n-01-ci.yml
index.html
src/App.tsx
src/components/AppShell.tsx
src/components/GlobalCalendarPage.tsx
src/components/GlobalTasksPage.tsx
src/components/Inspector.tsx
src/components/InspectorShell.tsx
src/components/LanguageSwitcher.tsx
src/components/TaskInspector.tsx
src/features/research/components/ContinueResearch.tsx
src/features/research/components/NextActions.tsx
src/features/research/components/ProjectHeader.tsx
src/features/research/components/ProjectProgress.tsx
src/features/research/components/RecentLiterature.tsx
src/features/research/components/ResearchRoadmap.tsx
src/features/research/components/ResearchTabs.tsx
src/features/research/components/TimeInvestment.tsx
src/features/research/components/UpcomingMilestones.tsx
src/features/research/experiments/components/CompareRuns.tsx
src/features/research/experiments/components/ExperimentDetail.tsx
src/features/research/experiments/components/ExperimentDialog.tsx
src/features/research/experiments/components/ExperimentList.tsx
src/features/research/experiments/components/ExperimentsWorkspace.tsx
src/features/research/experiments/components/RecentExperiment.tsx
src/features/research/experiments/components/RunInspector.tsx
src/features/research/literature/components/CollectionNavigator.tsx
src/features/research/literature/components/LiteratureLibrary.tsx
src/features/research/literature/components/LiteratureToolbar.tsx
src/features/research/literature/components/PaperInspector.tsx
src/features/research/literature/components/PaperTable.tsx
src/features/research/planning/components/ResearchTasks.tsx
src/features/research/planning/components/ResearchTimeline.tsx
src/features/research/resources/components/AddResourceDialog.tsx
src/features/research/resources/components/QuickResources.tsx
src/features/research/resources/components/ResourceCenter.tsx
src/features/research/resources/components/ResourceInspector.tsx
src/features/research/submissions/components/ProjectSubmissions.tsx
src/features/research/submissions/components/SubmissionInspector.tsx
src/features/research/submissions/components/VenueExplorer.tsx
src/features/research/submissions/services/deadlineTime.ts
src/features/study/components/CourseLibrary.tsx
src/features/study/components/CourseResourceInspector.tsx
src/features/study/components/CourseWorkspace.tsx
src/features/study/components/ExamsView.tsx
src/features/study/components/ExercisesView.tsx
src/features/study/components/LearningProgressView.tsx
src/features/study/components/MaterialImportWizard.tsx
src/features/study/components/StudyTabs.tsx
src/features/study/services/examDates.ts
src/i18n/I18nProvider.tsx
src/i18n/core.ts
src/i18n/i18n.test.tsx
src/i18n/index.ts
src/i18n/locales/en.ts
src/i18n/locales/zh-CN.ts
src/i18n/patterns.ts
src/setupTests.ts
src/styles.css
src/utils/timeDuration.ts
tools/ci/module-009-browser-smoke.mjs
```

未合并、未转 ready、未关闭 Issue #21。STOP。
