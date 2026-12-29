# PWS-GOV-02 — 四窗口项目治理与文件总线工作流程

- **Repository：** `zyyu1/personal-workspace`
- **Version：** `PWS-GOV-02`
- **Governance baseline：** `PWS-GOV-01`（含 2026-12-24 §9 修订）
- **Design baseline：** `main@00f6a4904a34f8b4ceb664b33d82d1ed71012ef2`
- **批准来源：** 用户 2026-12-29 的组织架构决定及 `DEC-8=A`、`DEC-9=A`、`DEC-10=A`、`DEC-11=A`、`DEC-12=A`（Design 交付 `GOV-02-DESIGN-01` 经 PM 审校并由用户最终批准）。
- **生效条件：** 用户最终批准本规范并完成一次性引导迁移提交（本提交即生效）。

本规范生效后，`PWS-GOV-01` 全文及其 §9 临时安排停止作为现行工作规则。历史决定、原始证据、已冻结设计与尚未解除的限制继续保留。

本规范自身不授权任何产品实现、独立 QA、合并、发布、Issue 关闭、新模块或暂停项目恢复。

## 1. 治理原则

1. 用户为项目最终决策者。
2. **PM** 为用户唯一日常沟通窗口，同时承担产品经理（Product Manager）和项目经理（Project Manager）职责。
3. **Design** 负责整体架构、模块设计、技术约束、技术评审及风险意见。
4. **Execution** 与 **QA** 必须使用相互独立的会话和工作区。
5. PM 是文件总线唯一调度中心。其他三个窗口之间不得直接派单、释放门禁或转移授权。
6. 所有实质工作必须能够追溯至用户决定、正式任务单、冻结文件和 exact SHA。
7. 每个共享文件只有一个正式写者。读取权不等于修改权。
8. 未经授权不得扩大任务范围、降低验收标准、改变冻结设计或解除暂停状态。
9. 遇到阻塞统一回流 PM。任何窗口不得将证据缺失解释为通过。
10. Git 历史、原始 PR 评论、CI 日志及版本化报告构成可追溯证据。

## 2. 四窗口职责与禁止边界

### 2.1 PM — Product Manager / Project Manager

**PM 负责：**

- 接收用户需求、维护产品愿景、路线图、需求池和优先级。
- 将用户意图转化为具有明确范围及验收标准的任务。
- 组织 Design 进行架构设计和技术评审。
- 核对冻结候选是否完整覆盖用户需求。
- 向用户提交需要决策的事项，记录 DEC 编号及决定。
- 发布正式执行授权、设计任务、QA 任务及 G5 任务。
- 维护项目进度、门禁状态、在途任务、阻塞事项与资源调度。
- 在 G2 核对范围、证据及 exact-head CI。
- 在 G4 汇总各方证据，组织验收并记录结果。
- 管理项目级 Handoff、Decision Board、总线规则与窗口启动口令。

**PM 禁止：**

- 擅自改变用户决定或冻结设计。
- 单方面修改 Design 已冻结的技术约束、白名单技术依据或 QA 矩阵。
- 代替 Execution 实现产品代码。
- 代替 QA 执行独立验证或修改 QA verdict。
- 在技术争议尚未解决时自行宣告技术符合性。
- 未经用户批准执行合并、发布或恢复暂停项目。

### 2.2 Design — Architecture / Technical Design

**Design 负责：**

- 整体系统架构、模块边界、接口契约与技术演进。
- 数据模型、持久化、版本迁移及兼容性设计。
- 开源复用评估、技术选型和技术债管理。
- 需求的技术可行性、约束、风险与实施方案。
- 提交冻结候选、技术白名单建议、禁止项及验收矩阵。
- 维护冻结设计与技术 QA 计划。
- 根据 PM 任务对候选实现进行架构符合性评审。
- 在 G4 提交专业技术意见及风险处置建议。
- 维护 Design Handoff。

**Design 禁止：**

- 直接向 Execution 或 QA 派单。
- 直接修改 Decision Board、产品需求记录或 PM 的授权文件。
- 代替 PM 管理项目进度、优先级及用户决策。
- 写产品实现代码或承担独立 QA。
- 单方面批准合并、发布、新模块或扩大授权。
- 将技术建议直接视为已经生效的项目决定。

### 2.3 Execution — Implementation

**Execution 负责：**

