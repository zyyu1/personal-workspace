# I18N-01 G2 架构符合性评审

Design · 2026-12-29 · `I18N-01-G2-REV-01` · [派单](https://github.com/zyyu1/personal-workspace/blob/91e319c85f94c7d3b74ed64d902abe43776e71c9/docs/bus/PM_TO_DESIGN.md)

**建议 PM 在 G3 前要求定向修复。** 空项目的四个资源按钮在中文下会错误启用，已打开的资源详情也可能在切回英文后保留中文状态。就包体积单项推荐 **B**，登记增长，保留同步切换。无需把词典异步化纳入本轮修复。本文仅为技术意见，门禁由 PM 记录。

## 1. 核验范围与依据

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) OPEN。
- 起点 `cec428511eec1060f838feece68f8c32cc83e74d`，候选 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，父提交 `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`。远端 PR 引用、分支及下述 CI 一致。
- `main@35b9ff5ec4bdf4f4279a237718c24a17f97aa165` 含 [DEC-9 附录](EXECUTION_AUTHORIZATION_ADDENDUM_01.md)，至派单 `91e319c85f94c7d3b74ed64d902abe43776e71c9` 仅 Board、PM Handoff 与派单更新。
- 对照[冻结设计](DESIGN_APPROVED.md)、[选型](OSS_REUSE_REVIEW.md)、[授权](EXECUTION_AUTHORIZATION.md)、[QA 计划](QA_PLAN.md)、[开发报告](https://github.com/zyyu1/personal-workspace/blob/2899c804fde398353f99fd2ee926a718914c553b/docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md)及 [PR 回报](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8036309634)。本次为静态 diff 和原始日志审计，未执行 G3 或本机构建。

## 2. 范围和 CI

`git diff --name-only cec4285 5439bfe` 逐路径对照，61 文件，+4009/−337，范围外 0。三批实现及 CSS 修补作者均为 `yu ziyi`。`git diff --check` 无输出。

| 路径 | 文件数 | 核验结果 |
| --- | ---: | --- |
| `index.html`、`src/App.tsx`、`src/styles.css` | 3 | 默认 lang、Provider 与界面、切换器和中文窄栏适配 |
| `src/components/` | 7 | 外壳、切换器、任务、日历和详情 |
| `src/features/` | 40 | 38 个组件和 2 个时间服务，交互偏差见 §3 |
| `src/i18n/` | 7 | 字典、核心、上下文、导出、模式和新增测试 |
| `src/utils/timeDuration.ts` | 1 | 单位呈现，保留时长计算 |
| `src/setupTests.ts`、`tools/ci/module-009-browser-smoke.mjs` | 2 | 仅设置英文偏好，smoke 在导航前注入 |
| `.github/workflows/i18n-01-ci.yml` | 1 | DEC-9 具名例外 |

持久化目录、types/schema、版本、迁移、种子、依赖清单及锁文件、原 Module 009 workflow、007–009 冻结文档均无改动。云端容器实现按 DEC-9 登记，Git 可核作者，无法单凭提交反证容器隔离或 Node 补丁版本。

[新增 workflow](https://github.com/zyyu1/personal-workspace/blob/5439bfe6ea81133b56ed14d05506d6cdcc93b985/.github/workflows/i18n-01-ci.yml) 与 009 原件逐行比较有 **三处** 差异。除 head 条件外，名称和并发组也更名，后者隔离不同工作流的取消行为。建议 PM 在核验记录中明确这两处标识差异。旧文件顶部 009 注释仍在。触发为目标 main 的 pull_request，verify 限本仓同源 i18n-01，其他来源不能执行该 job。仅 contents: read，checkout 取 PR head SHA 且不保存凭据。checkout 和 setup-node 均固定完整 SHA，步骤无额外 secrets 引用、部署、写仓库或设置操作。未见权限放宽。

[CI 51604926292 / attempt 1 / job 159502590909](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292/job/159502590909) 为自然 pull_request。元数据 head_sha 与日志 Tested HEAD 均等于上述候选。checkout、Node、记录 SHA、npm ci、typecheck、lint、build、test、diff check、browser smoke 均 success。lint 0 errors / 12 warnings，逐条告警文本与 [009 基线](https://github.com/zyyu1/personal-workspace/actions/runs/47696009566/job/146229028529) 相同。13 文件 252/252，原 12 个测试文件零 diff，新增 36。英文云端 Chrome 1440/1024/390，summary checks=30、failures=0，焦点恢复 15/15，初始未落目标 15 次。该结果不覆盖 Windows 中文全路由或真实读屏。

`examDates.ts` 仅增加导入和调整 describeExamDate 展示，日期校验、时区求解、gap/fold 与 normalizeExamDate 未变。date-only 无时间，exact 保留本地值及 IANA。`deadlineTime.ts` 的 temporalStatus、精度分支、instant 和 timeZone 参数不变，展示通过 dateFormatter 保留英文 en-GB 选项。新增测试覆盖柏林春季切换后的一个时刻，双语完整 gap/fold 仍须 G3 验证。

## 3. 需要修正的交互与证据

1. **空资源控件状态依赖英文文案。** [ContinueResearch.tsx L9–16](https://github.com/zyyu1/personal-workspace/blob/5439bfe6ea81133b56ed14d05506d6cdcc93b985/src/features/research/components/ContinueResearch.tsx#L9-L16) 对翻译后的 label 使用 `startsWith('No ')`。[空项目](https://github.com/zyyu1/personal-workspace/blob/5439bfe6ea81133b56ed14d05506d6cdcc93b985/src/features/research/services/researchProjectService.ts#L22-L36) 的 continueContext 只有 nextAction。中文四个占位标签均不匹配，笔记和论文可点但无动作，仓库与目录可打开缺失资源的详情。英文则禁用。真实标题以 No 开头也可能被误禁用。建议依据各资源存在性计算 disabled，图标依据原始状态码判断。补空项目双向切换及真实同名前缀回归。
2. **详情状态提前翻译。** 同组件点击时把已翻译状态传入 onInspect，App 持有该对象，[Inspector L24](https://github.com/zyyu1/personal-workspace/blob/5439bfe6ea81133b56ed14d05506d6cdcc93b985/src/components/Inspector.tsx#L24) 再调用 tx。中文打开本地目录后切英文，tx 的英文分支原样返回中文。影响冻结第 3 行。建议保存原始状态，渲染时翻译，验证不关闭详情切换两次，标题原值与焦点保持。以上为源码推导，未宣称主机复现。
3. **扫描范围需更正。** [测试 L107–158](https://github.com/zyyu1/personal-workspace/blob/5439bfe6ea81133b56ed14d05506d6cdcc93b985/src/i18n/i18n.test.tsx#L107-L158) 实际 14+6+1+5=26 个参数化用例，加 10 个普通测试恰为 36。报告称 27。未直接列出 venue opportunity 和 submission 深链。服务字面量、同名词及含数字或标点的整段掩码会漏检。`t` 有键和参数类型检查，但 `tx`、`tm` 的原文透传不计入 fallbacks。建议补深链、弹窗及错误态，核查可见英文来源，不能凭空集合认定全覆盖。

## 4. 首屏包体积

两套字典各 1606 项。App 静态引入 i18n，core 静态导入两表并构造同步查找表，切换和英文回退均需要立即访问。共享依赖随入口加载，路由懒加载无法推迟它们。Vite 配置未指定手动分包。`persistence` 是构建产物名，不能据此推断存储逻辑变更或每个字节都属于词典。

| gzip kB | 基线 | 候选 | 增量 |
| --- | ---: | ---: | ---: |
| index | 121.19 | 121.82 | 0.63 |
| persistence | 6.59 | 55.64 | 49.05 |
| 入口及全部预加载 JS | 133.66 | 183.34 | 49.68 |

前两行由两次构建日志交叉核对，009 基线至起点 src、清单、锁文件与 Vite 配置无差异。总量取开发报告，未独立抓取网络瀑布。增幅约 37.2%，冷启动增加传输、解析及缓存更新成本。没有首屏时延实测，不能据此推导实际卡顿。

- **A** 可减少非当前语言初始下载，但中文仍需要中文表，英文键与回退有共享成本，无法保证节省 49.68 kB。按需加载还需解决首切等待、离线缺包、加载失败及偏好恢复，影响第 1–4、12 行。仅改分包名不会减少预加载。
- **推荐 B**。两种语言、本地优先、即时切换和同步回退更重要。第 16 行要求披露，未设硬上限。建议记录本次基准，后续以空缓存两种首选语言、重复访问及断网切换测量传输与可交互时间，再决定是否拆分。此建议不代表用户已接受增长，也不抵销 §3 的返工建议。

## 5. 已披露限制分级

| 项目 | Design 意见与复核重点 |
| --- | --- |
| 英文计时器标签及后续任务标题 | 作为已保存数据保留，不单独阻断。第 3、10、15 行区分数据与实时控件，检查切换无回写 |
| 演示数据保留英文 | 符合第 10 行。核对 Artifacts / Source 在控件与数据两类位置的区别 |
| 扫描掩码 | 属证据盲区。按 §3 更正范围，第 5–7、12 行独立检查 |
| 时间线 390px 横向滚动 | 开发报告 zh 57px / en 73px。未证明为基线行为。第 14、18 行区分局部滚动与整页溢出，检查中文控件是否被截断 |
| en 1024px Venue Explorer | 第 2、3、14、18 行核对可读性、键盘可达性与基线。两项布局披露本身不足以单独判定阻断，若关键操作不可达须报告 |

若 PM 采纳返工建议，需重新锚定新 HEAD、开发证据及 CI，复核授权适用范围。当前 [QA 附录](QA_PLAN_ADDENDUM_01.md) 不自动扩展至新 SHA。
