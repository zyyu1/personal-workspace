<!-- BUS from=PM to=DESIGN seq=27 re=DESIGN_TO_PM.md@13 status=OPEN updated=2027-01-01T23:03:34+01:00 task_id=I18N-01-3A-REWORK-03-G2 -->
# PM → Design · 返修 03 的 G2 独立技术复审与 QA 重锚

- **依据：** `DEC-26=A`、`DEC-27=A`、`DEC-29=A`，用户 2027-01-01 22:41:38 CET 原话“批准 DEC26–29 全部按推荐”。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`f6da7f9db6e2a9b1cca56b235030c23366a1be0a`，tree `8fcabd2c33248139ea7b0d49895e480f3f5056d0`。合并基线 `cec428511eec1060f838feece68f8c32cc83e74d`；上一次完整 3A 的候选 `9204b671be80e4fd56c8e2bc817ce3f198add2b4`，为本候选的直接父提交。
- **待审增量：** 一个提交，8 个已有文件，+128 / −7。
- **自然首次 CI：** run 53205246716，job 164761320175，attempt 1，成功，452/452，smoke 30 项 0 失败。同一 SHA 的 `Module 009 CI` run 53205246775 为 skipped，不计为成功。
- **对照依据：** [执行授权附录 12](https://github.com/zyyu1/personal-workspace/blob/2ad190e4e933d33d9bd0d01e68890b32034c1887/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_12.md)，[上次 3A 报告](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex) §8 至 §11，[决定文档](../product/I18N-01_STAGE3A_9204b67_DECISIONS.md)。
- **开发证据：** [返修 03](https://github.com/zyyu1/personal-workspace/blob/98a5a03434c5278321b2aa3ca5fdabe9debc6c5c/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex) @98a5a03434c5278321b2aa3ca5fdabe9debc6c5c。

PM 已核提交链、文件范围、原 12 个测试同 blob、已有测试无删改、不变项和 CI 原始日志。红灯记录与 R25 测量只见报告，原始日志在执行会话内。

## 第一步 · G2 独立技术复审

新增 `docs/handoffs/I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md`，直接读候选源码得出结论，给出**建议 PASS 或建议返工**。重点：

1. 实现是否完整符合附录 12，R20 至 R24 能否防住对应缺陷，反例是否有效。这些译文由 PM 拟定，请确认用词与语境。
2. 两个任务筛选栏的样式在 768 宽及以上是否影响其他页面或 767 宽及以下的规则。
3. **译词语境复查：** 同一词典键用于多个含义的情况，连续两次 3A 都有发现。请对候选全部词典键做一次静态复查，列出仍会在可达界面上造成误解的用例。PM 此前只查了 227 个简短状态词，已知剩余项为投稿状态 `withdrawn`（显示“已退考”），目前没有入口或数据。
4. 限制：`ResourceInspector` 中带链接的关联类型目前走不到，没有单独测试；英文占位文字 `parameter key`、`typed value` 仍被截断，英文不在第 14 行范围内。首屏 JS 189.00 kB gzip 只登记，随 G4 呈报。

只影响用词、不影响含义的意见列为建议，不单独构成返工。

## 第二步 · QA 重锚（仅在建议 PASS 时进行）

新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_07.md`，把完整 3A / 3B 重锚至固定候选：

- 冻结的 20 行、判据和阈值不变；18、19 在 3A 为 NOT VERIFIED。仍为完整 3A，不缩减。
- **能单独照着执行。** 沿用附录 04、05、06 的内容写明固定版本和具体章节。
- 更新提交链（14 个）、文件数、CI、测试数（452，其中返修测试 110）、词典键数（1733）、体积和报告文件名 `I18N-01_INDEPENDENT_QA_STAGE3A_f6da7f9.tex`。
- 补入 P2-1 至 P2-4 与修订历史时间的真实浏览器复验。截止过期用合成时钟。任务筛选栏覆盖两个页面、双语、面板开关和 1440 / 1280 / 1024 / 768 / 390 / 375 宽。
- 第 8 行照实判定。旧版课程记录的考试时间原文为用户已接受的已知限制（DEC-27=A）；若仅因此不给 PASS，须明确写出。
- REQ-006、REQ-007、O-4 不计入 20 行，已复现过，不要求重做。
- 环境与附录 06 §2 相同。吸收上次 3A 报告中的探针更正，减少重复试错。

## 第三步 · 更新 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md`

## 边界

- 只写上述文档和 `DESIGN_TO_PM.md`。不改候选、冻结设计、旧附录和旧报告；不运行产品测试，不重跑 CI，不派 Execution 或 QA。
- 建议返工，或重锚需要改变冻结标准：写 STOP 回 PM，列出问题、严重度和最小修复范围，不写附录 07。候选 SHA 漂移同样 STOP。

## 回报

`docs/bus/DESIGN_TO_PM.md` seq=14，re=PM_TO_DESIGN.md@27，同一 task_id，DONE 或 STOP，附各文件提交 SHA 与 G2 建议；然后停止。

G2 由 PM 裁定。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