- 仅执行有效的 PM 正式任务单。
- 在授权分支及白名单范围内实现、修复和自测。
- 发布 Developer Evidence。
- 核验并报告 exact-head CI。
- 向 PM 回报实际 SHA、改动范围、偏差及已知限制。
- 仅在明确的 G5 授权下执行普通合并及获准的状态对账动作。

**Execution 禁止：**

- 自行变更冻结设计、验收标准、白名单或依赖策略。
- 擅自增加 workflow、schema、迁移或其他受限文件。
- 自行启动 QA 或宣布 G2/G3/G4 通过。
- 编写独立 QA verdict、代替 QA 评分。
- 在未获得 G5 明确授权时合并、关闭 Issue、改变 PR 发布状态。

### 2.4 QA — Independent Review Only

**QA 负责：**

- 在独立会话、独立只读候选工作区中验证指定 exact SHA。
- 独立检查授权范围、CI、测试、构建、产品行为及冻结验收矩阵。
- 独立编写必要的探针与夹具，按授权放置在候选仓库之外。
- 逐项记录证据、结论、缺陷、严重程度和未验证事项。
- 发布独立报告并直接回报 PM。

**QA 禁止：**

- 修改候选代码或替 Execution 修复缺陷。
- 放宽冻结矩阵、跳过强制验证或伪造证据。
- 直接接受 Execution 的自测结论作为独立验证结果。
- 向候选分支推送或修改 `main` 上非本窗口所有的文件。
- 裁定 G4、执行合并、关闭 Issue 或自行启动下一阶段。

### 2.5 用户决定与授权

以下事项必须由 PM 组织用户决定，除非已有可核验且明确覆盖该事项的用户授权：

- 新模块或新实质工作。
- G1 正式冻结及授权。
- 扩大范围、重大需求变化或冻结设计变更。
- 重大技术风险接受、用户数据风险或不可逆操作。
- 暂停项目恢复。
- 普通合并及发布。
- 治理规则或文件写权限变更。

用户在其他窗口给出的临时指示应原样保留并回报 PM。涉及授权变化时，由 PM 核实、记录并更新正式任务依据后继续。其他窗口不主动向用户发起新的项目决策。

## 3. 工作闭环

```text
          用户
           │ 需求 / DEC / 批准
           ▼
   ┌───────────────┐
   │      PM       │
   │ 产品与项目管理 │
   └───────────────┘
     ↕     ↕     ↕
  Design Execution QA
 架构设计  独立实现 独立验证
```

标准流程：

1. 用户需求 → PM 整理需求与验收目标 → Design 提交设计冻结候选 → PM 核对需求覆盖并组织用户确认 → **G1** 冻结和正式授权
2. Execution 实现及发布 Developer Evidence → PM 核对 **G2**，必要时委派 Design 技术评审 → G2 通过
3. PM 派独立 QA → **G3** 独立报告回到 PM → PM 组织 **G4**，Design 提供技术意见
4. 用户批准 **G5** → PM 派 Execution 普通合并 → Execution 回报合并证据 → PM 完成项目状态对账

任何阶段均可进入 HOLD 或 STOP。不得因任务已完成、CI 成功或窗口空闲自动释放下一门禁。

## 4. G1–G5 门禁

| 门禁 | 主责 | 必需输入 | 退出条件 |
| --- | --- | --- | --- |
| **G1** | PM 组织，Design 技术负责，用户确认 | 需求、设计候选、技术约束、白名单、验收矩阵、起点及 STOP 条件 | 用户确认，冻结文件及正式执行授权齐备 |
| **G2** | PM | Developer Evidence、exact SHA、CI、改动范围、授权偏差 | 范围与 CI 核验通过，必要技术意见齐备 |
| **G3** | QA | PM 正式 QA 任务、冻结计划、exact SHA | 独立 Review Only 报告完成并回报 |
| **G4** | PM 组织 | 需求、设计、开发、独立 QA、技术风险意见 | 验收结论明确，重大风险已由用户裁定 |
| **G5** | 用户批准，PM 派单，Execution 执行 | 明确合并批准、最终 SHA、PR、对账范围 | 普通合并完成，证据及状态对账完成 |

### 4.1 G1 — Design Freeze & Authorization

Design 提交：设计冻结候选及版本、需求到设计的对应关系、模块边界与技术约束及数据契约、实施白名单建议与禁止项、QA 计划与冻结验收矩阵及风险说明。

PM 核对需求完整性，组织用户确认。确认后：

