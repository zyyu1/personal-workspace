# I18N-01 独立 QA 计划附录 03 · G3 分阶段验证

Design · 2026-12-29 · [I18N-01-QA-ADDENDUM-03](https://github.com/zyyu1/personal-workspace/blob/b72f23b4a6b21c69622428eee91b22c3ca1bdde6/docs/bus/PM_TO_DESIGN.md) · [DEC-15=A](https://github.com/zyyu1/personal-workspace/blob/b72f23b4a6b21c69622428eee91b22c3ca1bdde6/docs/DECISION_BOARD.md)

**G2 PASS，G3 与合并保持 HOLD。本附录不派单。** [STOP-03](https://github.com/zyyu1/personal-workspace/blob/150e23a839532dc4bbdcf190d2e68c766af6e861/docs/bus/QA_TO_PM.md) 在 WSL 创建 VM 时因资源不足停止，只留下部分预检证据。两个阶段分别等待 PM 明确授权并经 `PM_TO_QA.md` 新派单。不得恢复旧单或并行运行重负载任务。

## 1. 共同约束

合读 [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)、[冻结矩阵](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3)、[原 QA 授权](I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)、[技术复审](I18N-01_G2_REV02_TECHNICAL_REVIEW.md)、[QA 计划](QA_PLAN.md)、[附录 01](QA_PLAN_ADDENDUM_01.md)及[附录 02](QA_PLAN_ADDENDUM_02.md)。在 PM 分阶段授权下，仅将原 WSL Node 24 命令移至 3A 独立 Linux Node 24，将 Windows 必测项留给 3B，并以两份报告替代原单份交付。原 20 行编号、范围、判据、禁止项与独立性全部保留。

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) `i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。起点 `cec428511eec1060f838feece68f8c32cc83e74d`，父 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，唯一候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。
- 两阶段首次预检及各自交付前均用 `git ls-remote origin refs/pull/22/head refs/heads/i18n-01` 核对实时引用、PR 元数据、PM 派单、独立 checkout 的 `git rev-parse HEAD` 和适用的构建来源。全部须匹配候选完整 SHA，保留时间及工作区清洁证明。不得使用 PR 合成 merge SHA。
- QA 与 Execution 使用不同会话、独立只读 clone，不复用其环境或产物。候选禁止编辑、提交或推送。探针、夹具、日志放仓库外，报告另行提交。开发报告和前次预检仅作参考。
- SHA 漂移、越权、环境不足、关键证据缺失或无法证明产物一致时立即停止相关操作，以当前任务的 `QA_TO_PM.md` 报 STOP。不得自行修代码、复跑远端 CI、关闭或重启 WSL、安装宿主软件或改变系统设置。任何修复产生新 SHA，均须 PM 重新核验门禁并重锚 3A 和 3B，两个阶段重新验证，旧证据只作历史。

## 2. 阶段 3A · 独立云端 Codex Linux Node 24

### 2.1 范围和原始证据

逐文件检查起点至候选完整 diff、模式、提交链及作者。按[执行授权](EXECUTION_AUTHORIZATION.md)、[DEC-9 附录](EXECUTION_AUTHORIZATION_ADDENDUM_01.md)和[返工附录](EXECUTION_AUTHORIZATION_ADDENDUM_02.md)分段复核原 61 文件及父至子五文件。核对云端实现例外、原 12 测试及断言、smoke 英文初始化、依赖与锁文件、持久化、schema/types、迁移、种子、冻结文档等边界。

核对原 Module 009 workflow blob 未变，新增仅 `i18n-01-ci.yml`。按附录 01 §2.2 逐项核实 DEC-13 记载的 name、concurrency.group、github.head_ref 三处差异、同源分支限制、contents: read、固定 action SHA、精确检出、不保存凭据、无额外 secrets、写入或部署。返工不得改 workflow。

独立读取自然 pull_request run `52572429917` 两次原始 job 日志，对照 head_sha、checkout、Tested HEAD、各步骤与 smoke。保留 [attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 的 257/258、Test 失败和 Post Setup Node 跳过，以及 [attempt 2](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) 的 258/258、14 步成功。首次 StudyLearning.test.tsx:200 归焦失败仍有效，根因未定。

### 2.2 独立命令及测量

记录系统、Node 24 补丁版本、npm、时区、CPU / worker 及并发配置。逐命令保存完整原始输出、耗时和退出码。

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm test -- --run
git diff --check cec428511eec1060f838feece68f8c32cc83e74d..cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8
git diff --check
npx vitest run src/features/study/StudyLearning.test.tsx
```

- 从本次 dist/index.html 提取入口与 modulepreload JS，按实际路径去重，逐文件记原始字节、gzip 工具及参数、压缩字节。按字节相加后除以 1000，另列 Vite 显示值及舍入差。对照 133.66、183.34、183.43 kB 和 DEC-14 的 +49.77 / +0.09 kB，解释差异。若供 3B 使用，留存 §3 所列清单。
- 单文件稳定性检查预先固定轮次，建议连续 5 次。分列 QA 完整套件、QA 每次独跑与 Execution 报告的 5/5（每次 24/24）。保存每次原始结果、次数、耗时、环境和并发。首次异常保留预期与实际焦点、堆栈、DOM 和时序，回报 PM，不临时增加轮次求绿，不放宽断言或以复跑冲销失败。

### 2.3 冻结矩阵逐行取证

报告逐行列出 1–20，分别给出预期、操作、实测、证据定位及 PASS / PARTIAL / FAIL / NOT VERIFIED。下表为检查索引，不能按组评分。标明静态、自动化、云端 Linux 无头浏览器的区别。条件允许可补充无头布局观测，记录浏览器版本与视口。无真实渲染证据不能凭 jsdom 推断布局通过。云端不得使用 Windows 主机标签。

| 行 | 独立验证重点 |
| --- | --- |
| 1–4 | 空存储默认中文、html lang、全路由键盘切换与焦点、无刷新即时更新、重载持久化及非法偏好回退 |
| 5–7 | 页面、导航、表单、空态、错误、警告、aria-label、title、地标和读屏文本。跨模块抽样至少 40 条中文，逐条记录位置、原文、译文、术语及截断情况 |
| 8–9 | 双语日历、日期和时间，unknown、date-only 不虚构时间，exact 保留本地值和 IANA，复核 009 DST gap/fold 和同一 instant |
| 10–11 | 用户输入、演示数据、URL、文件名、IANA、计时及任务标题不被翻译或重写。用隔离测试数据对比切换前后 IndexedDB 内容、schemaVersion、迁移和备份数 |
| 12–13 | 双语各 1608 键、参数、非空、零回退、扫描及原英文测试不放宽。逐项复核下列三项返工 |
| 14–15 | 1440/1024/390 中文控件溢出截断，双语计时、任务、详情 Escape 和焦点。区分局部滚动和整页溢出，3B 再核实机 |
| 16–17 | 依赖零新增、入口和预加载 gzip 实测、两次 CI 及独立命令完整结果 |
| 18 | **NOT VERIFIED（留待阶段 3B 真机补验）**。含全路由及 Progress 实机时序 |
| 19 | **NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）**。语义树不能证明发声 |
| 20 | 双语 007 课程概览、008 进度与练习、009 考试与往年试卷回归，含日历确认警告 |

三项返工均须独立复核并映射至相关矩阵行：

1. 空项目中文 → 英文 → 中文四个资源按钮始终禁用，真实 `No shortcuts` 笔记可打开，图标依据原始状态。
2. 打开 `Research / Adaptive Agents` 目录详情不关闭，中文 → 英文 → 中文核对不可用 → Unavailable → 不可用、原题、同一面板、切换按钮焦点及 Escape 归还焦点。
3. 列出 28 个路由用例，确认 venue opportunity、submission 两类深链进入正确详情。检查 AddResourceDialog 输入 `ftp://example.org` 的双语拒绝提示。抽查演示字面量同名 UI、数字和标点掩码、tx/tm 透传。零回退不代表全站覆盖。

## 3. 阶段 3B · Windows 真机补验

仅在用户手动恢复可用环境、PM 核对 3A 证据并单独派发后启动。遵守治理 §9。使用全新 Chrome Guest 和本仓库 localhost 预览，仅用隔离测试数据。禁止接触个人文件、账户、已登录网站或其他无关应用，不输入凭据。标明窗口操作 `[HOST-AGENT]` 或用户操作 `[HOST-OPERATOR]`，人工协助由 PM 协调。结束或阻塞时关闭本次 Guest 和预览服务。

**预览一致性。** 使用恢复后的本机独立干净候选构建，记录 SHA、锁文件、Node、构建命令和产物清单。若 PM 允许免 WSL 预览，可用同一候选的 3A 独立 QA 静态产物。3A 须记录构建来源、完整 SHA、工具版本、入口和全部 dist 文件的相对路径、大小及 SHA-256，清单摘要绑定至已交付报告。3B 经授权渠道取得产物，逐文件验证无缺失、额外文件或改写，拒绝越界链接。仅用已有工具在回环地址只读提供该静态目录，支持 SPA 深链回退，禁止对外绑定、代理、注入、安装或暴露仓库根目录。核对浏览器实际入口及资源与清单一致。来源不明或无法安全预览即 STOP。

- **第 18、14 行**：真实 Windows Chrome Guest 在 1440、1024、390 三宽度分别走查中英文全部路由，覆盖 28 例、深链及动态状态，不以 28 例为上限。逐路由记录视口、语言、操作及渲染证据，复查切换器、键盘、390 时间线、1024 英文 Venue Explorer 窄栏及中文截断。复核 3A 可疑项和真实键盘焦点。
- **附录 02 §2 第 3 项**：双语 Progress 建单元，分别在详情出现后立即 Escape 和稳定后 Escape。记录面板出现、关闭按钮聚焦、按键、卸载、New learning unit 输入框归焦的时间和活动元素。再用单元按钮打开并退出，应归还原按钮。记录断开节点、重开、延迟或失效，关联第 13、15、17、18、20 行，保留首次异常。
- **第 19 行**：按授权用现有读屏能力或用户协助，核对实际语言切换播报及地标、标签、按钮、警告和焦点播报。记录工具、语言、操作和实际听到的结果。不可观察记 NOT VERIFIED 并保留 A11Y-SR-1，听到错误照实记缺陷，不用属性或截图推定 PASS。

## 4. 分段交付与 G4 入口

在 `i18n-01-run-reports` 普通提交追加以下 LaTeX 报告，作者 `yu ziyi`，不得覆盖历史。每阶段按 PM 授权发 PR #22 结论评论和 Issue #21 简评，并通过 `QA_TO_PM.md` 按实际新派单的 task_id、seq、re 回报报告提交、评论、逐行统计、P0/P1/P2、未验证项和阶段结论。不得复用旧 seq。DONE 仅说明该段交付完成。

- 3A：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`。报告、PR 评论、Issue 简评均须明示 **“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”**。第 18、19 行保留上述 NOT VERIFIED，计入 20 行总数。
- 3B：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_cd95f29.tex`。引用 3A 报告固定提交，按 20 个原编号并列两段证据，列明未重复项、差异与最终独立判断。每行只计一次，缺证或冲突不得自动取较优结论。不得改写 3A 原始结果。

**仅有 3A 不得进入 G4 最终验收或 G5。** 同一完整 SHA 的两段均完成，真实 Windows 第 18 行已有实际走查记录，第 19 行已核查并如实记录，QA 汇合证据后，PM 方可组织 G4。仍未验证的限制、风险和例外须交用户在 G4 明确裁定并记录，不能倒填 PASS。阶段完成不自动批准验收、转 Ready、合并或关 Issue。G5 仍需用户另行批准及 PM 派单。
