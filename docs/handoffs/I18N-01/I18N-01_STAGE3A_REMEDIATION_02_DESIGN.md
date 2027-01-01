# I18N-01 阶段 3A 第二轮返修技术方案

- **任务：** `I18N-01-3A-REWORK-02-DESIGN`（[PM_TO_DESIGN](../../bus/PM_TO_DESIGN.md) seq 23）
- **日期：** 2027-01-01（Europe/Berlin）
- **依据：** `DEC-20=A`、`DEC-22=A`，[PM 决定文档](../../product/I18N-01_STAGE3A_db24d17_DECISIONS.md)
- **返修起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)，`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`
- **缺陷原件：** [3A 报告](https://github.com/zyyu1/personal-workspace/blob/d4c5b3037b868e8dd5a1123e638074a44f02a38b/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex) §7
- **效力：** 技术方案，不是执行授权。PM 正式派单后才可实施。

## 1. 结论

七项缺陷都能在现有结构内修好。不需要新依赖，不改存储结构、种子、已存数据，也不改冻结的 20 行。

- **白名单 21 个已有文件**，不新增文件（§6）。
- **新增 97 个词典键**，两种语言各 1613 → 1710。另加 7 条带变量的句式，改 3 条旧句式。
- **P1-1 的修法是把成功提示移出 `tm()`。** 成功提示改为编译期检查的词典键，以后缺键会直接编译失败。
- **清点结果：** 会到达界面的缺译文案共 35 句（成功与说明 10，错误与校验 16，比较提示 9），外加 14 句内层原因和 5 种存储错误句式。确认到不了界面的列在 §3.5。
- **源码核对另外发现 38 个枚举缺键**，与 P2-2 同因，只加词典即可（§4.2）。

本方案基于对 `db24d17` 的静态阅读、语法树扫描和类型推断。CSS 数值来自仓外静态页面在 Chromium 中的测量。没有修改候选，没有运行产品测试，也没有安装产品依赖。下文行号均指 `db24d17`。

## 2. P1-1 · 成功提示带失败前缀

### 2.1 成因

`tm()` 同时处理两种含义相反的句子：服务抛出的错误，和界面写入状态的成功提示。遇到词典没有的句子，它一律加“操作未完成：”。它也不登记缺键，所以扫描器看不到。只补七条词典，下一条漏译的成功提示还会显示成失败。

### 2.2 修改

**`src/i18n/core.ts`** 增加类型，并让 `tm()` 登记缺键：

```ts
/** Notices the UI writes itself. A missing dictionary key fails to compile. */
export type NoticeKey={[K in MessageKey]:K extends `${string}{${string}`?never:K}[MessageKey]

const lookup=(message:string):string|undefined=>{
  const exact=tables[locale][message]
  if(exact!==undefined)return exact
  for(const [pattern,render] of patterns){const match=pattern.exec(message);if(match)return render(match,part)}
  return undefined
}
/** A known message or field name inside another message. Unknown technical detail stays as it is. */
const part=(text:string):string=>{const found=lookup(text);if(found===undefined)fallbacks.add(text);return found??text}

export function tm(message:string):string{
  if(locale==='en'||!message)return message
  const found=lookup(message)
  if(found!==undefined)return found
  fallbacks.add(message)
  return `操作未完成：${message}`
}
```

未知**错误**保留前缀，这是冻结行为，`i18n.test.tsx:92` 的断言原样通过。`src/i18n/index.ts` 导出 `NoticeKey` 和 §4.6 的 `formatRecorded`。

**`SubmissionInspector.tsx`**

- `message` 状态改为 `useState<NoticeKey>()`，`mutate` 的 `success` 参数类型改为 `NoticeKey`，两处 `role="status"` 改为 `t(message)`。
- 错误仍存原文，仍用 `tm(error)`。
- 删除创建任务时多余的一次 `setMessage`（`Global Task created: …`）。它随即被同一流程的成功提示覆盖，用户看不到。最终的英文提示不变。

**`ResourceInspector.tsx`**

- `ResourceMessage` 增加 `{kind:'notice';key:NoticeKey}`。关联说明、解除关联、修复成功、未选文件四句改用它，以 `t(key)` 显示。
- 预览失败的异常文本保留 `raw`，仍走 `tm()`。
- `copySafe` 里“只保留 raw”的判断改为保留 `raw` 和 `notice`。请求归属与先后规则不变，S2 语义不变。

**中性提示不再经过 `tm()`：**

- `CompareRuns.tsx:7` 的 `tm(issue.message)` 改为 `td(issue.message)`。比较提示不是失败，现在中文下同样会显示“操作未完成：Metric units differ.”。
- `MaterialImportWizard.tsx:38` 的条目原因可能是多条以 `"; "` 连接，整串查不到键。改为 `(entry.reason??'').split('; ').map(reason=>td(reason)).join(t('; '))`。英文输出逐字不变。

英文提示和服务行为均不变。本节与 §4.3、§4.6 的代码片段已在仓外副本中用 TypeScript 严格模式试编译，并以示例句子试运行。`NoticeKey` 对缺键和带参数的键都会报错。这不代替执行方的测试。

## 3. 同类文案清点

方法：用语法树列出全部 `throw`、错误与提示状态写入、`message` / `reason` 字面量，与词典和句式逐句比对，再逐条追到调用处判断能否显示。

### 3.1 成功、说明与操作提示（10 句，用 `t()` 显示）

| 英文原句（即词典键） | 中文 | 位置 |
| --- | --- | --- |
| `Follow state saved locally.` | 关注状态已保存在本地。 | SubmissionInspector:35 关注会议/期刊 |
| `Considering Target added. No Submission was created.` | 已添加为“考虑中”的目标。未生成投稿记录。 | SubmissionInspector:35 添加为目标 |
| `Demo readiness saved locally. No external submission was created.` | 准备度已保存在本地。未生成外部投稿。 | SubmissionInspector:35 修改准备度 |
| `Canonical Resource linked as a draft candidate.` | 已将该资料关联为候选草稿。 | SubmissionInspector:35 关联演示草稿 |
| `User-reported submission recorded locally. Receipt is missing.` | 已在本地记录你填报的投稿。尚无回执。 | SubmissionInspector:35 记录实际投稿 |
| `Global Task created and saved locally.` | 全局任务已创建，并保存在本地。 | SubmissionInspector:35 创建全局任务 |
| `Project link removed. Original source and other relationships were preserved.` | 已解除与本项目的关联。原始来源和其他关联均已保留。 | ResourceInspector:62 解除项目关联 |
| `Demo location repaired for this session; re-authorization is still required.` | 演示位置已在本次会话中修复，仍需重新授权。 | ResourceInspector:64 确认修复 |
| `Choose a relationship from the shared entity picker when the production relation service is connected.` | 正式关联服务接通后，才能在这里选择要关联的对象。 | ResourceInspector:59 关联到…（说明） |
| `Select a candidate file first.` | 请先选择候选文件。 | ResourceInspector:64 未选文件（校验） |

### 3.2 错误与校验（16 句，仍用 `tm()`，只加词典）

| 英文原句（即词典键） | 中文 | 位置 |
| --- | --- | --- |
| `This Resource ID does not exist or is not authorized.` | 此资料 ID 不存在或未获授权。 | ResourceCenter:20，`?resourceId=` 无效 |
| `The Resource adapter could not load this library.` | 资料适配器无法加载此资料库。 | ResourceCenter:20，存储读取失败 |
| `The literature adapter could not load this library.` | 文献适配器无法加载此文献库。 | LiteratureLibrary:23，存储读取失败 |
| `The experiment adapter could not load this project.` | 实验适配器无法加载此项目。 | ExperimentsWorkspace:19，存储读取失败 |
| `Title is required.` | 请填写实验名称。 | ExperimentDialog:7 |
| `Run label is required.` | 请填写运行名称。 | ExperimentsWorkspace:43 |
| `Could not save this Demo run.` | 无法保存这条演示运行记录。 | ExperimentsWorkspace:43，写入失败 |
| `Portal URL must use HTTP or HTTPS` | 投稿系统网址必须使用 HTTP 或 HTTPS | submissionService:64 |
| `A global timer is already active` | 已有一个计时器在运行 | timerSessionService:16，恢复计时前点击开始 |
| `No active timer` | 当前没有计时 | timerSessionService:21、22，计时已被结束的竞态 |
| `No active timer to finish` | 没有可结束的计时 | timerSessionService:25，同上 |
| `Save failed.` | 保存失败。 | ExperimentDialog:7，兜底 |
| `Link could not be registered` | 无法登记此链接 | AddResourceDialog:12，兜底 |
| `Unable to load resource capabilities` | 无法读取资料的可用操作 | PaperInspector:27，兜底 |
| `Unable to save Workspace state` | 无法保存工作区状态 | PaperInspector:28，兜底 |
| `Unable to create task` | 无法创建任务 | PaperInspector:40，兜底 |

“兜底”句只在抛出的不是 `Error` 时出现，实际极少。同类兜底句在词典中已有译文，一并补齐以保持一致。

`ResourceCenter.tsx:34` 直接输出 `error` 原文，须改为 `tm(error)`，否则加键也不生效。

### 3.3 比较提示（9 句，改用 `td()`）

| 英文原句（即词典键） | 中文 | 位置 |
| --- | --- | --- |
| `Select between 2 and 4 runs.` | 请选择 2 至 4 条运行。 | runComparisonService:6 |
| `All runs must belong to this experiment.` | 所有运行都必须属于此实验。 | :8 |
| `One or more run IDs are invalid.` | 有运行 ID 无效。 | :9 |
| `One or more runs have no recorded numeric value for this metric.` | 有运行未记录该指标的数值。 | :10 |
| `Metric units differ.` | 指标单位不同。 | :12 |
| `Evaluation splits differ.` | 评测数据划分不同。 | :13 |
| `Evaluation protocols differ.` | 评测协议不同。 | :14 |
| `Dataset versions differ.` | 数据集版本不同。 | :15 |
| `Recorded sample sizes differ; inspect results without assuming equal evidence.` | 记录的样本数不同，查看结果时不要视为同等依据。 | :16 |

九句都能到达：勾选不兼容的运行，或直接打开 `compare?runs=…` 网址。

### 3.4 带变量的句式（`patterns.ts`）

渲染函数增加第二个参数 `part`，用来翻译句中的字段名和内层原因。文件顶部加存储域中文名映射：experiments 实验、literature 文献、planning 项目计划、resources 资料、resume-contexts 继续记录、study-courses 课程学习、submissions 投稿、tasks 任务、time-entries 计时记录、timer-sessions 计时器。

| 句式 | 中文 |
| --- | --- |
| 改：`X cannot be negative` / `X must be a positive number` / `X is invalid` | `part(X)` 后接“不能为负数”“必须是正数”“无效”，中间不留空格 |
| 新：`Unable to read\|initialize\|save <域>: <原因>` | 无法读取 / 初始化 / 保存“<域名>”数据：`part(原因)` |
| 新：`Unable to back up <域> before schema migration\|seed merge: <原因>` | 更新“<域名>”数据前无法备份：`part(原因)` |
| 新：`Unable to commit <域> migration: <原因>` | 无法保存“<域名>”数据的更新：`part(原因)` |
| 新：`Unable to migrate\|merge <域> schema\|seed` | 无法更新“<域名>”数据 |
| 新：`<域> data uses unsupported schema\|seed version <n>` | “<域名>”数据来自更新的版本（<n>），当前版本无法读取 |
| 新：`ZIP preflight failed: <原因>` | ZIP 预检未通过：`part(原因)` |
| 新：`… The user aborted a request.` | 已取消选择。 |

带原因的新句式用 `s` 标志，允许原因中有换行。句式按从具体到宽泛排列，`is invalid` 等三条放最后。

内层原因与字段名（15 个键）：

- **本地数据库：** `Unable to open IndexedDB` 无法打开浏览器本地数据库；`IndexedDB upgrade is blocked by another tab` 本地数据库升级被另一个标签页占用；`IndexedDB request failed` 本地数据库请求失败；`IndexedDB transaction aborted` 本地数据库事务已中止。
- **ZIP 库：** `File format is not recognized` 文件不是可识别的 ZIP；`End of central directory not found` 找不到 ZIP 目录结尾，文件可能不完整；`End of Zip64 central directory locator not found` 找不到 Zip64 目录定位信息；`Central directory header not found` 找不到 ZIP 目录，文件可能已损坏；`Zip64 extra field not found` 缺少 Zip64 附加信息；`Split zip file` 不支持分卷 ZIP；`Encrypted central directory is not supported` 不支持目录加密的 ZIP；`Unsafe filename` 包含不安全的文件名；`Ambiguous archive` ZIP 结构有歧义，无法安全读取；`64-bit value exceeds Number.MAX_SAFE_INTEGER` ZIP 中的数值超出可处理范围。取自锁定版本 `@zip.js/zip.js` 2.25.0 中 `getEntries()` 会抛出的错误。
- **字段名：** `Duration` 时长。`Year`、`Maximum points`、`Scored points`、`Self-reported minutes` 已有键。

**保留的限制：** 浏览器自己生成的异常文本（例如配额不足）无法穷举。外层会是中文，原因保留原文，与冻结的未知错误行为一致。“用户取消选择文件夹”一句按 Chromium 的公开文案编写，未在真实选择器上验证。

### 3.5 确认到不了界面，不翻译

| 文案 | 理由 |
| --- | --- |
| `Experiment title is required`、`Run label is required`（无句号，服务层） | 对话框先校验并显示带句号的版本；新建运行的异常文本不显示 |
| `External run metadata is read-only` | 外部运行不显示编辑区，状态框禁用 |
| `Research output not found`、`Actual submission time is required` | 未选成果或未填时间时按钮禁用 |
| `Submission target not found`、`Submission opportunity requirements not found`、`Paper not found`、`Task not found`、`Research stage not found`、`Milestone not found` | ID 来自当前列表，应用没有删除这些对象的入口 |
| `Canonical Task identity belongs to a different context`、`TimeEntry requires a project context`、`Resume route must stay inside the Research Workspace` | 调用参数由应用固定生成，不会触发 |
| `Repair requires explicit confirmation`、`Preview is not available on this device` | 界面固定传确认；预览按钮用同一条件禁用 |
| `Enter a valid HTTP or HTTPS URL` | 网址框的浏览器校验先拦截；来源链接另有已译文案 |
| `Unsupported planning schema …` | 被外层“无法更新数据”替换 |
| `No migration registered …`、`No non-destructive seed merge registered …` | 现有各域没有缺少迁移函数的旧版本 |
| `Unable to replace …`、`Unable to reset …` | 只有测试调用 |
| `Workspace operation failed`、`workspace persistence failed`、`ZIP preflight failed`（无原因） | 只在抛出非 `Error` 时出现，底层均抛 `Error` |
| `Unsafe path`、`Unsafe file`、`Unsafe entry`、`Resource indexing failed` | 只存入失败清单，界面只显示数量 |
| `No safe recent context is available`、`The recent item no longer exists or is inaccessible`、`Zotero is not connected on this device.` | 返回的 `reason` 没有界面读取 |
| 枚举校验的字段名：`Milestone kind`、`Verification status (…)`、`Participation status`、`Outcome status`、`Assessment type`、`Assessment lifecycle`、`Registration status`、`Practice status` | 值来自固定下拉框，不会无效 |

## 4. P2 修改点

### 4.1 P2-1 · 校验与错误夹英文

| 3A 反例 | 修改 |
| --- | --- |
| 无效资料 ID、资料库加载失败 | `ResourceCenter.tsx` 改用 `tm(error)`，加两个键 |
| 新建实验、新建运行名称为空 | §3.2 两个键 |
| 投稿网址 `ftp://portal` | §3.2 一个键 |
| “Year 必须是正数”“Scored points 不能为负数” | §3.4 用 `part()` 翻译字段名 |
| 非 ZIP 或含非法路径的 ZIP | §3.4 句式与内层原因 |

### 4.2 P2-2 · 运行时回退与扫描缺口

**时间线三个键：** `fixed-event` 固定事件；`submission-deadline` 投稿截止日期；`date` 日期。组件的 `td()` 调用不用改。

**同因缺键（38 个，只加词典）。** 用类型推断列出传给 `td()` 的全部取值，再逐个核对能否出现：

- **运行比较：** `queued` 排队中；`running` 运行中；`selection` 选择；`ownership` 归属；`metric` 指标；`unit` 单位；`split` 划分；`protocol` 协议；`sample-size` 样本数。
- **资料详情：** `local` 本地；`github` GitHub；`course-offering` 开课记录；`learning-unit` 学习单元；`exercise-set` 习题集；`exercise-item` 习题；`course-past-paper` 往年试卷；`course material` 课程资料；`study material` 学习资料；`past paper question` 往年试卷题目；`past paper solution` 往年试卷答案；`exercise source` 习题来源；`learning evidence` 学习依据；`external reference` 外部引用；`draft candidate` 候选草稿；`supporting config` 辅助配置；`input config` 输入配置；`configuration` 配置；`evidence` 依据；`project note` 项目笔记；`reading note` 阅读笔记；`supporting note` 辅助笔记；`attachment` 附件；`source page` 来源页面；`code repository` 代码仓库；`code source` 代码来源。
- **其他：** `superseded` 已被取代；`source-verified` 已按来源核实；`Not Pursuing` 不再考虑。`superseded` 在修改过考试日期后出现；`source-verified` 在日历显示按来源核实的考试时出现；`Not Pursuing` 在目标设为不再考虑后打开其投稿记录时出现。

以下取值没有数据或入口产生，不加键：`external-dvc`、`external-aim`、`model`、`artifact`、`special-issue`、成绩来源 `none`、投稿状态 `Under Review` / `Revision Requested` / `Rebuttal` / `Rejected` 与 `externally-verified`、截止日期核实状态 `Superseded`、实验来源 `Local Files` / `External Tracker`。用户文件的扩展名作为类型显示时保持原样。

**扫描器（`i18n.test.tsx`）：**

1. 新增一组用例，打开 `${PROJECT}/timeline` 后按位置点击 `.timeline-tabs` 的第 2、3 个按钮。日程页等待 `.schedule-layout .agenda-item`，回顾页等待 `.review-table`，并依次点三个分组按钮。每个状态都执行与路由用例相同的 `languageLeaks` 与 `fallbacks` 检查。原 28 条路由不动。
2. 新增日历有数据的月份：把系统日期设为 2027-02-10 和 2027-03-10，打开 `/calendar`，等待 `.calendar-item` 后做同样检查。现在的用例使用当天月份，可能是空列表。
3. 新页面里的演示数据只在**精确位置**豁免，并且整值必须在 `fixtureData` 中：
   - `button.agenda-item > span > strong`、`.agenda-item.fixed > span > strong`、`.calendar-item h3`、`.review-table td:first-child`、`.schedule-backlog > button > strong`。
   - `.schedule-backlog > button > small` 只豁免第一个文本节点（阶段名）。其后的“截止日期不变”仍须检查。
   - 会议标题形如“`Atlas Research Conference · 摘要注册`”：只有最后一个 ` · ` 之前的部分属于 `fixtureData`，且其后不含拉丁字母时才豁免。
4. 不向 `technicalTerms` 加词，不放宽已有豁免。现有负例和掩码用例原样通过。

### 4.3 P2-3 · 应用自带标签

- **投稿标题。** `deadlineTime.ts` 增加只用于显示的函数：

  ```ts
  /** The app composes "<venue> · <event type>[ (Demo)]". Only the event type and marker are localised. */
  export function deadlineTitle(title:string){
   const at=title.lastIndexOf(' · ')
   if(at<0)return title
   const [,type,demo]=/^(.*?)( \(Demo\))?$/.exec(title.slice(at+3))!
   return `${title.slice(0,at+3)}${tx(type)}${demo?t(' (Demo)'):''}`
  }
  ```

  `GlobalCalendarPage.tsx:145` 只对 `sourceType==='submission-deadline'` 使用。`ResearchTimeline.tsx:35` 只对 `kind==='submission-deadline'` 使用。任务标题和用户内容不经过它。会议名保持原文，日历查询返回的数据不变。
- **课程资料来源。** `CourseWorkspace.tsx:47` 和 `CourseResourceInspector.tsx:14`：只有 `source.kind==='manual'` 且标签恰为 `Global Resource Library` 时用 `td()` 显示“全局资料库”。用户的文件夹名和 ZIP 名保持原样。后者没有来源时的 `resource.originKind` 也改为 `td()`。已存标签不改。
- **学期占位符。** `CourseLibrary.tsx:13` 改为 `t('Winter 2026/27')`，中文“例如 2026/27 冬季学期”，英文不变。

### 4.4 P2-4 · 按语境区分译词

使用 `td()` 已有的语境参数，键形如 `英文|语境`：

| 位置 | 调用 | 中文 |
| --- | --- | --- |
| `CompareRuns.tsx:8` 表头 | `td('Sample','run')` | 样本 |
| `ResearchTimeline.tsx:24` 页签 | `td(标签,'timeline')` | 回顾 |

`Sample` 仍译“样卷”，用于试卷类别。`Review` 仍译“复习”，用于学习模块。“路线图”“日程”没有语境键，按原规则回落到现有译文。英文词典中两个语境键的值是 `Sample` 和 `Review`。

### 4.5 P2-5 · 控件文字截断

在 `styles.css` 末尾追加，不改旧规则：

```css
/* I18N-01: toolbar controls keep their text width and wrap instead of clipping. */
@media (min-width: 768px) {
  .resource-toolbar { display: flex; flex-wrap: wrap; }
  .resource-toolbar .task-search { flex: 1 1 240px; }
  .resource-toolbar :is(select, .view-switch) { flex: 0 0 auto; max-inline-size: 100%; }
}
@media (min-width: 1280px) {
  .with-submission-inspector .venue-filters { display: flex; flex-wrap: wrap; }
  .with-submission-inspector .venue-filters .task-search { flex: 1 1 280px; }
  .with-submission-inspector .venue-filters :is(select, .filter-toggle) { flex: 0 0 auto; max-inline-size: 100%; min-block-size: 42px; }
}
.filter-toggle { white-space: nowrap; }
@media (max-width: 767px) {
  .venue-filters { grid-template-columns: minmax(0, 1fr) max-content; }
}
```

不缩短中文译文，不缩小字号。DOM 与 Tab 顺序不变。代价是宽度不足时工具栏会多一行。

静态页面测量（候选样式，Noto Sans CJK，单位 px，“实际 / 所需”）：

| 场景 | 修改前 | 修改后 |
| --- | --- | --- |
| 1440 资料中心，“任意可用状态”“任意关联对象” | 141 / 156，截断 | 156 / 156 |
| 1440 资料中心，面板打开，主区横向溢出 | 226 | 0 |
| 1440 会议浏览，面板打开，搜索占位 | 196 / 210，截断 | 222 / 210 |
| 1280 会议浏览，面板打开，“已关注” | 20 / 32，截断 | 89 / 89 |
| 375 会议浏览，“全部会议/期刊类型” | 172 / 176，截断 | 252 / 176 |
| 英文 1440 资料中心，五个下拉中四个 | 截断 | 无截断 |

双语在 1440、1280、1024、768、390、375、360 以及两个宽度的面板打开状态共 18 组，修改后均无截断、无横向溢出。静态页面每个下拉只放当前选项，数值与真实页面会有差异，以执行时在真实构建上的测量为准。

### 4.6 P2-6 · 原始时间戳

只改显示。存储值、排序、分组和时长计算都不动。

`core.ts` 增加：

```ts
/** A recorded instant keeps its recorded zone, so it matches the edit fields beside it. */
export function formatRecorded(value:string):string{
  if(Number.isNaN(Date.parse(value)))return value
  return formatDateTime(value,{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
    ...(value.endsWith('Z')?{timeZone:'UTC',timeZoneName:'short'}:{})})
}
```

| 位置 | 显示 |
| --- | --- |
| `ExperimentDetail.tsx:23` 开始 / 结束；`RunInspector.tsx:15` 开始、结束 | `formatRecorded()` |
| `ExperimentDetail.tsx:26`、`RunInspector.tsx:23` 观察时间；`RunInspector.tsx:24` 上次同步 | 已有的 `formatDateTime()` |
| `ResearchTimeline.tsx:35` 固定事件 | `HH:mm`；原值以 `Z` 结尾时加 ` UTC`；起止相同只显示一次。例：`11:59 UTC · 投稿截止日期` |

**为什么开始和结束时间标 UTC：** 同一面板的编辑框直接取原值前 16 位，显示 09:00。若上方换算成柏林时间 10:00，两处会互相矛盾。日程页按原值的日期分组，同理不换算。用户在编辑框重新填写的时间没有时区，按原样显示，不标 UTC。

编辑框的 `slice(0,16)` 不改。英文也随之本地化，例如 `Nov 16, 2026, 09:00 UTC`，这是第 8 行的要求。中文的词序由 `Intl` 决定，测试只核对日期、`09:00` 和 `UTC` 三部分。

## 5. 回归要求

先写测试，在 `db24d17` 的源码上运行并记录首次失败，再写实现。新用例只加在两个 I18N 测试文件中。**下表每项都须给出旧代码失败、新代码通过的日志。**

| 编号 | 缺陷 | 操作与断言 | 旧代码失败原因 |
| --- | --- | --- | --- |
| R1 | P1-1 | 中文下逐项执行六个投稿操作（关注、添加目标、改准备度、关联草稿、登记投稿、创建任务）。**先核对服务数据**：关注状态改变；目标恰好 +1；准备度、关联已写入；投稿恰好 +1，来源为自行填报；任务恰好 +1。再核对 `role="status"` 整句等于 §3.1 中文，且不含“操作未完成” | 带失败前缀和英文 |
| R2 | P1-1 | 中文下解除项目关联、确认修复：核对关联已移除、资料仍在；位置状态已更新。整句等于中文。再查“关联到…”说明和未选文件提示 | 同上 |
| R3 | P1-1 | R1、R2 的提示显示后切到英文，须等于原英文整句；操作不重复执行，数据计数不变 | 中文阶段先失败 |
| R4 | P1-1 | 中文打开不兼容的比较页（`run-baseline,run-legacy-cache`）：每条提示为中文，无“操作未完成”，`fallbacks` 为空 | 前缀、英文和字段键回退 |
| R5 | P1-1 | `tm('Something unexpected')` 后 `fallbacks` 含该句。旧断言原样保留 | 旧代码不登记 |
| R6 | 同类 | **静态契约。** 扫描服务与组件源码，取出 §3 方法列出的全部字面量。每句必须有键、匹配句式，或列在测试内的“到不了界面”清单。清单与 §3.5 逐条一致，清单中的句子若已不在源码中也算失败 | 列出全部缺句 |
| R7 | P2-1 | 逐个复现 §4.1 的反例并核对整句中文。`ftp://portal` 后投稿数不变。ZIP 用两份：非 ZIP 内容，和含 `../` 路径的真实 ZIP。另查“时长”“满分”字段 | 英文或夹英文 |
| R8 | 同类 | 让存储适配器写入失败一次，任务页与课程页显示的错误为中文，含“无法保存”和域名，不含 `Unable` | 显示英文 |
| R9 | 同类 | 一个条目同时有两条拒绝原因：中文以“；”连接；英文与原串逐字相同 | 中文带前缀和英文 |
| R10 | P2-2 | §4.2 的时间线与日历扫描。先查回退与漏译，再查名称 | 回退为 `fixed-event, submission-deadline, date`；日历标题漏译 |
| R11 | P2-2 | §4.2 新增枚举键逐个经 `td()` 查询，`fallbacks` 为空。再用真实页面抽查四处：本地资料详情、不再考虑的目标、改过日期的考试节点、运行状态为排队中的比较 | 每处都有回退 |
| R12 | P2-3 | 日历 2027-02 显示“摘要注册”“长文”，2027-03 显示“补充材料”，会议名不变；课程资料来源为“全局资料库”；ZIP 名恰为 `Global Resource Library` 时**不**翻译；学期占位符为中文 | 显示英文 |
| R13 | P2-4 | 比较表头为“样本”，时间线页签为“回顾”；试卷类别仍为“样卷”，学习模块仍为“复习” | 表头“样卷”、页签“复习” |
| R14 | P2-6 | 运行表、运行详情、观察记录、日程页双语显示本地化时间；任何可见文本都不匹配 `/\d{2}:\d{2}(:\d{2}(\.\d+)?)?Z\b/`；编辑框仍为 `2026-11-16T09:00`；存储值逐字不变。此正则也加入原 28 条路由的检查 | 显示原始 `…Z` |
| R15 | P2-5 | 浏览器测量，见下 | 截断或遮挡 |

**R15 的方法。** jsdom 不做布局，不能证明截断，所以不在测试文件里写假断言。执行方在仓外用 Chromium 对 `db24d17` 构建和新构建各测一遍：1440、1280、1024、390 和 375 可用宽，双语，资料中心两个路由与会议浏览，面板开和关。逐个控件记录实际宽度与所需宽度、主区横向溢出、“已关注”是否被面板遮住。旧构建须复现 3A 的四个反例，新构建须全部通过。脚本和日志不入仓，摘要写入交付报告。

**全量检查：** typecheck、lint（0 error）、build、全部测试、`git diff --check`、browser smoke。原 317 项全部保留。报告 `ResearchTimeline`、`RunInspector` 等页面改动后的原 12 个测试文件结果。

## 6. 实施边界

### 6.1 精确白名单（21 个，均为已有文件）

| # | 文件 | 用途 |
| --- | --- | --- |
| 1 | `src/i18n/core.ts` | `NoticeKey`、`tm` 登记、`formatRecorded` |
| 2 | `src/i18n/index.ts` | 导出 |
| 3 | `src/i18n/patterns.ts` | §3.4 |
| 4 | `src/i18n/locales/en.ts` | 97 个键 |
| 5 | `src/i18n/locales/zh-CN.ts` | 97 个键 |
| 6 | `src/features/research/submissions/components/SubmissionInspector.tsx` | P1-1 |
| 7 | `src/features/research/resources/components/ResourceInspector.tsx` | P1-1 |
| 8 | `src/features/research/resources/components/ResourceCenter.tsx` | P2-1 |
| 9 | `src/features/research/experiments/components/CompareRuns.tsx` | 比较提示、P2-4 |
| 10 | `src/features/study/components/MaterialImportWizard.tsx` | 多条原因 |
| 11 | `src/features/research/planning/components/ResearchTimeline.tsx` | P2-3、P2-4、P2-6 |
| 12 | `src/components/GlobalCalendarPage.tsx` | P2-3，仅标题显示 |
| 13 | `src/features/research/submissions/services/deadlineTime.ts` | 只新增 `deadlineTitle`，原两个函数不动 |
| 14 | `src/features/study/components/CourseWorkspace.tsx` | P2-3，仅第 47 行来源显示 |
| 15 | `src/features/study/components/CourseResourceInspector.tsx` | P2-3，仅第 14 行来源显示 |
| 16 | `src/features/study/components/CourseLibrary.tsx` | P2-3，仅占位符 |
| 17 | `src/features/research/experiments/components/ExperimentDetail.tsx` | P2-6 |
| 18 | `src/features/research/experiments/components/RunInspector.tsx` | P2-6 |
| 19 | `src/styles.css` | P2-5，仅在末尾追加 |
| 20 | `src/i18n/i18n.test.tsx` | R4–R6、R10、R11、R14 |
| 21 | `src/i18n/stage3a-remediation.test.tsx` | 其余行为回归 |

第 13 至 15 项在上一轮授权中曾属禁改范围，PM 须在新授权中明确放行。

### 6.2 提交顺序

从 `db24d17` 起三个普通提交，每个都能独立通过 typecheck：

1. `fix(i18n): separate notices from failures and translate reachable messages`：文件 1–10 与对应测试。
2. `fix(i18n): localize timeline, calendar, source labels and recorded times`：文件 11–18 与对应测试。
3. `fix(ui): keep toolbar labels visible`：文件 19。

三个提交做完再推送一次，由最终 SHA 触发一次自然 CI。作者 `yu ziyi`，不 amend、不强推、不 rebase。首次 CI 若失败，保留记录并停止，不得重跑取绿。

### 6.3 禁止

- 原 12 个测试文件、`src/setupTests.ts`、smoke、workflow、`package.json`、锁文件、构建配置。
- `src/data/persistence/**`、除第 13 项外的全部服务、`types.ts`、schema、迁移、种子、已存数据。
- 放宽、删除或改写已有断言；为通过扫描而增加全局豁免；跳过测试或加长等待。
- 改变日历返回、复制归属、归焦、Escape、计时器或时区计算。
- 翻译会议名、任务名等演示数据与用户内容。顺带重构，处理 §7 的事项。

### 6.4 STOP 条件

出现任一情况，保留现场并写 `status=STOP` 回 PM：

1. PR head、`i18n-01` 或 tree 与起点不符。
2. 需要改白名单以外的文件、依赖、服务行为、数据结构或冻结标准。
3. 已有断言（含原 12 个文件和 `Something unexpected` 一条）与方案冲突。
4. 某项回归在旧代码上没有失败，或失败原因与上表不符。
5. R6 找到 §3 没有列出的可达文案。先报告，不自行扩大“到不了界面”清单。
6. 新扫描发现不属于 §4 的漏译。
7. R15 在真实构建上仍有截断，且须改词、缩字号或改 DOM 才能修。
8. typecheck、lint、build、测试、smoke 或首次 CI 失败且不能归因于本轮改动。

体积按现有口径如实报告，DEC-21 未设上限。按两份词典文件估算，增量约 2.5 kB gzip，以构建结果为准。

## 7. 范围外，供 PM 决定

以下不在 3A 报告内，默认**不做**。

| # | 问题 | 说明 |
| --- | --- | --- |
| O-1 | 资料详情的位置来源仍为英文：`Browser file permission`、`External URL`、`Browser folder snapshot`、`ZIP index snapshot`；关联名 `Submission target` 同样 | 应用写入的固定标签，可在显示时处理。只涉及白名单内的 `ResourceInspector.tsx`、`ResourceCenter.tsx` 和词典。重验第 5 行时可能被提出，**建议一并批准** |
| O-2 | 概览的“近期节点”显示 `Atlas Research Conference · Abstract registration (Demo)` | 与 P2-3 的日历标题是同一事件。现有扫描器把它当演示数据豁免。修复须增加第 22 个文件 `UpcomingMilestones.tsx`。**建议一并批准** |
| O-3 | 旧版课程记录的考试时间显示原文 `2027-02-15T09:00:00+01:00`；机会修订历史显示带 `T` 的原始时间 | 前者只来自 v1 升级数据，英文原文被原 12 个测试中的断言锁定，且属考试日期真实性的记录。建议保持原样并登记 |
| O-4 | 应用生成后存入任务或计时器的标题仍为英文，如 `Prepare submission: …` | 已登记的既有限制，属已存数据，不建议本轮处理 |

若批准 O-1 或 O-2，请在执行授权中写明，并给出同样的回归要求。O-1 新增 5 个键；O-2 复用 `deadlineTitle`，只对 `kind==='submission'` 生效。

## 8. 保持 HOLD

第 18、19 行仍为 NOT VERIFIED。新 SHA 的 G2 复审和 QA 计划重锚待 PM 另派。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010 和 B3 均未放行。