- Design 发布或确认原样冻结的 `DESIGN_APPROVED.md` 和 `QA_PLAN.md`。
- PM 发布 `EXECUTION_AUTHORIZATION.md`。
- PM 核对授权与冻结设计一致，记录 DEC。
- PM 通过 `docs/bus/PM_TO_EXECUTION.md` 派发正式任务。

PM 不得自行扩展 Design 的技术白名单。出现差异须先退回 Design 核对，必要时重新组织用户确认。

### 4.2 G2 — Implementation Evidence Review

Execution 必须提供：Repository、PR、Issue、分支；Exact start、exact head、parent SHA；完整改动清单或可核验的原始 diff 链接；Exact-head CI run、attempt、各步骤结论；测试、构建、限制及所有授权偏差；Developer Evidence 报告及 PR 评论地址；冻结 QA 计划路径。

PM 独立核对原始证据，并在出现下列情况时委派 Design 技术评审：

- 架构、模块边界、数据模型或迁移发生变化。
- 依赖、workflow、持久化、权限或其他受限路径存在变化。
- 出现明显性能、包体积、兼容性或资源风险。
- 存在冻结设计解释争议。
- 已有冻结授权明确要求 Design 评审。

Design 只能返回技术意见，不直接释放 QA。

G2 结论：`PASS` / `REWORK REQUIRED` / `HOLD` / `INSUFFICIENT EVIDENCE`。只有 PM 记录 `G2 PASS` 后，才能正式派发 G3。

### 4.3 G3 — Independent Review Only

QA 首次预检必须确认实时 PR HEAD 与任务单指定的完整 40 位 SHA 一致。QA 按冻结矩阵逐行使用：`PASS` / `PARTIAL` / `FAIL` / `NOT VERIFIED`。

报告至少包含：Exact SHA 及环境、独立命令和验证结果、矩阵逐行证据与统计、P0/P1/P2 缺陷、未验证事项及原因、已知限制和独立 verdict。

QA 结论不得被 PM、Design 或 Execution 改写。后续出现新证据，应由 QA 形成独立补充报告或新版本报告。

### 4.4 G4 — Acceptance

PM 建立需求、设计、实现、QA 和风险之间的对应关系，组织验收。Design 对技术偏差、架构一致性、已知限制及技术债出具意见。

G4 可记录：`ACCEPTED` / `ACCEPTED WITH FIXES` / `REJECTED` / `INSUFFICIENT EVIDENCE`。

`ACCEPTED WITH FIXES` 必须明确哪些事项是合并前阻塞项，哪些是获准延期的已知限制，以及各自的后续责任。若修复改变候选 SHA，必须重新执行适用的 G2/G3，原报告保留为历史证据。重大风险、例外接受和发布由用户决定。G4 结论不自动构成 G5 授权。

### 4.5 G5 — Merge & Reconciliation

用户明确批准后，PM 向 Execution 发布独立 G5 任务，指定：PR、目标分支及批准的完整 candidate SHA、合并方式、合并前必须重新核验的检查项、是否授权 PR Ready / Issue 关闭及其他状态操作、需要回报的对账证据。

Execution 必须重新核对 candidate SHA、目标分支状态、CI、合并条件和授权范围。仅允许普通 merge；禁止 force push、squash 或 rebase merge，除非用户另行批准修改本规则。

Execution 回报 merge SHA、最终 PR/Issue 状态及对账结果。PM 负责写入 Board、项目 Handoff、INDEX 和由 PM 所有的 `STATUS.md` 文件。Execution 不得因获得 G5 授权而修改 PM 所有的治理文件。

## 5. 六条星型文件总线

全部活动总线位于 `main` 的 `docs/bus/`：

| 文件 | 唯一写者 | 唯一业务收件人 | 用途 |
| --- | --- | --- | --- |
| `docs/bus/PM_TO_DESIGN.md` | PM | Design | 设计、技术评审及补充任务 |
| `docs/bus/DESIGN_TO_PM.md` | Design | PM | 设计交付、技术意见、STOP |
| `docs/bus/PM_TO_EXECUTION.md` | PM | Execution | 实现、修复、G5 |
| `docs/bus/EXECUTION_TO_PM.md` | Execution | PM | Developer Evidence、G5 证据、STOP |
| `docs/bus/PM_TO_QA.md` | PM | QA | 独立 QA、复验 |
| `docs/bus/QA_TO_PM.md` | QA | PM | 独立报告、verdict、STOP |

