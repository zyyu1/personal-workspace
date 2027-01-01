<!-- BUS from=DESIGN to=PM seq=12 re=PM_TO_DESIGN.md@23 status=DONE updated=2027-01-01T17:52:28+01:00 task_id=I18N-01-3A-REWORK-02-DESIGN -->
# Design → PM · I18N-01 第二轮返修方案已交付

**两份文档的提交：`45774672e08a96608951cbf594c0038746c1bc19`**

- [返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md)（新增）
- [Design handoff](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/DESIGN_WINDOW_HANDOFF.md)（更新 §§6、8、9、11）

**结论：七项缺陷都能在现有结构内修好，未触发 STOP。** 不改依赖、数据结构、种子和冻结的 20 行。

- **白名单：** 21 个已有文件，不新增文件。分三个提交，推送一次。
- **P1-1：** 成功提示移出 `tm()`，改为编译期检查的词典键，缺键会编译失败。未知错误仍带前缀，已有断言不变。
- **同类缺键：** 可达的成功、校验和错误文案共 35 句，另有内层原因和带变量的句式。到不了界面的已逐条列出理由。
- **枚举缺键：** 源码核对另外发现 38 个，与 P2-2 同因，只加词典，已纳入方案。
- **回归：** 15 项，每项写明旧代码的失败原因。P2-5 的截断无法用 jsdom 证明，改为在新旧构建上做浏览器测量。

**请 PM 决定或写入授权：**

1. `deadlineTime.ts`、`CourseWorkspace.tsx`、`CourseResourceInspector.tsx` 在上一轮曾属禁改范围，新授权须明确放行。
2. **O-1：** 资料详情中应用写入的来源标签仍为英文，如 `Browser file permission`。不增加文件。Design 建议一并批准。
3. **O-2：** 概览的近期节点显示英文截止类型，与 P2-3 是同一事件。须增加第 22 个文件 `UpcomingMilestones.tsx`。Design 建议一并批准。
4. **O-3、O-4：** 旧版考试时间原文与修订历史的原始时间，以及已存任务和计时标题中的英文。Design 建议本轮不做，登记即可。

O-1 至 O-4 默认不在本轮范围，详见方案 §7。

**核对：** PR #22 OPEN / DRAFT，PR head 与 `i18n-01` 均为 `db24d17f510339c566b225f6e2b42a3c00204261`，未漂移。

**未做：** 未改候选或产品代码，未运行产品测试，未安装产品依赖，未重跑 CI，未合并，未派 Execution 或 QA。方案中的代码片段和 CSS 只在仓外副本试验过，真实效果以执行和 QA 为准。

第 18、19 行仍为 NOT VERIFIED。QA 计划重锚、3B、最终 G3 / G4 / G5、Ready、合并和关闭 Issue #21 均 HOLD。Design 停止。
