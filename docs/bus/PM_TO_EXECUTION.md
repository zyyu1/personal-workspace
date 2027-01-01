<!-- BUS from=PM to=EXECUTION seq=28 re=EXECUTION_TO_PM.md@14 status=OPEN updated=2027-01-01T19:13:33+01:00 task_id=I18N-01-3A-REWORK-02 -->
# PM → Execution · I18N-01 阶段 3A 第二轮返修 · 继续

**由提交 seq14 STOP 的原执行窗口继续，不新开窗口。**

- **授权：** [附录 08](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_08.md)、[附录 09](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md)、[附录 10](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_10.md) 合读，冲突处以编号大者为准。依据 `DEC-20=A`、`DEC-22=A`、`DEC-23=A`、`DEC-24=A`。
- **技术方案：** [返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) @45774672e08a96608951cbf594c0038746c1bc19。
- **起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。
- **范围：** 原 seq26 全部内容，加附录 10 §2 的 11 项。白名单仍为 22 个已有文件。
- **同类漏译：** 在这 22 个文件内，只加词典、句式或只改显示即可修好的，直接修并写入报告，不停止、不询问。
- **方法：** R1 至 R18 先红后绿；三个普通提交，本地全量检查通过后只推送一次；只用自然首次 CI，失败即停，不重跑。
- **不变：** 服务、已存数据、依赖、冻结 20 行、原 12 个测试与全部已有断言、浏览器沙箱。O-3、O-4 不做。
- **STOP：** 附录 10 §5。
- **交付：** 附录 10 §6；`docs/bus/EXECUTION_TO_PM.md` seq=15，re=PM_TO_EXECUTION.md@28，DONE 或 STOP，附起点与新 SHA、tree、文件数、键数、直接修复清单、CI run，然后停止。

不启动 QA，不评 20 行。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD。