`docs/DECISION_BOARD.md` 为 PM 单写的决策与项目状态记录，不属于六条派单总线。所有窗口可以只读参考其他文件；任何窗口不得将其他窗口之间的消息视为自己的执行授权。

### 5.1 Header

每个活动总线文件第一行必须是单行 HTML 注释：

`<!-- BUS from=<ROLE> to=<ROLE> seq=<N> re=<FILE>@<N> status=<STATUS> updated=<ISO8601> task_id=<TASK_ID> -->`

示例（仅用于格式说明）：

`<!-- BUS from=PM to=DESIGN seq=1 re=DESIGN_TO_PM.md@0 status=OPEN updated=2026-12-29T10:00:00+01:00 task_id=EXAMPLE-DESIGN-01 -->`
`<!-- BUS from=DESIGN to=PM seq=1 re=PM_TO_DESIGN.md@1 status=DONE updated=2026-12-29T10:30:00+01:00 task_id=EXAMPLE-DESIGN-01 -->`

| 字段 | 规则 |
| --- | --- |
| `from` | `PM`、`DESIGN`、`EXECUTION`、`QA` |
| `to` | 必须与文件方向一致 |
| `seq` | 本文件独立递增的非负整数 |
| `re` | 反向配对文件名及最后已处理的消息序号 |
| `status` | `OPEN`、`WAITING`、`DONE`、`STOP` |
| `updated` | 带时区的 ISO 8601 时间 |
| `task_id` | 关联任务唯一标识，引导时为 `NONE` |

`task_id` 使用稳定、唯一、无空格的任务编号。正式重派、修复及复验应使用可区分的任务编号，并在正文引用前序任务。时间戳不参与去重。

### 5.2 消息状态

| 状态 | 含义 | 接收动作 |
| --- | --- | --- |
| `OPEN` | PM 正式派发的新任务 | 指定窗口完成预检后执行 |
| `WAITING` | 初始化、确认收悉或等待，无新授权 | 不启动实质工作 |
| `DONE` | 本次任务交付完成 | PM 核验交付及门禁 |
| `STOP` | 异常阻塞、中止或明确暂停指令 | 停止相关动作并回流 PM |

成功完成任务后，窗口写 `DONE`，随后停止本次工作。`STOP` 专用于需要协调的阻塞或停止指令；正文中出现“完成后停止”不要求写 `status=STOP`。

### 5.3 消息写入与覆盖

- 每条新消息整文件覆盖，`seq` 恰好增加 1。
- `seq=0` 仅用于一次性初始化。
- 不得倒退、复用、跳号或重置活动总线序号。
- 不得覆盖尚未被对方消费的有效任务或结果。
- 同一方向只允许一条尚未完成处理的业务消息。
- PM 不得在旧任务未终结时直接覆盖派发新任务（紧急停止指令除外，且必须保留原任务关联及旧消息提交引用）。
- 同一任务的补充信息必须保留可追溯的前序消息引用。
- 正文只存摘要、授权依据及证据链接；完整报告进入正式证据位置。
- 禁止写入密钥、令牌、真实个人数据或敏感本机路径。

### 5.4 去重与消费水位

所有窗口处理业务消息前必须同时满足：

- Header 格式有效
- `from` / `to` 与文件方向一致
- `inbox.seq >= 1`
- `inbox.seq >` 配对 `outbox.re` 中对应的序号
- `task_id` 与当前任务关系有效
- `status` 为本角色可以处理的消息状态

不得只比较 `seq` 而忽略 `re` 所引用的文件名。

PM 对三个 inbox 分别维护消费水位：

| PM inbox | 对应消费水位 |
| --- | --- |
| `docs/bus/DESIGN_TO_PM.md` | `docs/bus/PM_TO_DESIGN.md` 的 `re` |
| `docs/bus/EXECUTION_TO_PM.md` | `docs/bus/PM_TO_EXECUTION.md` 的 `re` |
| `docs/bus/QA_TO_PM.md` | `docs/bus/PM_TO_QA.md` 的 `re` |

PM 完成回报登记后，即使暂时不派新任务，也应通过对应 outbox 写入 `WAITING` 确认，推进该通道 `re`。收到 `WAITING` 不得自动回写另一条 `WAITING`，防止形成无业务意义的循环。

