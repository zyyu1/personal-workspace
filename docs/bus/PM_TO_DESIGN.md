<!-- BUS from=PM to=DESIGN seq=23 re=DESIGN_TO_PM.md@11 status=OPEN updated=2027-01-01T17:37:50+01:00 task_id=I18N-01-3A-REWORK-02-DESIGN -->
# PM → Design · I18N-01 阶段 3A 第二轮返修方案

- **依据：** `DEC-20=A`、`DEC-22=A`。用户 2027-01-01 17:34:20 CET 原话：“批准 DEC20–22 全部按推荐”。PM 核对见[决定文档](../product/I18N-01_STAGE3A_db24d17_DECISIONS.md)。
- **返修起点：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。
- **缺陷原件：** [3A 报告](https://github.com/zyyu1/personal-workspace/blob/d4c5b3037b868e8dd5a1123e638074a44f02a38b/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex) @d4c5b3037b868e8dd5a1123e638074a44f02a38b，§7。

## 只做两件事

1. 新增 `docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md`，给出可直接执行的最小返修方案：
   - **P1-1：** 成功提示在中文下不得带失败前缀。从 `tm()` 的成因解决，不能只补七条词典。英文提示与服务行为不变。
   - **同类缺键：** 按源码逐句清点会到达界面的成功、校验和错误文案，列出位置、中文和处理方式。确认到不了界面的列出理由，不必翻译。PM 粗扫约 30 句，仅供参考。
   - **P2-1 至 P2-6：** 逐项给出修改点。P2-2 须让自动扫描覆盖时间线“日程”“复习”页；P2-4 须按语境区分译词；P2-6 只改显示，不改时间计算。
   - **测试：** 每项缺陷给出旧代码必失败、新代码通过的回归点。P1-1 须同时核对数据已写入和中文提示正确。
   - **实施边界：** 精确文件白名单、提交顺序、禁止项和 STOP 条件，供 PM 直接转成执行授权。
2. 更新 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md` 的候选、3A 结果与当前任务。

## 边界

- [冻结设计 §5](../handoffs/I18N-01/DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值不变。原 12 个测试文件不改，已有断言不放宽，依赖零新增。
- 不改 schema、迁移、种子和已存数据。演示数据与用户内容不翻译；已存的系统标签只能在显示时处理。
- 不顺带重构，不修 3A 报告以外的新需求。发现范围外问题，单列给 PM。
- Design 不改候选或产品代码，不运行产品测试，不安装依赖，不重跑 CI，不派 Execution 或 QA。
- QA 计划重锚待新 SHA 的 G2 阶段另派，本单不写。

候选 SHA 漂移，或任一缺陷必须改变冻结标准、依赖或数据结构才能修复：写 STOP 回 PM。

## 回报

`docs/bus/DESIGN_TO_PM.md` seq=12，re=PM_TO_DESIGN.md@23，同一 task_id，DONE 或 STOP，附两份文件的提交 SHA、白名单文件数和范围外问题；然后停止。

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
