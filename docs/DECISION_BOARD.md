<!-- BOARD from=PM to=ALL seq=72 re=DECISION_BOARD.md@71 status=WAITING updated=2027-01-02T04:27:37+01:00 task_id=I18N-01-3B-ENV -->
# Decision Board — R72：DEC-31 至 DEC-33 均为 A，准备 3B

**用户决定：** 2027-01-02 04:25:27 CET，原话“批准 DEC31–33 全部按推荐”。[决定文档](product/I18N-01_STAGE3A_94da9cd_DECISIONS.md)。

- DEC-31=A：两项版面 P2 与投稿时间字段名延期为 REQ-008，合并后与 REQ-006、REQ-007 一起处理；若候选因其他原因必须更改，则一并修复。第 14 行保持 PARTIAL。
- DEC-32=A：接受 3A 的两处命令重叠，不补件，随 G4 列出。
- DEC-33=A：只做 3B 的 Windows 只读准备，正式 3B 另批。

**唯一有效事项：** `I18N-01-3B-ENV`，按[只读检查范围](handoffs/I18N-01/I18N-01_STAGE3B_READINESS_CHECK.md) @40d137639a7564411e405580a6dee8a6eb3fc9af，由 Dot 在用户电脑恢复在线后执行一次，在消息中回报。**不是 3B，不是 QA 证据，不占用总线。** 不安装、不改设置、不启动 Chrome 或读屏、不构建、不访问个人文件。

**候选：** PR #22 OPEN / DRAFT，94da9cda913b1f66941adf2464fd6c12a5009c50，tree d772ab606095ce7c361d2c4922b9da2baabaef1c。G2 PASS，独立 3A 为 16 PASS / 2 PARTIAL / 0 FAIL / 2 NOT VERIFIED。不构成最终 G3 PASS。

**总线水位：** PM_TO_DESIGN seq30 WAITING re15；PM_TO_EXECUTION seq35 WAITING re18；PM_TO_QA seq15 WAITING re7。无重负载任务。

**之后：** PM 依据检查结果写出 3B 安排，用户确定时间并单独批准后才发布 QA 单。

**HOLD：** 候选变更、正式 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006 至 REQ-008；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