检测到序号缺口时先读取 Git 历史，确认是否存在未处理业务消息；无法确定时 STOP。窗口重启后必须先核查在途记录、已有 PR、报告及提交，避免因上一会话中断而重复执行具有副作用的动作。

### 5.5 提交前缀

- `bus(pm): seq <n> <task_id> <direction>`
- `bus(design): seq <n> <task_id>`
- `bus(execution): seq <n> <task_id>`
- `bus(qa): seq <n> <task_id>`

PM 提交必须能够区分三个不同方向的独立 `seq`。所有提交作者为 `yu ziyi`；只允许普通提交及非强制推送。推送被拒绝时，重新 fetch、核对远端变化和文件所有权，在最新合法基线上重新生成本次待提交消息，不得改写共享历史或机械重复推送。

## 6. 文件所有权矩阵

以下为正式单写者规则。未列明的新文件不得自行推断写权限。

| 路径 | 唯一写者 | 约束 |
| --- | --- | --- |
| `docs/DECISION_BOARD.md` | PM | 用户决策、门禁与状态 |
| `docs/governance/PWS_FILE_BUS_WORKFLOW.md` | PM | Design 提交技术草案，用户批准后由 PM 发布 |
| `docs/bus/README.md` | PM | 活动路由、归档索引 |
| `docs/bus/PM_TO_DESIGN.md` | PM | 设计派单 |
| `docs/bus/PM_TO_EXECUTION.md` | PM | 执行派单 |
| `docs/bus/PM_TO_QA.md` | PM | QA 派单 |
| `docs/bus/DESIGN_TO_PM.md` | Design | 技术回报 |
| `docs/bus/EXECUTION_TO_PM.md` | Execution | 执行回报 |
| `docs/bus/QA_TO_PM.md` | QA | QA 回报 |
| 三个旧业务总线文件（`MANAGEMENT_TO_EXECUTION.md`、`EXECUTION_TO_QA.md`、`QA_TO_DESIGN.md`） | 无活动写者 | 切流后永久只读归档 |
| `docs/windows/**` | PM | 统一维护四窗口启动口令 |
| `docs/handoffs/PM_WINDOW_HANDOFF.md` | PM | 项目管理接力 |
| `docs/handoffs/DESIGN_WINDOW_HANDOFF.md` | Design | 技术设计接力 |
| `docs/handoffs/README.md` | PM | 交接制度入口 |
| `docs/handoffs/INDEX.md` | PM | 模块索引与状态对账 |
| `docs/handoffs/<MOD>/DESIGN_DRAFT.md` | Design | 设计草案 |
| `docs/handoffs/<MOD>/DESIGN_APPROVED.md` | Design | 原样冻结，变更另发版本 |
| `docs/handoffs/<MOD>/OSS_REUSE_REVIEW.md` | Design | 技术复用评估 |
| `docs/handoffs/<MOD>/EXECUTION_AUTHORIZATION*.md` | PM | 正式实施授权及版本化补充 |
| `docs/handoffs/<MOD>/EXECUTION_INSTRUCTION.md` | PM | 历史等价授权文件，新任务优先使用统一命名 |
| `docs/handoffs/<MOD>/QA_PLAN*.md` | Design | 技术验证计划、冻结矩阵及版本化附录 |
| `docs/handoffs/<MOD>/*QA_AUTHORIZATION*.md` | PM | QA 正式释放与授权 |
| `docs/handoffs/<MOD>/*TECHNICAL_REVIEW*.md` | Design | 技术评审及风险意见 |
| `docs/handoffs/<MOD>/*G4_RULING*.md` | PM | 正式验收记录 |
| `docs/handoffs/<MOD>/STATUS.md` | PM | 合并后或确认无冲突时对账 |
| `docs/handoffs/<MOD>/QA_HANDOFF.md` | Execution | 仅限明确授权的候选分支 |
| `<MOD>/reports/*DEVELOPER_EVIDENCE*` | Execution | evidence-only 分支，追加新文件 |
| `<MOD>/reports/*INDEPENDENT_QA*` | QA | evidence-only 分支，追加新文件 |
| `docs/product/PRODUCT_VISION.md` | PM | 产品愿景 |
| `docs/product/PRODUCT_ROADMAP.md` | PM | 路线图 |
| `docs/product/REQUIREMENTS_BACKLOG.md` | PM | 需求池 |
| `docs/product/PRODUCT_DECISIONS.md` | PM | 产品决定及 DEC 引用 |
| 产品实现代码 | Execution | 仅限正式授权分支和白名单 |

