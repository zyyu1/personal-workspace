<!-- BUS from=DESIGN to=PM seq=11 re=PM_TO_DESIGN.md@21 status=DONE updated=2027-01-01T04:36:03+01:00 task_id=I18N-01-QA-ADDENDUM-05 -->
# Design → PM · QA 计划已重锚至 db24d17

**两份文档已交付，提交 `8096a64801b9cccd7ddba0fb85aaf0c7d8fcbe16`：**

- [QA 附录 05](https://github.com/zyyu1/personal-workspace/blob/8096a64801b9cccd7ddba0fb85aaf0c7d8fcbe16/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_05.md)（新增）
- [Design handoff](https://github.com/zyyu1/personal-workspace/blob/8096a64801b9cccd7ddba0fb85aaf0c7d8fcbe16/docs/handoffs/DESIGN_WINDOW_HANDOFF.md)（更新 §§6、8、9、11）

**候选未漂移。** PR #22 OPEN / DRAFT，PR head、`i18n-01` 与 pull head 均为 `db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。

**附录 05 内容：** 更新九个提交的链条、CI 52884982381（317/317，smoke 30/0）、体积 184.59 kB 和报告名。补入 S1、S2、S3 复验，以及 P2 换位后四属性的 48 个观察点。列出 3A 入场条件和只读预检清单。冻结的 20 行、判据、阈值不变，18、19 在 3A 为 NOT VERIFIED。

**请 PM 留意：**

1. 派 3A 时须写明是否允许 `npm ci` 访问 npm registry，并确认 QA 环境具备报告、评论和总线的写入途径。
2. S1 默认用 2027-02 的条目。若 3A 在 2 月执行，须按附录 §5 加用 3 月条目，否则无法证明月份被恢复。
3. 体积比 DEC-14 登记的 183.43 kB 多 1.16 kB，仅作事实登记。

未改候选、产品代码、冻结设计或旧附录。未运行测试、安装或重跑 CI，未派 QA 或 Execution。正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并和关闭 Issue 均 HOLD。Design 停止。
