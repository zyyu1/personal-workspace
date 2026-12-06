# 文件总线（PWS-GOV-01）

四个单写者文件，整文件覆盖。完整规则见 [`docs/governance/PWS_FILE_BUS_WORKFLOW.md`](../governance/PWS_FILE_BUS_WORKFLOW.md)。

| 窗口 | 读（inbox） | 写（outbox） | 启动口令 |
| --- | --- | --- | --- |
| Design（Claude） | `bus/EXECUTION_TO_QA.md`、`bus/QA_TO_DESIGN.md` | `DECISION_BOARD.md` | [DESIGN](../windows/DESIGN_WINDOW_START.md) |
| Management（DeepSeek） | `DECISION_BOARD.md` | `bus/MANAGEMENT_TO_EXECUTION.md` | [MANAGEMENT](../windows/MANAGEMENT_WINDOW_START.md) |
| Execution（Codex） | `bus/MANAGEMENT_TO_EXECUTION.md`（`to=EXECUTION`） | `bus/EXECUTION_TO_QA.md` | [EXECUTION](../windows/EXECUTION_WINDOW_START.md) |
| QA（Codex） | `bus/MANAGEMENT_TO_EXECUTION.md`（`to=QA`） | `bus/QA_TO_DESIGN.md` | [QA](../windows/QA_WINDOW_START.md) |