补充规则：

- 文件所有权不允许反向修改历史冻结决定。
- 新旧文件名冲突时优先保留原文件，通过版本化补充文件解决。
- 兼具技术评审与执行授权的历史文件继续只读保存；新任务拆分为两份单一职责文件。
- `QA_PLAN.md` 定义如何验证；PM 的 QA 授权定义何时、由谁、对哪个 SHA 执行。
- `EXECUTION_AUTHORIZATION.md` 必须引用 Design 冻结依据，不允许 PM 擅自改变技术范围。
- PR 开放期间不得在 `main` 修改与候选分支存在并发冲突的模块 `STATUS.md`。
- 窗口所属会话或模型变化不改变文件所有权。
- 本矩阵定义工作流程权限；Git 目录本身无法强制实施窗口级访问控制。

## 7. Decision Board 与产品管理

`docs/DECISION_BOARD.md` 由 PM 唯一维护，继续原有 `seq` 和 `DEC` 编号。每次更新使用独立递增的 Board `seq`，一次更新允许记录多个 DEC。

Board 首行采用以下形式：

`<!-- BOARD from=PM to=ALL seq=<N> re=<REFERENCE> status=<STATUS> updated=<ISO8601> task_id=<TASK_ID> -->`

Board 正文至少包含：当前治理版本与基准、本轮用户决定及来源、活动任务与负责人及当前门禁、暂停事项及禁止动作、精确 SHA 和权威文件引用、六条总线的状态摘要及回报消费水位、尚待解决的阻塞及风险、下一步允许动作。

Board 用于项目登记和追溯；Execution、QA 和 Design 均不得依据 Board 单独启动工作。产品决定文件引用相同的 DEC 编号，不另行创建相互冲突的决策编号体系。

## 8. Exact SHA 与 Git 安全

- 所有正式实现、QA、G2/G4 评审、G5 合并任务必须使用完整 40 位 SHA；短 SHA 仅作显示摘要。
- 必须区分工作起点、候选 HEAD、报告提交、CI checkout SHA、目标分支 HEAD 及 merge SHA。
- QA 和 G5 对指定候选 SHA 的一致性不得放宽。
- `main` 后续治理提交不得自动成为产品实现的新起点；允许的基线变化必须在任务单明确列出。
- 禁止 force push、`reset --hard`、rebase 共享历史及绕过分支保护。
- 不使用带 `claude` 前缀的分支名。
- 独立窗口使用独立工作区；工作区存在不明修改时 STOP。
- 正式报告只追加新文件，不覆盖旧报告。
- 未获得明确授权不得将 `main` 合入候选分支或改变候选 HEAD。

## 9. 主机测试与证据

保留用户 2026-12-06 的主机测试委托。Execution 或 QA 在正式授权范围内可以自行操作 Windows 主机完成必要测试，遵守以下限制：

- 只使用全新的 Chrome Guest 窗口和本仓库的 `localhost` 预览。
- 不读取或修改用户个人文件、邮件、账户、登录网站及无关应用。
- 不输入密码、令牌或支付信息。
- 不安装软件，不修改系统设置。
- 测试结束关闭 Guest 窗口及预览服务。
- 无法观察的行为如实标注 `NOT VERIFIED`。

| 标签 | 含义 |
| --- | --- |
| `[HOST-AGENT]` | 窗口自行操作并观察 |
| `[HOST-OPERATOR]` | 用户实际操作并提供可记录结果 |

需要人工协助时由 PM 统一协调；QA 保留证据的独立判断权。

## 10. 轮询与资源管理

- 只有在窗口已获授权启动轮询且具备相应运行能力时方可轮询。
- 四个窗口的标准轮询间隔均为 15 分钟。
- 每次轮询 fetch 最新 `main`，读取本窗口配对 inbox/outbox。
- 连续 8 小时无新的有效业务消息后自动停止轮询。
- `seq=0`、归档消息、重复消息及纯确认消息不重置有效业务空闲计时。
- PM 统一记录超时及失联情况；重新启动须具备有效授权。
- 轮询不构成任务授权，不得自动创建新的实质任务。
- 同一时间最多派发一个重负载任务，包括 Execution 构建、浏览器测试、大规模 QA 或其他高内存工作。
- 发生 WSL OOM、窗口异常关闭或环境失效时，相关工作进入 STOP，禁止将中断解释为测试结果。
- PM 确认上一重负载任务已结束并释放资源后，才能释放下一重负载任务。

