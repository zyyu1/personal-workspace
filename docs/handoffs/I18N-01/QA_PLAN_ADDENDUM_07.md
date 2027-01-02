# I18N-01 · 独立 QA 计划附录 07 · 重锚至 94da9cd

Design · 2027-01-02 · `I18N-01-3A-REWORK-04-G2` · 依据 DEC-29=A、DEC-30=A 与 [G2 技术复审 08](I18N-01_G2_REV08_TECHNICAL_REVIEW.md)

**本文不派单。** PM 裁定 G2 PASS 并以新的 `PM_TO_QA.md` 派发后，才可开始 3A。3B 另派。

**QA 只需按本文执行。** 候选、环境、命令、矩阵和交付均以本文为准。只有下表所列章节需要打开旧附录，旧附录的其余内容（旧候选、旧数字、旧报告名、旧判定说明）一律不用。

| 旧附录（固定版本） | 只用这些章节 |
| --- | --- |
| [附录 04 @634e71a](https://github.com/zyyu1/personal-workspace/blob/634e71af79587b9cdfa62b1baf48ad613cd736fe/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md) | §4 第 1 至 5 条 |
| [附录 05 @634e71a](https://github.com/zyyu1/personal-workspace/blob/634e71af79587b9cdfa62b1baf48ad613cd736fe/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_05.md) | §5 的 S1、S2、S3、P2 四节 |
| [附录 06 @b399135](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_06.md) | §6.2 的 N1 至 N11 |

[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值没有改变，与任何文字冲突时以它为准。本次仍是**完整 3A**，不因前次通过而缩减。

## 1. 固定候选

| 项目 | 值 |
| --- | --- |
| PR / Issue | [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`；[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) |
| 唯一候选 | `94da9cda913b1f66941adf2464fd6c12a5009c50` |
| tree | `d772ab606095ce7c361d2c4922b9da2baabaef1c` |
| 直接父 | `f6da7f9db6e2a9b1cca56b235030c23366a1be0a` |
| 合并基线 | `cec428511eec1060f838feece68f8c32cc83e74d` |
| 上次完整 3A 的候选（作废） | `9204b671be80e4fd56c8e2bc817ce3f198add2b4` |

提交链共 15 个，均为单父、作者 `yu ziyi`。自合并基线累计净差 62 个文件。

| 阶段 | 提交 | 文件数 |
| --- | --- | --- |
| 初版 | `93f9e8958c5591c8cd8d96c744f299fb0db200dd` | 19 |
| | `8f7fddc4a645503c6887a73e820d41256ce3d7aa` | 12 |
| | `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77` | 37 |
| | `5439bfe6ea81133b56ed14d05506d6cdcc93b985` | 1 |
| 首轮返工 | `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` | 5 |
| 五项 P2 返修 | `cd289790643fd037614f04059839dc2657e37ea4` | 12 |
| S1–S3 | `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24` | 5 |
| | `c768c927e55f297127a693133c137a417d110b97` | 1 |
| | `db24d17f510339c566b225f6e2b42a3c00204261` | 1 |
| 返修 02 | `f4f16a6f7ae24dc80091fa34d9a47bfca021e82d` | 12 |
| | `669499d528dd4f0865a382608621704e8817fe11` | 11 |
| | `c15090b678a07fe6bc9ff23f109dd3ab52189832` | 1 |
| | `9204b671be80e4fd56c8e2bc817ce3f198add2b4` | 2 |
| **返修 03** | `f6da7f9db6e2a9b1cca56b235030c23366a1be0a` | 8 |
| **返修 04** | `94da9cda913b1f66941adf2464fd6c12a5009c50` | 8 |

上次 3A 之后的增量（`9204b67` 至候选）合计 13 个已有文件，+272 / −17。

**开工、验证完成和交付前各核对一次：** 实时 PR 状态、`git ls-remote origin refs/pull/22/head refs/heads/i18n-01`、本地 `git rev-parse HEAD` 与 `HEAD^{tree}`、工作区干净。不得使用 PR 合成的 merge SHA。

## 2. 3A 环境

沿用 Claude 云会话。是否由 Claude 担任 QA 由 PM 派单写明。

| 项目 | 要求 |
| --- | --- |
| 独立性 | 全新会话、全新克隆。不读取或沿用 PM、Design、Execution 或旧 QA 的工作区、产物、浏览器配置和结论。仓库内旧报告只作对照 |
| Node | 自带 Node 24（`/opt/node24`）。先设好路径，并在**每条**命令日志中记录 `node --version`。默认的 Node 22 会使三项 ZIP 测试失败，不得使用 |
| Chromium | 自带 `/opt/pw-browsers/chromium`。以普通用户运行，**沙箱保持开启**，不得照抄 CI 的 `--no-sandbox` |
| 网络 | `npm ci` 只访问 `registry.npmjs.org`，以锁文件为准。不装系统包，不下载浏览器，不增改依赖 |
| 目录 | 依赖、构建、浏览器配置、探针和日志可写，探针与日志放在候选仓库之外 |
| 交付 | 报告分支、PR 与 Issue 评论、`QA_TO_PM.md` 有写入途径 |

**开工自查一次。** 全部符合就直接继续，不另行等待。任一项不符合则 STOP，不换用其他环境。记录系统、CPU、内存、时区、Node、npm、Chromium 版本和沙箱证据。CI 为 Node 24.24.0 / npm 11.21.3，版本不同须说明。

## 3. 静态检查与 CI

1. 核对 §1 的提交链、文件数、作者和模式。
2. 返修 03 的 8 个文件与[附录 12](EXECUTION_AUTHORIZATION_ADDENDUM_12.md) §2 一致，返修 04 的 8 个文件与[附录 13](EXECUTION_AUTHORIZATION_ADDENDUM_13.md) §2 一致。两次都没有删改已有测试。
3. 与合并基线比较：
   - 原 12 个测试文件逐一同 blob。
   - `package.json`、锁文件、构建配置、`module-009-ci.yml` 和 `src/data/**` 无差异。
   - 无 schema、迁移或种子改动。
   - workflow 只新增 `i18n-01-ci.yml`。`setupTests.ts` 与 smoke 只有英文偏好初始化。
   - 服务目录只有 `deadlineTime.ts` 与 `examDates.ts` 的显示改动。
   - `index.html` 只有标题一行改动。
4. 两份词典各 **1736** 键，键集相同、无空值、占位符对等。与 `9204b67` 相比新增 7 个语境键，旧译文只改 `typed value` 与 `reviewed` 两条。
5. 直接读取 CI 原始日志，**不得重跑**。历史失败保留，后来的成功不能抵消。

| 候选 | run / job | 结果 |
| --- | --- | --- |
| `5439bfe` | 51604926292 / 159502590909 | 252/252 |
| `cd95f29` 第 1 次 | 52572429917 / 162667741261 | **失败 257/258** |
| `cd95f29` 第 2 次 | 52572429917 / 162678532026 | 258/258 |
| `cd28979` | 52663157818 / 162976258972 | 284/284 |
| `48d20ba` | 52748905399 / 163260584839 | 305/305 |
| `c768c92` | 52801456906 / 163439717048 | **失败 311/312** |
| `db24d17` | 52884982381 / 163722735609 | 317/317 |
| `c15090b` | 53182749335 / 164689995380 | 436/436 |
| `9204b67` | 53186494183 / 164701842572 | 442/442 |
| `f6da7f9` | 53205246716 / 164761320175 | 452/452 |
| **`94da9cd`** | [**53220584865 / 164809989601**](https://github.com/zyyu1/personal-workspace/actions/runs/53220584865/job/164809989601) | **469/469** |

当前候选预期：`pull_request`、attempt 1，Tested HEAD 为候选，全部步骤成功。14 个文件，其中 i18n 126 项、返修 127 项、StudyLearning 24 项。lint 0 错误 / 12 警告，smoke 30 项 0 失败。同一 SHA 的 `Module 009 CI` run 53220584868 为 skipped，不计为成功。

开发证据[返修 03](https://github.com/zyyu1/personal-workspace/blob/98a5a03434c5278321b2aa3ca5fdabe9debc6c5c/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex)、[返修 04](https://github.com/zyyu1/personal-workspace/blob/66d82c1fe7519a1aad4be9278fe53c2315fe8245/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_04_DEVELOPER_EVIDENCE.tex) 只作对照，不能抵扣验证。

## 4. 命令

按顺序串行执行，互不重叠，保存原始输出、耗时和退出码。首轮结果就是最终结果，不追加轮次。

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm test -- --run
# 下一条预定连续五轮
npx vitest run src/features/study/StudyLearning.test.tsx
# 下一条预定一次
npx vitest run src/i18n/i18n.test.tsx src/i18n/stage3a-remediation.test.tsx
git diff --check cec428511eec1060f838feece68f8c32cc83e74d..94da9cda913b1f66941adf2464fd6c12a5009c50
git diff --check 9204b671be80e4fd56c8e2bc817ce3f198add2b4..94da9cda913b1f66941adf2464fd6c12a5009c50
git diff --check
```

预期全套 469/469，两个 I18N 文件合计 253/253。另对本次构建原样运行一次 `tools/ci/module-009-browser-smoke.mjs`，预期 30 项 0 失败。

**体积：** 从 `dist/index.html` 取入口与 modulepreload 的 JS，去重后逐个列原始字节、gzip 工具与字节。Vite 显示值预期 123.34 + 59.83 + 3.96 + 1.32 + 0.60 = **189.05 kB**。对照值为 133.66（基线）、183.43（DEC-14）、184.59（DEC-21）、188.93（`9204b67`）。只如实报告，是否接受留给 G4。

## 5. 冻结矩阵

20 行全部计入分母，每行独立写预期、步骤、实际、证据和 PASS / PARTIAL / FAIL / NOT VERIFIED。旧 3A 的结果不能沿用。第 1 至 17、20 行在真实 Chromium 中以 1440×900、1024×768、390×844、DPR 1、中英双语取证，并区分静态、自动化、云端浏览器和合成夹具。

| 行 | 必验内容 |
| --- | --- |
| 1 | 空存储首访为中文，`html lang` 为 `zh-CN` |
| 2 | 每个路由和详情都有具名切换器，可用键盘操作，切换后焦点、选中态和节点保持。含 S1 |
| 3 | 不刷新切英文再切回，全部可见文字即时更新，含已显示的提示。含 S2、N1 |
| 4 | 重载保留选择，非法值回退中文，存储异常时仍可用 |
| 5 | 逐路由核对导航、标题、页签、按钮、表单标签和占位符。含 N3、N4、N5、N8、N9、N12、N15、N16 |
| 6 | 空态、警告、校验和错误双语。含 N1、N2、N9 |
| 7 | `aria-label`、`title`、地标和读屏文字随语言切换。第 5 至 7 行跨模块抽样至少 40 条中文，列位置、原文、译文、用词和截断 |
| 8 | 日历月份、星期及全部日期时间随语言显示。含 N7、N14。旧版课程记录见 §7 |
| 9 | 双语下未知和仅日期的考试不出现时刻；exact 保留当地时间、IANA 时区和同一时刻；覆盖夏令时缺口与重叠 |
| 10 | 用户输入、演示数据、网址、文件名、IANA、任务与计时标题保持原值。含 N8、N10 的同名反例。切换语言前后均核对 |
| 11 | 切换前后 IndexedDB 内容、schemaVersion、迁移和备份数不变。含 N11 |
| 12 | 各 1736 键、非空、参数对等、零回退，中文扫描无漏译。含 S3、P2、N3 |
| 13 | 原 12 个测试文件同 blob 且全部通过；i18n 126 项、返修 127 项、StudyLearning 五轮各 24 项 |
| 14 | 三尺寸中文控件不截断、不溢出。含 N6、N13 |
| 15 | 双语计时、任务、Tab 循环、单次 Escape 和原节点归焦 |
| 16 | 依赖零新增，体积如实报告 |
| 17 | 候选上 typecheck、lint 0 错误、build、测试、diff-check、真实浏览器 smoke 与 CI 均通过 |
| 18 | **3A 必填 NOT VERIFIED** |
| 19 | **3A 必填 NOT VERIFIED**，保留 A11Y-SR-1 |
| 20 | 双语完成 007 概览与导入、008 进度与习题、009 考试与往年试卷，含日历确认警告 |

**最低路由覆盖 28 个。** P = `/research/projects/adaptive-agents`，E = `P/experiments/exp-evaluation`，C = `/study/courses/offering-system-theory-ws26`。

- `/research/venues/venue-atlas/opportunities/opp-atlas-main`、`/research/submissions/submission-atlas-draft`
- `P/overview`、`P/literature`、`P/tasks`、`P/experiments`、`E`
- `E?tab=runs`、`E/runs/run-baseline`、`E?tab=results`、`E?tab=artifacts`、`E?tab=notes`、`E/compare?runs=run-baseline,run-reflection`
- `P/files`、`P/timeline`、`P/submissions`、`/research/projects/empty-project/overview`
- `/research/literature`、`/research/venues`、`/resources`、`/calendar`、`/tasks`、`/study/courses`
- `C/overview`、`C/materials`、`C/progress`、`C/exercises`、`C/exams`

此外须查动态状态、弹窗、错误页，以及**输入框里的值**。自动扫描不读输入框的值。

## 6. 专项复验

### 6.1 沿用的专项，全部重做

| 专项 | 固定章节 | 本次只作下列替换 |
| --- | --- | --- |
| 键盘与退出、即时反馈、渲染、时序、译词与扫描 | 附录 04 §4 第 1 至 5 条 | 候选改为 §1。“日程、复盘”即现在的“日程”“回顾”。时序仍为 Progress 120 轮、Exams 60 轮 |
| 日历返回 | 附录 05 §5 S1 | 若执行日已在 2027 年 2 月，按该节改用 3 月条目 |
| 复制提示归属 | 附录 05 §5 S2 | 无 |
| 中文扫描器 | 附录 05 §5 S3 | 无 |
| 换位后四属性 | 附录 05 §5 P2 | 48 个观察点照做，仓外一次性副本改为基于本候选 |
| 返修 02 的 N1 至 N11 | 附录 06 §6.2 | 候选改为 §1。“本次生产构建”指本候选的构建。其余原样执行 |

快速离页、已知日历来源的投稿返回取不到证据时保持 NOT VERIFIED。

### 6.2 返修 03 与返修 04 的真实浏览器复验

两次返修都还没有独立 QA 证据。除注明合成外，都在真实 Chromium 中操作本次生产构建，按中文 → 英文 → 中文核对。英文须与表中原文一致，包括大小写。涉及选择的项目另核对存储值。

**N12 · 返修 03 的三处译词。**

| 位置 | 中文 | 英文 | 反例（不得改变） |
| --- | --- | --- | --- |
| `/research/venues?opportunity=opp-atlas-main` 的摘要注册截止状态（合成时钟） | 已过期 | `Passed` | 考试录入表单的结果选项仍为“通过” |
| `P/submissions?view=deadlines` 的摘要注册截止状态（合成时钟） | 已过期 | `passed` | 同上 |
| `P/submissions?target=target-jas-rolling` 的投稿要求选项，选中后存储为 `needs-review` | 需要复核 | `Needs review` | `C/progress` 的掌握程度仍为“需要复习” |
| 先在上一页点“关联演示草稿”，再开 `/resources?resourceId=resource-run-report`，看“关联内容”的关联类型 | 投稿目标 | `target` | 运行详情的指标方向仍为“目标值” |

时钟设为 `2027-02-20`，报告中注明合成。同一时刻全文截止尚未过期，机会详情显示“即将到期”，截止日期视图显示“即将到来”，两种叫法均可接受。真实时间未过 2027-02-15 12:59（柏林）时，另记录默认时钟下的状态。关联类型有两处代码，带跳转地址的一处目前没有数据可走到，记为未触发，不算缺陷。

**N13 · 任务筛选栏与占位文字。** `/tasks` 与 `P/tasks`，中英双语，宽 1440、1280、1024、768、390、375，任务详情关闭和打开（`?task=t1`），共 48 个状态。逐控件记录：

- 当前文字和最长选项的实际宽度与所需宽度，不截断。
- 主区不因筛选栏产生横向溢出。
- 1280 宽及以上，控件不被详情面板遮住。1280 以下详情是覆盖式抽屉，规则与合并基线相同，不计遮挡。
- 768 宽及以上控件高度不低于 42 px。390 与 375 的布局与 `9204b67` 相同，可用该 SHA 的仓外构建对照。

另打开 `E?tab=runs&run=run-baseline`，在 1440 与 1024 宽核对占位文字“参数值”完整显示。第 14 行仍只按 1440、1024、390 判定，其余宽度作为补充。

**N14 · 修订历史时间。** `/research/venues?opportunity=opp-atlas-main` 的修订历史，两种语言都显示 `2027-02-28 23:59:00` 这种以空格分隔的时刻，不含 `T`，保留 `AoE` 和备注，不换算时区。存储的 `originalLocalDatetime` 仍含 `T`。

**N15 · 标签页标题。** 28 个路由的 `document.title` 均为 `Personal Workspace`。它是产品名，不随语言变化属预期。

**N16 · 返修 04 的四类译词。** 共 12 个显示位置。

| 类别 | 显示位置 | 中文 | 英文 |
| --- | --- | --- | --- |
| 运行状态 | `E?tab=overview` 的最近运行；`E?tab=runs` 的表格（1440）和卡片（390）；`E/runs/run-failed-record` 的状态选项。对象均为 `Interrupted local evaluation` | 失败 | `Failed` |
| 阅读状态 | `P/overview` 最近文献中的 Reflexion 论文，以及从该处打开的论文详情 | 已读 | `reviewed` |
| 资料分类 | `C/overview` 的分类计数；`C/materials` 的分类下拉框；课程页签（未启用） | 笔记 | `Notes` |
| 考试结果 | `C/exams` 中结果为未通过的应考记录：考试详情、“练习与历史”的本学期记录、往期记录 | 未通过 | `failed` |

- **存储值：** 运行仍为 `failed`，资料改选后为 `notes`，应考记录为 `failed`。
- **同一事物叫法一致：** 失败运行在 `E/compare?runs=run-baseline,run-failed-record` 为“失败”；Reflexion 论文在 `P/literature` 为“已读”；导入向导的同一分类为“笔记”。
- **反例：** 考试结果录入选项仍为“未通过”；投稿要求选项仍为“需要复核”；考试和习题表单的备注栏仍为“备注”；实验详情页签仍为“备注”。
- **夹具：** 本学期应考记录通过页面录入。往期记录没有页面入口，在全新配置中用合成数据补一个同课程的往期学期、考核和应考记录，并注明合成。

### 6.3 上次探针更正，直接采用

以下是上次 3A 的探针错误，不是产品问题：

- 非 ZIP 文件的实际提示为“ZIP 预检未通过：找不到 ZIP 目录结尾，文件可能不完整”。
- 新增本地文件存的是 `1 KB` 这类文字，按原样显示。“n 字节”用存为 `n bytes` 的条目核对。
- S1 等面板可见后再按键。键盘退出须等投稿列表加载完再取焦点，标题约在 0.03 至 0.64 秒后获焦。
- 时序记录器须在页面脚本之前装好，否则没有时钟数据。
- 手机宽度下，测量所需宽度的副本可能被样式隐藏，须单独设为可见。
- 占位文字的计算宽度若只差几像素，以截图中的文字是否完整为准。

探针出错时保留首次记录，更正后完整重跑该探针，并写明更正内容。不得放宽判据。

## 7. 已知限制与判定

下列事项已获授权不做，或已登记另行处理。单独出现不算本次新增缺陷，但须如实记录：

- **旧版课程记录的考试时间原文（DEC-27=A）。** 第 8 行仍按冻结判据独立判定，不因已接受而改判 PASS。若**仅因此项**不给 PASS，须明确写出。演示数据中没有此类记录，页面上看不到时写明证据来自源码。
- **REQ-006、REQ-007、O-4：** 数据集名称无法修改、日历投稿日期早一天、已存的任务与计时标题为英文。均不计入 20 行，已复现过，不要求重做。
- **复审 07 §4 中未做的用词建议：** 导入结果“部分”；“不再投递”与“不再考虑”；“需复查”与“需要复核”；阅读状态“阅读”。同类的还有未过期截止日期的“即将到期”与“即将到来”。
- 768 宽会议浏览的主区横向溢出，不在第 14 行的宽度内。
- 英文占位文字 `parameter key`、`typed value` 在 1440 与 1024 宽被截断，合并基线相同。
- 390 宽研究成果下拉框中的英文演示标题略被截断。
- 空项目“还没有可恢复的工作状态”下方的英文句子，是演示项目数据。
- 原生日期输入框的格式由浏览器语言决定。
- 浏览器自己生成的异常文本保留原文，外层为中文。
- 未合并的旧构建若在某个浏览器存过“未知”，会原样显示。全新配置不应出现。

**STOP：** 候选或任务漂移；环境或独立性不符；关键证据无法取得；无法证明构建来自候选。**产品缺陷不是 STOP**：记录严重度和最小复现，继续完成其余项目。不修代码，不补键，不调长等待，不向 `i18n-01` 推送，不重跑远端 CI。

## 8. 3A 交付

1. 在 `i18n-01-run-reports` 以作者 `yu ziyi` 普通提交新增 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex`，不覆盖旧报告。须含 20 行逐行结论、N1 至 N16、S1、S2、S3、P2、缺陷、未验证项、首次异常与探针更正，以及全部 `dist` 文件的路径、字节与 SHA-256 清单。
2. PR #22 结论评论与 Issue #21 简评各一条。
3. `docs/bus/QA_TO_PM.md` 按派单的 seq、re 和 task_id 回报，DONE 或 STOP，随后停止。

报告和两处评论都须写明：**“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。** 原始日志和 QA 会话保留到最终 G3。

## 9. 3B · Windows 真机，另行授权

PM 审核 3A、用户环境就绪并另发新单后才可开始。候选、tree 与 §1 相同，遵守[治理 §9](../../governance/PWS_FILE_BUS_WORKFLOW.md)。

- **环境：** 全新 Chrome Guest、仓库 localhost、合成数据。区分 `[HOST-AGENT]` 与 `[HOST-OPERATOR]`。不碰个人文件、账户、凭据和其他应用。不自动关闭 WSL，不改系统设置。结束或阻塞时关闭本次 Guest 与预览。
- **构建：** 用本机独立干净构建，或经 PM 核准使用 3A 的 `dist`。后者须与 3A 清单逐文件一致，只在回环地址提供，无法证实即 STOP。
- **第 18 行：** 1440、1024、390，双语走查全部路由。复核附录 04 §4 第 1、4 条的键盘与归焦，附录 05 §5 的 S1 往返与 S2 换选复制，附录 06 §6.2 的 N1、N5、N6、N7，以及本文 N12、N13、N15、N16。
- **原生选择器：** 实测打开、取消、选择测试文件与文件夹。取消选择文件夹时预期显示“已取消选择。”，该句尚未在真实选择器上验证。
- **第 19 行：** 用已授权的读屏能力或用户协助，记录实际听到的语言切换、地标、标签、按钮、警告和焦点。听不到就保持 NOT VERIFIED，不得用属性或截图推定。
- **报告：** `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_94da9cd.tex`，引用同一候选的 3A 报告提交，按 20 行并列两段证据。

两段证据在同一 SHA 上汇合后，PM 才可组织 G4。候选一旦变化，本附录失效，须重走 G2 并重新锚定。
