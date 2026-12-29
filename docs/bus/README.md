# 文件总线（PWS-GOV-02）

六条星型单写者活动总线，位于 `main` 的 `docs/bus/`，整文件覆盖。完整规范见 [`docs/governance/PWS_FILE_BUS_WORKFLOW.md`](../governance/PWS_FILE_BUS_WORKFLOW.md)。

## 活动总线路由

| 窗口 | 读（inbox） | 写（outbox） | 启动口令 |
| --- | --- | --- | --- |
| **PM**（产品经理兼项目经理） | `DESIGN_TO_PM.md`、`EXECUTION_TO_PM.md`、`QA_TO_PM.md` | `PM_TO_DESIGN.md`、`PM_TO_EXECUTION.md`、`PM_TO_QA.md`（及 `docs/DECISION_BOARD.md`） | [PM](../windows/PM_WINDOW_START.md) |
| **Design**（架构与技术设计） | `PM_TO_DESIGN.md` | `DESIGN_TO_PM.md` | [DESIGN](../windows/DESIGN_WINDOW_START.md) |
| **Execution**（执行） | `PM_TO_EXECUTION.md` | `EXECUTION_TO_PM.md` | [EXECUTION](../windows/EXECUTION_WINDOW_START.md) |
| **QA**（独立 Review Only） | `PM_TO_QA.md` | `QA_TO_PM.md` | [QA](../windows/QA_WINDOW_START.md) |

Header 格式（单行，必须位于文件第一行）：

`<!-- BUS from=<ROLE> to=<ROLE> seq=<N> re=<FILE>@<N> status=<STATUS> updated=<ISO8601> task_id=<TASK_ID> -->`

规则要点：
- 仅处理 `seq >= 1` 且 `seq >` 配对 outbox `re` 中序号的有效消息；`seq=0` 仅作初始化基线。
- PM 对三条回报通道分别维护消费水位（各自由对应 `PM_TO_*.md` 的 `re` 记录），不使用 Board 的单个 `re` 替代。
- 正常完成写 `status=DONE` 并停止；异常阻塞或中止写 `status=STOP` 并回流 PM。

## 已封存旧通道（永久只读归档）

以下三个 `PWS-GOV-01` 旧总线文件已于 2026-12-29 治理切流（`DEC-11=A`）时封存，仅保留历史审计记录，**无活动写者、禁止轮询、禁止递增 `seq`**：

| 旧文件 | 封存前水位 | 原业务含义 | 对应新通道 |
| --- | --- | --- | --- |
| [`MANAGEMENT_TO_EXECUTION.md`](./MANAGEMENT_TO_EXECUTION.md) | `seq=7`（`OPEN`） | I18N-01 实现派单 | `PM_TO_EXECUTION.md` / `PM_TO_QA.md` |
| [`EXECUTION_TO_QA.md`](./EXECUTION_TO_QA.md) | `seq=4`（`from=EXECUTION to=DESIGN`, `DONE`） | I18N-01 Developer Evidence 回传 | `EXECUTION_TO_PM.md` |
| [`QA_TO_DESIGN.md`](./QA_TO_DESIGN.md) | `seq=2`（`STOP`） | Module 009 Rev02 历史 QA 回报 | `QA_TO_PM.md` |
