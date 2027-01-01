# I18N-01 执行授权附录 10 · 返修 02 补入 11 项并放宽同类漏译处理

PM · 2027-01-01 · Task `I18N-01-3A-REWORK-02` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-24=A`：** 用户 2027-01-01 19:12:16 CET 原话“A：11 项全修，同类漏译直接修（推荐）”。

**与前文的关系：** [附录 08](EXECUTION_AUTHORIZATION_ADDENDUM_08.md)、[附录 09](EXECUTION_AUTHORIZATION_ADDENDUM_09.md) 继续有效，本附录只补充和替换下列几点，冲突处以本附录为准。

## 1. 执行者

由提交 seq14 STOP 的**原执行窗口**继续，不新开。环境资格、起点基线 317/317、清点脚本和 ZIP 样例可直接复用，不必重做。继续前只需核对候选仍为 `db24d17f510339c566b225f6e2b42a3c00204261`、工作区干净。原会话无法恢复时停止并告知，由 PM 另行安排。

## 2. 新增 11 项

### A 组 · ZIP 拒绝原因（6 项）

来源为 `zipManifestService.ts` 第 23–28 行，该文件不改。按方案 §2.2 在 `MaterialImportWizard.tsx` 逐条显示，只加词典。

| 英文原值 | 中文 |
| --- | --- |
| `Encrypted entries are not supported` | 不支持加密的条目 |
| `Links and special files are not allowed` | 不允许链接和特殊文件 |
| `Entry exceeds the single-file limit` | 条目超过单个文件大小上限 |
| `Compression ratio exceeds the safety limit` | 压缩比超过安全上限 |
| `Compression method is not supported` | 不支持该压缩方式 |
| `Filename encoding could not be decoded safely` | 无法安全识别文件名编码 |

### B 组 · 应用写入后原样显示的标签（5 项）

| 英文原值 | 中文 | 显示位置 | 只在何时翻译 |
| --- | --- | --- | --- |
| `Receipt missing; not externally verified.` | 尚无回执，未经外部核实。 | `SubmissionInspector.tsx:39` 状态历史 | 事件来源为 `user-reported` 且逐字相同 |
| `Current user` | 当前用户 | 同上 | 同上 |
| `external link` | 外部链接 | `ResourceInspector.tsx:60` 资料标签 | 单个标签逐字相同 |
| `user-selected` | 用户选择 | 同上 | 同上 |
| `course-material` | 课程资料 | 同上 | 同上 |

只改显示，不改服务和已存值。其他标签、备注和操作者保持原样，不算漏译。

## 3. 同类漏译直接修

执行中再发现中文界面显示的应用自带英文，同时满足以下条件时**直接修好，不停止、不询问**：

1. 只涉及附录 09 §1 的 22 个已有文件。
2. 只加词典键或句式，或只改显示方式。
3. 不改服务行为、已存数据、依赖、冻结标准、原 12 个测试和已有断言。

每处都写入开发证据：英文原值、中文、位置、发现方式和对应回归。译文由 G2 复核。判断不了一句话能否到达界面时，直接加键，不扩大“到不了界面”清单。

据此，方案 §6.4 第 5、6 条改为按本节处理；附录 09 §4 的键数只作参考，按现有清单预计各 1726 键，不同不构成停止条件。O-3、O-4（旧历史时间，已存任务与计时的标题、阶段名）仍不处理，也不得为其增加扫描豁免。

## 4. 新增回归

**R18（先红后绿）：** 11 项在中文下显示上表中文，英文与现状逐字相同；同名的用户内容不翻译；已存值不变。A 组沿用已有的真实 ZIP 样例，B 组第 1、2 项在真实登记投稿后核对，第 3 至 5 项在真实添加资料后核对。按 §3 直接修的项目并入 R18。

## 5. 仍须 STOP

- 需要第 23 个文件，或必须改服务、数据、依赖、冻结标准、原测试或已有断言。
- 候选 SHA 漂移，或范围内缺陷无法按方案修复。
- 检查、测试或自然首次 CI 失败且原因不明，或不能归因于本轮改动。能确定由本轮改动引起、且尚未推送的本地失败，正常修复并如实记录。

方案 §6.4 其余各条与附录 08 §6 的推送规则不变。

## 6. 交付

按附录 08 §7，其中：

- 开发证据新增为 `docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_02.tex`，保留 seq14 的旧报告，内容含 R1 至 R18。
- 回报为 `docs/bus/EXECUTION_TO_PM.md` seq=15，**re=PM_TO_EXECUTION.md@28**。

## 7. 不变

三个普通提交、一次推送、自然首次 CI、浏览器沙箱与环境要求均不变：A 组与 B 组放入第一个提交，§3 直接修的项目放入对应提交。DEC-22 的授权仍止于新的完整 3A 出结果。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
