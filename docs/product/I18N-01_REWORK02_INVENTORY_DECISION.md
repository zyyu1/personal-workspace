# I18N-01 · 返修 02 同类缺键清点与 DEC-24=A

PM · 2027-01-01 · **已决定：DEC-24=A。** 用户 2027-01-01 19:12:16 CET 原话：“A：11 项全修，同类漏译直接修（推荐）”。执行以[附录 10](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_10.md) 与 `PM_TO_EXECUTION` seq28 为准。以下保留清点结果与呈报时的选项。

## 1. 为什么停下

Execution seq14 STOP @acc4e97ee1bbfb621134e722554cd3e10aecee95：清点源码时发现 6 句方案未列出、但用户能看到的 ZIP 拒绝原因。按方案 §6.4 第 5 条必须先回报。[证据](https://github.com/zyyu1/personal-workspace/blob/cb2ece5cf7720ef5a304c41def43d2bd9451e51e/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE.tex) @cb2ece5cf7720ef5a304c41def43d2bd9451e51e。候选 `db24d17f510339c566b225f6e2b42a3c00204261` 未改动，0 / 22 个文件，无新 CI。

停止处理正确。PM 已在候选源码核对，六句属实，是方案清点的遗漏。

## 2. 一次性补查

PM 对 `db24d17` 做了仓外静态清点，未安装依赖，未运行产品测试。

| 检查 | 方法 | 结果 |
| --- | --- | --- |
| 文案字面量 | 语法树列出全部多词字面量，减去词典、句式和方案已列项，逐条查看 | 只多出 A 组六句和 B 组第 1 项 |
| 枚举与标签 | 解析全部 `td()` 调用的取值（类型、映射表、转换函数、数据来源） | 方案的 38 个枚举无漏项。另见 5 个只差大小写或连字符的写法（如 `Under Review` / `under review`），对应状态没有入口产生，无须加键 |
| 原样输出 | 列出界面上不经过翻译函数的全部表达式，挑出应用自己写入的值 | 多出 B 组第 2 至 5 项 |

### A 组 · ZIP 拒绝原因（6 键）

属 DEC-20 已批准的同类缺键。位置为 `zipManifestService.ts` 第 23–28 行，经 `MaterialImportWizard.tsx` 显示。

| 英文原值 | 中文 |
| --- | --- |
| `Encrypted entries are not supported` | 不支持加密的条目 |
| `Links and special files are not allowed` | 不允许链接和特殊文件 |
| `Entry exceeds the single-file limit` | 条目超过单个文件大小上限 |
| `Compression ratio exceeds the safety limit` | 压缩比超过安全上限 |
| `Compression method is not supported` | 不支持该压缩方式 |
| `Filename encoding could not be decoded safely` | 无法安全识别文件名编码 |

### B 组 · 应用写入后原样显示的标签（5 键，本次新发现）

与 O-1 同类，但不在 DEC-20 或 DEC-23 点名的范围内。

| # | 英文原值 | 中文 | 出现位置 | 只在何时翻译 |
| --- | --- | --- | --- | --- |
| 1 | `Receipt missing; not externally verified.` | 尚无回执，未经外部核实。 | 登记实际投稿后的“状态历史”，`SubmissionInspector.tsx:39` | 事件来源为 `user-reported` 且逐字相同 |
| 2 | `Current user` | 当前用户 | 同上 | 同上 |
| 3 | `external link` | 外部链接 | 资料详情的标签，`ResourceInspector.tsx:60` | 标签逐字相同 |
| 4 | `user-selected` | 用户选择 | 同上 | 同上 |
| 5 | `course-material` | 课程资料 | 同上 | 同上 |

两个文件都已在 22 个文件的白名单内。只改显示，不改服务和已存数据。

**仍不处理：** 应用写入任务的阶段名（如 `Course materials`、`Paper writing`）与任务标题同属 O-4 的已存任务数据，维持已知限制。

静态清点不能证明运行时绝无遗漏，所以下面同时建议放宽停止规则。

## 3. 请用户决定 · DEC-24

- **A（推荐）：A、B 两组全部并入，并改停止规则。** 以后执行中再发现同类漏译，只要在这 22 个文件内、只加词典或改显示，就直接修好并写进报告，由 G2 复审，不再停下询问。
- B：只补 A 组六句，停止规则同样放宽，B 组登记为已知限制。新 3A 很可能在“登记投稿”流程中再次看到 B 组第 1、2 项。

两个选项都不改冻结的 20 行、原有测试、依赖、服务和已存数据，也不增加文件。

**仍须停下的情况：** 需要第 23 个文件；需要改服务行为、数据、依赖、冻结标准或已有断言；候选漂移；测试或首次 CI 失败且原因不明。

## 4. 获批后的执行安排

- PM 发布附录 10 与 `PM_TO_EXECUTION` seq28。词典预计由各 1613 键增至各 1726 键（选 B 为 1721）。键数只作参考，不再是停止条件。
- **沿用原执行窗口继续，不新开。** 该窗口的环境资格、起点基线 317/317、清点脚本和 ZIP 样例都可复用，不必重做。原会话无法恢复时才新开一个。
- 回归增加 R18：A 组六句与 B 组各项在中文下显示上表中文，英文与现状逐字相同，同名的用户内容不翻译，已存值不变。
