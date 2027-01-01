# I18N-01 · 独立 QA 计划附录 06 · 重锚至 9204b67

Design · 2027-01-01 · `I18N-01-3A-REWORK-02-G2` · 依据 DEC-22=A、DEC-25=A 与 [G2 技术复审 06](I18N-01_G2_REV06_TECHNICAL_REVIEW.md)

**本文不派单。** PM 裁定 G2 PASS 并以新的 `PM_TO_QA.md` 派发后，才可开始 3A。3B 另派。

**QA 只需按本文执行。** 候选、环境、命令、矩阵和交付均以本文为准。需要旧附录的步骤时，本文写明固定版本和具体章节；旧附录的其余内容（旧候选、旧数字、旧报告名、旧环境要求）一律不用。

- 附录 04 固定版本：[QA_PLAN_ADDENDUM_04.md @634e71a](https://github.com/zyyu1/personal-workspace/blob/634e71af79587b9cdfa62b1baf48ad613cd736fe/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md)，只用 **§4 第 1 至 5 条**。
- 附录 05 固定版本：[QA_PLAN_ADDENDUM_05.md @634e71a](https://github.com/zyyu1/personal-workspace/blob/634e71af79587b9cdfa62b1baf48ad613cd736fe/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_05.md)，只用 **§5 的 S1、S2、S3、P2 四节**。

[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值没有改变，与任何文字冲突时以它为准。

## 1. 固定候选

| 项目 | 值 |
| --- | --- |
| PR / Issue | [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`；[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) |
| 唯一候选 | `9204b671be80e4fd56c8e2bc817ce3f198add2b4` |
| tree | `918e713b3f9d501d61e26ff79a34e27a767f2031` |
| 直接父 | `c15090b678a07fe6bc9ff23f109dd3ab52189832` |
| 合并基线 | `cec428511eec1060f838feece68f8c32cc83e74d` |
| 上次完整 3A 的候选（作废） | `db24d17f510339c566b225f6e2b42a3c00204261` |

提交链共 13 个，均为单父、作者 `yu ziyi`。自合并基线累计净差 62 个文件。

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
| **返修 02** | `f4f16a6f7ae24dc80091fa34d9a47bfca021e82d` | 12 |
| | `669499d528dd4f0865a382608621704e8817fe11` | 11 |
| | `c15090b678a07fe6bc9ff23f109dd3ab52189832` | 1 |
| | `9204b671be80e4fd56c8e2bc817ce3f198add2b4` | 2 |

返修 02 合计只改 22 个已有文件（+1305 / −62）。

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
2. 返修 02 的 22 个文件与执行授权附录 [08](EXECUTION_AUTHORIZATION_ADDENDUM_08.md)、[09](EXECUTION_AUTHORIZATION_ADDENDUM_09.md)、[10](EXECUTION_AUTHORIZATION_ADDENDUM_10.md)、[11](EXECUTION_AUTHORIZATION_ADDENDUM_11.md) 一致。修法见[返修方案 02](I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md)。
3. 与合并基线比较：
   - 原 12 个测试文件逐一同 blob。
   - `package.json`、锁文件、构建配置、`module-009-ci.yml` 和 `src/data/**` 无差异。
   - 无 schema、迁移或种子改动。
   - workflow 只新增 `i18n-01-ci.yml`。`setupTests.ts` 与 smoke 只有英文偏好初始化。
   - 服务目录只有 `deadlineTime.ts` 与 `examDates.ts` 的显示改动。
4. 两份词典各 **1729** 键，键集相同、无空值、占位符对等。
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
| **`9204b67`** | [**53186494183 / 164701842572**](https://github.com/zyyu1/personal-workspace/actions/runs/53186494183/job/164701842572) | **442/442** |

当前候选预期：`pull_request`、attempt 1，Tested HEAD 为候选，全部步骤成功。14 个文件，其中 i18n 126 项、返修 100 项、StudyLearning 24 项。lint 0 错误 / 12 警告，smoke 30 项 0 失败。同一 SHA 的 `Module 009 CI` run 53186494134 为 skipped，不计为成功。

开发证据 [02](https://github.com/zyyu1/personal-workspace/blob/b7e39c17a1327275fb016b387a6dd71f9877d498/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_02.tex)、[03](https://github.com/zyyu1/personal-workspace/blob/20c206141ed5efc56c0018cfbae9b1193776c652/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_03.tex) 只作对照，不能抵扣验证。

## 4. 命令

按顺序串行执行，保存原始输出、耗时和退出码。首轮结果就是最终结果，不追加轮次。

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
git diff --check cec428511eec1060f838feece68f8c32cc83e74d..9204b671be80e4fd56c8e2bc817ce3f198add2b4
git diff --check db24d17f510339c566b225f6e2b42a3c00204261..9204b671be80e4fd56c8e2bc817ce3f198add2b4
git diff --check
```

另对本次构建原样运行一次 `tools/ci/module-009-browser-smoke.mjs`，预期 30 项 0 失败。

**体积：** 从 `dist/index.html` 取入口与 modulepreload 的 JS，去重后逐个列原始字节、gzip 工具与字节。Vite 显示值预期 123.34 + 59.71 + 3.96 + 1.32 + 0.60 = **188.93 kB**。对照值为 133.66（基线）、183.43（DEC-14）、184.59（DEC-21）。只如实报告，是否接受留给 G4。

## 5. 冻结矩阵

20 行全部计入分母，每行独立写预期、步骤、实际、证据和 PASS / PARTIAL / FAIL / NOT VERIFIED。旧 3A 的结果不能沿用。第 1 至 17、20 行在真实 Chromium 中以 1440×900、1024×768、390×844、DPR 1、中英双语取证，并区分静态、自动化、云端浏览器和合成夹具。

| 行 | 必验内容 |
| --- | --- |
| 1 | 空存储首访为中文，`html lang` 为 `zh-CN` |
| 2 | 每个路由和详情都有具名切换器，可用键盘操作，切换后焦点、选中态和节点保持。含 S1 |
| 3 | 不刷新切英文再切回，全部可见文字即时更新，含已显示的提示。含 S2、N1 |
| 4 | 重载保留选择，非法值回退中文，存储异常时仍可用 |
| 5 | 逐路由核对导航、标题、页签、按钮、表单标签和占位符。含 N3、N4、N5、N8、N9 |
| 6 | 空态、警告、校验和错误双语。含 N1、N2、N9 |
| 7 | `aria-label`、`title`、地标和读屏文字随语言切换。第 5 至 7 行跨模块抽样至少 40 条中文，列位置、原文、译文、用词和截断 |
| 8 | 日历月份、星期及全部日期时间随语言显示。含 N7。O-3 见 §7 |
| 9 | 双语下未知和仅日期的考试不出现时刻；exact 保留当地时间、IANA 时区和同一时刻；覆盖夏令时缺口与重叠 |
| 10 | 用户输入、演示数据、网址、文件名、IANA、任务与计时标题保持原值。含 N8、N10 的同名反例 |
| 11 | 切换前后 IndexedDB 内容、schemaVersion、迁移和备份数不变。含 N11 |
| 12 | 各 1729 键、非空、参数对等、零回退，中文扫描无漏译。含 S3、P2、N3 |
| 13 | 原 12 个测试文件同 blob 且全部通过；i18n 126 项、返修 100 项、StudyLearning 五轮各 24 项 |
| 14 | 三尺寸中文控件不截断、不溢出。含 N6 |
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

快速离页、已知日历来源的投稿返回取不到证据时保持 NOT VERIFIED。

### 6.2 返修 02 的真实浏览器复验

除注明合成外，都在真实 Chromium 中操作本次生产构建。中文为主，切英文核对原句。需要数据的项目先记录操作前的存储内容。

**N1 · 成功提示（P1-1）。** 逐项操作，先核对 IndexedDB 已写入，再核对整句提示，且不含“操作未完成”。显示后切英文再切回，数据不再变化。最后两行不写入数据，只核对提示和数据未变。

| 操作 | 入口 | 中文提示 |
| --- | --- | --- |
| 关注会议/期刊 | `/research/venues?opportunity=opp-emw-position` | 关注状态已保存在本地。 |
| 添加为目标 | 同上 | 已添加为“考虑中”的目标。未生成投稿记录。 |
| 修改准备度 | `P/submissions?target=target-jas-rolling` | 准备度已保存在本地。未生成外部投稿。 |
| 关联演示草稿 | 同上 | 已将该资料关联为候选草稿。 |
| 记录实际投稿 | 同上 | 已在本地记录你填报的投稿。尚无回执。 |
| 创建全局任务 | 同上 | 全局任务已创建，并保存在本地。 |
| 解除项目关联 | `P/files?resourceId=resource-run-log` | 已解除与本项目的关联。原始来源和其他关联均已保留。 |
| 确认修复 | 同上 | 演示位置已在本次会话中修复，仍需重新授权。 |
| 关联到…（说明） | 同上 | 正式关联服务接通后，才能在这里选择要关联的对象。 |
| 未选文件就确认修复 | 同上 | 请先选择候选文件。 |

关注状态存于 `submissions` 域的 `followed`，同时核对按钮和筛选结果。记录实际投稿时投稿数恰好加一。另打开 `E/compare?runs=run-baseline,run-legacy-cache`，五条比较提示均为中文且无失败前缀。

**N2 · 校验与错误（P2-1）。** 核对整句中文、无英文字段名、数据未写入：

- `/resources?resourceId=does-not-exist`。
- 新建实验标题为空；新建运行名称为空。
- 投稿网址填 `ftp://portal`，投稿数不变。
- 往年试卷年份 −3、满分 −1、时长 −1；练习得分 −1。
- 非 ZIP 文件；含 `../` 路径的 ZIP。
- （合成）让下一次 `IDBObjectStore.prototype.put` 抛出 `Error('IndexedDB request failed')`，分别改任务状态、新建课程。预期出现“无法保存‘任务’数据”“无法保存‘课程学习’数据”，恢复后可正常保存。

**N3 · 时间线与日历（P2-2）。** 时间线“日程”和“回顾”的三种分组、2027 年 2 月与 3 月的日历，均无应用自带英文，无 `fixed-event`、`submission-deadline`、`date`。

**N4 · 应用标签（P2-3）。** 日历事件显示“摘要注册”“长文”“补充材料”，会议名不变。课程资料来源为“全局资料库”。新建课程的学期占位符为“例如 2026/27 冬季学期”。

**N5 · 语境译词（P2-4）。** 运行比较表头为“样本”，时间线页签为“回顾”；试卷类别仍为“样卷”，学习模块仍为“复习”。

**N6 · 控件宽度（P2-5、R15）。** 双语，宽 1440、1280、1024、768、390 和 375 可用宽，`/resources`、`P/files`、`/research/venues`，面板开和关。逐控件记录实际与所需宽度、主区横向溢出、是否被面板遮住，并抽查选中最长选项。3A 的四个反例须全部消失。第 14 行仍只按 1440、1024、390 判定，其余宽度作为补充。

**N7 · 时间显示（P2-6）。** 浏览器时区分别用 Europe/Berlin 与 Asia/Shanghai：

- 运行表与运行详情的开始时间在两个时区都显示 09:00 并标 UTC，旁边的编辑框仍为 `2026-11-16T09:00`。
- 编辑框重新填写的时间按原样显示，不标 UTC。
- 观察记录和上次同步按浏览器时区显示。
- 日程页投稿节点显示 `11:59 UTC`。
- 页面上没有以 `Z` 结尾的原始时刻，存储值不变。

**N8 · 来源与关联标签（O-1、O-2）。** 新增本地资料显示“浏览器文件授权”，外部链接显示“外部网址”，ZIP 导入显示“ZIP 索引快照”。关联草稿后显示“投稿目标”。概览“近期节点”显示“摘要注册（演示）”。`GitHub`、`Zotero`、`arXiv`、`MLflow`、`Local Connector`、`Workspace Demo Storage` 保持原样。文件夹快照需要原生选择器，3A 可用合成数据并注明。

**N9 · 附录 10 的 11 项。** 用真实 ZIP 触发：加密条目、符号链接、单文件超限、压缩比超限、不支持的压缩方式、文件名编码错误，以及一个条目有两条原因（以“；”连接）。登记投稿后核对状态历史的“当前用户”“尚无回执，未经外部核实。”。核对标签“外部链接”“用户选择”“课程资料”。ZIP 由驱动注入时须注明，不代表原生选择器。

**N10 · 直接修复的四处。** 大小显示“n 字节”；投稿要求的选项“不适用”；运行详情只读“来源”框为“手动”；资料位置为“当前浏览器”，其他设备名不变。再各做一个同名反例：名为 `user-selected` 的文件、标签为 `Submission target` 的任务关联、名为 `Global Resource Library` 的 ZIP，都不得翻译。后两项可用合成数据。

**N11 · 双语写入一致。** 用两个全新配置，一个全程中文，一个全程英文，按相同顺序、相同输入各做一遍下列操作，然后导出全部 IndexedDB 记录比对。

- **运行：** 新建运行；在**没有数据集**的运行中填写版本；另一条填写划分；填写指标名、数值、单位和协议；添加观察；改状态。数据集名称在两种语言下都必须为 `Unknown`。
- **投稿与资料：** N1 的全部写入操作；新增本地资料与外部链接。
- **任务与计时：** 改任务状态、安排某天、起止一次计时。
- **课程：** 新建课程；关联已有资料；导入同一 ZIP；新建单元、习题集、习题和作答；登记考试日期、报名与结果；新建往年试卷并保存练习。

比对前只归一化随机 ID、时间戳和由它们派生的字段，列出归一化规则。其余字段必须逐字相同，不得出现中文译文。任何差异都记录操作、域、字段和两边的值。

## 7. 已知限制与判定

下列事项已获授权不做，单独出现不算本次新增缺陷，但须如实记录：

- **O-3：** 旧版课程记录的考试时间原文、机会修订历史的原始时间。第 8 行仍由 QA 按冻结判据独立判定。若仅因 O-3 不给 PASS，须明确写出。
- **O-4：** 应用生成后已存入的任务与计时标题、阶段名仍为英文。
- 未合并的旧构建若在某个浏览器存过“未知”，会原样显示。全新配置不应出现。
- 浏览器自己生成的异常文本保留原文，外层为中文。
- 768 宽会议浏览主区横向溢出 32 px，不在第 14 行的宽度内。
- **数据集名称输入框无法修改已有名称。** 合并基线即有，见复审 06 §6 第 1 项。执行 N11 时顺带复现并记录，不计入 20 行。

**STOP：** 候选或任务漂移；环境或独立性不符；关键证据无法取得；无法证明构建来自候选。**产品缺陷不是 STOP**：记录严重度和最小复现，继续完成其余项目。不修代码，不补键，不调长等待，不向 `i18n-01` 推送，不重跑远端 CI。

## 8. 3A 交付

1. 在 `i18n-01-run-reports` 以作者 `yu ziyi` 普通提交新增 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex`，不覆盖旧报告。须含 20 行逐行结论、N1 至 N11、S1、S2、S3、P2、缺陷、未验证项、首次异常，以及全部 `dist` 文件的路径、字节与 SHA-256 清单。
2. PR #22 结论评论与 Issue #21 简评各一条。
3. `docs/bus/QA_TO_PM.md` 按派单的 seq、re 和 task_id 回报，DONE 或 STOP，随后停止。

报告和两处评论都须写明：**“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。** 原始日志和 QA 会话保留到最终 G3。

## 9. 3B · Windows 真机，另行授权

PM 审核 3A、用户环境就绪并另发新单后才可开始。候选、tree 与 §1 相同，遵守[治理 §9](../../governance/PWS_FILE_BUS_WORKFLOW.md)。

- **环境：** 全新 Chrome Guest、仓库 localhost、合成数据。区分 `[HOST-AGENT]` 与 `[HOST-OPERATOR]`。不碰个人文件、账户、凭据和其他应用。不自动关闭 WSL，不改系统设置。结束或阻塞时关闭本次 Guest 与预览。
- **构建：** 用本机独立干净构建，或经 PM 核准使用 3A 的 `dist`。后者须与 3A 清单逐文件一致，只在回环地址提供，无法证实即 STOP。
- **第 18 行：** 1440、1024、390，双语走查全部路由。复核附录 04 §4 第 1、4 条的键盘与归焦，附录 05 §5 的 S1 往返与 S2 换选复制，以及 N1、N5、N6、N7。
- **原生选择器：** 实测打开、取消、选择测试文件与文件夹。取消选择文件夹时预期显示“已取消选择。”，该句尚未在真实选择器上验证。
- **第 19 行：** 用已授权的读屏能力或用户协助，记录实际听到的语言切换、地标、标签、按钮、警告和焦点。听不到就保持 NOT VERIFIED，不得用属性或截图推定。
- **报告：** `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_9204b67.tex`，引用同一候选的 3A 报告提交，按 20 行并列两段证据。

两段证据在同一 SHA 上汇合后，PM 才可组织 G4。候选一旦变化，本附录失效，须重走 G2 并重新锚定。
