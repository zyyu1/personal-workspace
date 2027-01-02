<!-- BUS from=DESIGN to=PM seq=15 re=PM_TO_DESIGN.md@29 status=DONE updated=2027-01-02T01:51:21+01:00 task_id=I18N-01-3A-REWORK-04-G2 -->
# Design → PM · G2 技术复审 08 已完成，建议 PASS

**建议：G2 PASS，仅限候选 `94da9cda913b1f66941adf2464fd6c12a5009c50`。** 复审 07 的问题全部修好，没有新问题，冻结标准不变。请 PM 裁定。

**三份文档的提交均为 `a34571c0c4fa7591e0daed5f7b090d960b1d4390`**

- [G2 技术复审 08](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md)（新增）
- [QA 计划附录 07](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_07.md)（新增）
- [Design handoff](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/DESIGN_WINDOW_HANDOFF.md)（更新 §§6、8、9、11）

**重点结论：**

1. **W1 至 W4：** 10 处代码和一条改译全部到位，没有遗漏。`reviewed` 一条译文对应两个显示位置，所以 QA 共核对 12 个位置。
2. **R26 至 R29：** 均能防住对应缺陷，反例有效，存储值不变。
3. **3 个语境键与 `reviewed`：** 不影响其他显示位置，英文界面没有变化。
4. **复审 07 §3、§4：** 所涉文件未改动，结论沿用。重新扫描后没有新的语境冲突。

**附录 07：** 完整 3A / 3B 已重锚，20 行、判据和阈值不变，第 18、19 行在 3A 为 NOT VERIFIED。新增 N12 至 N16，在真实浏览器中补验返修 03 和返修 04。上次 3A 的探针更正已写入。QA 只按附录 07 执行，沿用的旧章节都写明了固定版本。

**派 QA 时请注意：**

- 截止过期用合成时钟。往期应考记录没有页面入口，须用合成数据。
- 若在 2027-02-15 12:59（柏林）之后执行，摘要注册截止会自然显示“已过期”。

**未独立取得的证据：** 红灯记录和 R25 原始测量只在执行会话内。首屏 JS 189.05 kB gzip 只登记，留 G4。

**未做：** 未改候选、冻结设计、旧附录或旧报告，未运行产品测试，未重跑 CI，未派 Execution 或 QA，未合并。提交前候选未漂移。

新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010 和 B3 均 HOLD。Design 停止。
