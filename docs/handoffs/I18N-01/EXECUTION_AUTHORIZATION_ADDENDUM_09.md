# I18N-01 执行授权附录 09 · 返修 02 并入 O-1、O-2

PM · 2027-01-01 · Task `I18N-01-3A-REWORK-02` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-23=A`：** 用户 2027-01-01 18:27:44 CET 原话“两处都修（推荐）”。

**与附录 08 的关系：** [附录 08](EXECUTION_AUTHORIZATION_ADDENDUM_08.md) 继续有效，本附录只替换下列几点，冲突处以本附录为准。原派单 `PM_TO_EXECUTION` seq25 从未被执行，已由 seq26 取代。

## 1. 白名单改为 22 个已有文件

[返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) §6.1 的 21 个文件，加上第 22 个：

`src/features/research/components/UpcomingMilestones.tsx`，仅改第 7 行的标题显示。

仍不新增文件。附录 08 §2 对三个原禁改文件的用途限制不变。

## 2. O-1 · 资料来源与关联标签

只改显示，不改已存数据和服务。词典新增 5 个键：

| 英文原值 | 中文 |
| --- | --- |
| `Browser file permission` | 浏览器文件授权 |
| `External URL` | 外部网址 |
| `Browser folder snapshot` | 浏览器文件夹快照 |
| `ZIP index snapshot` | ZIP 索引快照 |
| `Submission target` | 投稿目标 |

- **位置来源：** `ResourceInspector.tsx` 第 61 行，仅当 `provider` 与前四个值逐字相同时翻译。`GitHub`、`Zotero`、`arXiv`、`MLflow`、`Local Connector`、`Workspace Demo Storage` 等其他值保持原样，不算漏译。
- **关联名：** `ResourceInspector.tsx` 与 `ResourceCenter.tsx` 的关联显示，仅当关联类型为 `target` 且标签逐字为 `Submission target` 时翻译。用户标题恰好同名时不得翻译。

## 3. O-2 · 概览“近期节点”

- `UpcomingMilestones.tsx` 仅对 `kind==='submission'` 的标题使用方案 §4.3 的 `deadlineTitle`。会议名、其他节点标题和服务返回的数据不变。
- `i18n.test.tsx` 第 194–195 行把整条英文标题写死为豁免，会掩盖此问题。须删除这条豁免，改用方案 §4.2 扫描器第 3 点的规则：最后一个 ` · ` 之前的部分属于 `fixtureData`，且其后不含拉丁字母，才可豁免。这是收紧，不得借此放宽其他规则。

## 4. 新增回归（先红后绿，要求同 R1 至 R15）

| 编号 | 断言 | 旧代码失败原因 |
| --- | --- | --- |
| R16 | O-1：四种来源与 `target` 关联名在中文下显示上表中文，英文下为原值；其他来源值、同名用户标题不变；已存值逐字不变 | 显示英文 |
| R17 | O-2：概览显示“摘要注册”，会议名不变，英文与现状逐字相同；收紧后的扫描器对旧英文标题报告漏译 | 显示英文，且被豁免掩盖 |

O-1 的改动放入方案 §6.2 的第一个提交，O-2 放入第二个提交。仍为三个提交、一次推送。词典由各 1613 键增至各 1715 键。

## 5. 已知限制与 STOP

- 附录 08 §4 只对 **O-3、O-4** 继续适用：不做，单独出现不触发 STOP，也不得为其增加扫描豁免。
- 需要第 23 个文件，或 O-1、O-2 必须改服务、已存数据或原 12 个测试才能修复：STOP。

## 6. 交付

按附录 08 §7，其中回报改为 `docs/bus/EXECUTION_TO_PM.md` seq=14，**re=PM_TO_EXECUTION.md@26**。开发证据须包含 R1 至 R17。

## 7. 不变

冻结 20 行、判据、阈值、依赖、数据结构、环境要求和自然首次 CI 规则均不变。DEC-22 的连续授权仍止于新的完整 3A 出结果。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
