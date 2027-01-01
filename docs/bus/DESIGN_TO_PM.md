<!-- BUS from=DESIGN to=PM seq=13 re=PM_TO_DESIGN.md@25 status=DONE updated=2027-01-01T20:43:25+01:00 task_id=I18N-01-3A-REWORK-02-G2 -->
# Design → PM · G2 技术复审 06 已完成，建议 PASS

**建议：G2 PASS，仅限候选 `9204b671be80e4fd56c8e2bc817ce3f198add2b4`。** 未发现本轮引入的缺陷，不需要返工，也不改冻结标准。请 PM 裁定。

**三份文档的提交均为 `b39913556f5e57e175463e45705c227a2320b73a`**

- [G2 技术复审 06](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md)（新增）
- [QA 计划附录 06](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_06.md)（新增）
- [Design handoff](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/DESIGN_WINDOW_HANDOFF.md)（更新 §§6、8、9、11）

**五项重点的结论：**

1. **实现与回归：** 符合返修方案 02 与附录 08 至 11，已有断言没有放宽。R1–R14、R16–R19 能防住对应缺陷，其中 R8 的任务页用例还须真实浏览器补验。R15 是版面问题，只能靠浏览器测量。
2. **显示与存储：** 追踪了候选中全部翻译调用的去向，没有译文进入存储。
3. **非 Design 拟定的译文：** 15 处全部正确。一条用词建议，不构成返工。
4. **扫描器：** 两处收紧正确，没有新的豁免缺口。
5. **偏差与观察：** `min-block-size: 42px` 是必要修正，应保留，方案漏写了它。Node 22 走查和 768 宽溢出 32 px 都不阻塞。

**请 PM 处理：**

1. 裁定 G2。
2. **登记一个独立缺陷（P2，与国际化无关）：** 运行详情的数据集名称输入框无法修改已有名称，新输入会被旧值盖回。合并基线 `cec4285` 已有相同写法。此为源码推断，未运行验证。建议本轮不修，附录 06 已要求 QA 顺带复现，且不计入 20 行。

**附录 06：** 完整 3A / 3B 已重锚到本候选，20 行、判据和阈值不变，第 18、19 行在 3A 为 NOT VERIFIED。QA 只需按附录 06 执行，其中已写明仍沿用的旧章节与固定版本。

**未独立取得的证据：** 红灯日志、R15 的 72 组原始测量和走查日志只在执行会话内，由新 3A 重新取证。首屏 JS 188.93 kB gzip 只登记，留 G4。

**核对：** 提交前 PR head 与 `i18n-01` 均为本候选，未漂移。

**未做：** 未改候选、冻结设计、旧附录或旧报告，未运行产品测试，未重跑 CI，未派 Execution 或 QA，未合并。

新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010 和 B3 均 HOLD。Design 停止。