## 11. STOP 与异常协调

任何窗口遇到以下情况必须停止相关动作：指令不完整或授权冲突、Exact SHA 漂移、工作区不干净或出现未知并发修改、涉及白名单外文件、冻结设计与实际授权不一致、必需证据无法取得、权限/环境/资源不足、总线序号异常/消息缺失/所有权冲突、需要用户决定或重大风险裁定。

非 PM 窗口使用自己的 outbox 写 `status=STOP`，内容至少包括：Task ID、当前门禁、停止原因、已完成的动作、已取得的证据、实际 SHA、尚未执行的动作、需要 PM 协调的事项。

PM 收到 STOP 后：登记阻塞并暂停受影响的后续派单 → 根据问题性质组织 Design 评审、环境协调或用户决定 → 保留原始 STOP 报告 → 通过新的正式任务单明确恢复条件。

PM 自身发生阻塞时，在 Board 记录 STOP，必要时通过对应 PM outbox 发出停止指令，并向用户报告。如果无法推送 STOP 文件，应停止副作用动作，在当前会话保留 `STOP — PENDING DELIVERY` 报告，等待 PM 获得该信息。

同一问题连续两次修复失败后，PM 必须升级处理，不允许第三次盲目重复修复。

## 12. 启动与跨窗口接力

- 正式启动口令：`docs/windows/PM_WINDOW_START.md`、`docs/windows/DESIGN_WINDOW_START.md`、`docs/windows/EXECUTION_WINDOW_START.md`、`docs/windows/QA_WINDOW_START.md`。
- 正式接力入口：PM 读取 `docs/handoffs/PM_WINDOW_HANDOFF.md`；Design 读取 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md`；Execution 与 QA 以各自启动口令、正式任务单及模块冻结文件为准。
- 启动时应先核验治理版本和活动通道，随后核对最新 `main`、在途任务及原始证据。
- `docs/windows/MANAGEMENT_WINDOW_START.md` 永久停用，仅保留历史说明。

## 13. 新旧授权兼容

`PWS-GOV-02` 生效后，旧文件中的角色及传输表述按以下规则解释：

| 历史表述 | 新流程对应 |
| --- | --- |
| Management 派单 | PM 派单 |
| Design 兼任 Management | PM 承担该管理职责 |
| Design 记录用户决定 | PM 记录用户决定 |
| Design 发布执行授权 | PM 根据冻结技术依据发布 |
| Design 技术设计与技术裁定 | Design 出具专业技术意见 |
| Design 接受 G2 | 保留必要的 Design 技术符合性意见，由 PM 记录 G2 结果 |
| Design 负责 G4 | PM 组织验收，Design 保留技术意见职责 |
| Execution 回旧总线 | `docs/bus/EXECUTION_TO_PM.md` |
| QA 回旧总线 | `docs/bus/QA_TO_PM.md` |
| 等待 Design 协调 STOP | 等待 PM 协调 |

兼容规则仅调整角色、传输和程序职责。冻结功能范围、测试要求、技术禁止项、历史证据、用户限制和独立性要求继续有效。对确实存在的技术范围例外必须使用可追溯的 DEC 和版本化补充授权，不得通过角色迁移默认为已获批准。

## 14. 一次性引导与旧通道封存

本规范仅允许一次初始化例外。用户最终批准（`DEC-11=A`）后，授权 PM 作为唯一引导提交者，在同一普通提交中完成：

1. 发布 `PWS-GOV-02`。
2. 更新 `docs/DECISION_BOARD.md` 至 `seq 7`。
3. 建立六条 `seq=0`、`status=WAITING`、`task_id=NONE` 的新总线。
4. 封存三个旧业务总线文件（保持原路径与原 `seq` 不递增，设 `status=STOP` 并附只读归档声明；此属一次性归档元数据变更，不构成活动阻塞或新业务消息）。
5. 更新启动口令、总线索引和交接入口。
6. 建立 `PM_WINDOW_HANDOFF.md`，拆分 `DESIGN_WINDOW_HANDOFF.md`。
7. 记录在途任务、暂停项目和旧水位。

引导提交进入 `main` 后，单写者矩阵立即生效，PM 的跨文件初始化例外随即终止。旧通道不得恢复轮询、继续递增 `seq` 或承担新的任务传输。任何新实质任务必须由引导完成后的新消息独立授权。
