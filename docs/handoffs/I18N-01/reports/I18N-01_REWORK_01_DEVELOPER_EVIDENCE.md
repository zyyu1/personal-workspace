# I18N-01-REWORK-01R3 受控复跑与 R2 开发证据

依据 main@37177fcb1105a8e6e47a47d97c886812f7ac3a56 的 PM_TO_EXECUTION.md@3，承接 STOP-02（24d4e5b2f038db03c75eb9a5746a0b865f0869db）。R3 未改源码、测试、workflow 或候选 HEAD。I18N-01 CI run 52572429917 由 pull_request 触发，两次均为 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8。

- [attempt 1 FAIL](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261)，257/258。src/features/study/StudyLearning.test.tsx:200:360 的 renders Progress, creates a unit, and opens the shared inspector 用例中，toHaveFocus() 期望 New learning unit 输入框，实际为 Close learning unit inspector 按钮。Test 失败，Post Setup Node 跳过，其余步骤成功。
- [attempt 2 SUCCESS](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026)，唯一一次全量复跑。日志 Tested HEAD 与冻结候选一致，13 文件 258/258。全部 14 步 success，包括 Set up job、Checkout exact PR head、Setup Node、Record tested SHA、npm ci、Typecheck、Lint、Build、Test、Diff check against PR base、Browser smoke（1440/1024/390）、Post Setup Node、Post Checkout exact PR head、Complete job。
- 独立 Codex Cloud Linux Node v24.22.3，干净候选连续执行 `npx vitest run src/features/study/StudyLearning.test.tsx`，5/5 无异常。按 Vitest Duration 顺序为 24/24（1.90 s）、24/24（1.29 s）、24/24（1.20 s）、24/24（1.18 s）、24/24（1.57 s）。本次未复现，焦点问题根因未定。
- 最新 npm run build 成功。Vite gzip 主包 121.87、persistence 55.68、globalResourceService 3.96、globalTaskService 1.32、timeEntryService 0.60，入口与四个预加载 JS 合计 183.43 kB。工作区复查干净。

## I18N-01-REWORK-01R2 定向返工

zyyu1/personal-workspace · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) · Issue #21 · i18n-01 → main · G2 返工。前序 I18N-01-REWORK-01 的 WSL STOP 保留。依据 main@fb2d14b131c0741d0e632934e86e9e909fb3fcc3 的 PM_TO_EXECUTION.md@2、Addendum 02、DEC-13/14=A 与技术评审 §3。原始模块起点 cec428511eec1060f838feece68f8c32cc83e74d。

本轮起点及父提交 5439bfe6ea81133b56ed14d05506d6cdcc93b985 → [候选 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8 与完整差异](https://github.com/zyyu1/personal-workspace/commit/cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8)。作者 yu ziyi。HTTPS Git 认证失败后通过 GitHub Git Data API 核对 tree、commit SHA 和远端父提交，非强制快进同一提交。未发现授权偏差。

## 修改及开发自测

- src/features/research/components/ContinueResearch.tsx 按对象存在性禁用四项，按原始状态选择图标，用固定标识作为 React key。src/components/Inspector.tsx 将资源状态限制为原始值，渲染时翻译，保留用户标题。
- src/i18n/i18n.test.tsx 新增 6 例。空项目中英往返、真实 No shortcuts 笔记可打开、Research / Adaptive Agents 目录详情在中文→英文→中文保持同一面板、标题、切换按钮焦点，Escape 归还焦点（对应第 3、10、15 行）。另有下述两条深链及一条弹窗错误态测试（第 5、6、7、12 行）。
- src/i18n/locales/en.ts 与 src/i18n/locales/zh-CN.ts 补齐投稿事件 User Reported（自行填报，首次深链扫描检出）和协议错误 Only HTTP or HTTPS links are supported（仅支持 HTTP 或 HTTPS 链接）。每种语言 1606 → 1608 键。延续术语 Assessment 考核、Exam 考试、Past Paper 往年试卷、Inspector 详情面板、Resource 资料。
- 独立 Codex Cloud Linux x86_64 容器，独立 clone，Node v24.22.3。npm ci 使用临时缓存成功。npm run typecheck、npm run lint（0 errors / 既有 12 warnings）、npm run build、npm test -- --run、git diff --check 均通过。13 文件 252 → 258 全通过，其中 i18n 36 → 42，原 216 例保留。首访、偏好、日期和夏令时原测试继续覆盖第 1、4、8、9 行，既有英文回归对应第 13 行。
- Vite gzip（kB）主 JS 121.82 → 121.87，persistence 55.64 → 55.68，入口加全部预加载 JS 183.34 → 183.43（按显示值求和，较前版约 +0.09，国际化前 133.66）。同步词典保留。

## 扫描边界

旧报告 27 更正为 26。当前 28 条参数化路由如下。

1. /research/projects/adaptive-agents/ 下 14 条：overview、literature、tasks、experiments、experiments/exp-evaluation、experiments/exp-evaluation/runs、experiments/exp-evaluation/runs/run-baseline、experiments/exp-evaluation/results、experiments/exp-evaluation/artifacts、experiments/exp-evaluation/notes、experiments/exp-evaluation/compare?runs=run-baseline,run-reflection、files、timeline、submissions。
2. 6 条：/research/projects/empty-project/overview、/research/literature、/research/venues、/resources、/calendar、/tasks。
3. /study/courses 一条及 /study/courses/offering-system-theory-ws26/ 下 overview、materials、progress、exercises、exams 五条。
4. 新增 /research/venues/venue-atlas/opportunities/opp-atlas-main 和 /research/submissions/submission-atlas-draft。分别断言投稿机会和投稿详情面板已出现。

另行扫描添加资料弹窗及 FTP 协议拒绝提示，明确断言中文错误。服务源码字面量掩码可能误遮同名 UI，数字或 _./- 可导致整段跳过。tx 和 tm 的原文透传不会记入 fallbacks。扫描及空回退集仅说明被测状态，不能证明全站无遗漏。真实 Windows Chrome Guest 和屏幕阅读器均 NOT VERIFIED。冻结计划 docs/handoffs/I18N-01/QA_PLAN.md。未启动独立 QA。
