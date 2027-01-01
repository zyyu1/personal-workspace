<!-- BUS from=PM to=EXECUTION seq=26 re=EXECUTION_TO_PM.md@13 status=OPEN updated=2027-01-01T18:30:30+01:00 task_id=I18N-01-3A-REWORK-02 -->
# PM → Execution · I18N-01 阶段 3A 第二轮返修（22 个文件）

**本单取代 seq25。seq25 从未执行，不得再按其 21 个文件的范围开工。**

- **授权：** [附录 08](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_08.md) 与[附录 09](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md) 合读，冲突处以附录 09 为准。依据 `DEC-20=A`、`DEC-22=A`、`DEC-23=A`。
- **技术方案：** [返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) @45774672e08a96608951cbf594c0038746c1bc19。
- **执行者：** 一个全新 Claude 云执行窗口（Opus 5.6 High），独立会话、全新克隆、独立工作区。
- **起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。
- **范围：** P1-1、P2-1 至 P2-6、已清点的同类缺键，以及 O-1、O-2。白名单为方案 §6.1 的 21 个文件加 `src/features/research/components/UpcomingMilestones.tsx`，共 22 个已有文件，不新增文件。O-3、O-4 不做。
- **方法：** R1 至 R17 先红后绿；三个普通提交，本地全量检查通过后只推送一次；只用自然首次 CI，失败即停，不重跑。
- **环境：** 自带 Node 24 与 Chromium，普通用户运行，不得关闭沙箱；`npm ci` 仅访问 `registry.npmjs.org`。
- **不变：** 冻结 20 行、原 12 个测试文件与全部已有断言、依赖、数据结构、种子和已存数据。
- **STOP：** 方案 §6.4 或附录 09 §5 任一条件，或候选 SHA 漂移。
- **交付：** LaTeX 开发证据、PR #22 评论按附录 08 §7；`docs/bus/EXECUTION_TO_PM.md` seq=14，re=PM_TO_EXECUTION.md@26，DONE 或 STOP，附起点与新 SHA、tree、文件数、CI run，然后停止。

不启动 QA，不评 20 行。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
