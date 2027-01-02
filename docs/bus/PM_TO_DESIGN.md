<!-- BUS from=PM to=DESIGN seq=29 re=DESIGN_TO_PM.md@14 status=OPEN updated=2027-01-02T01:32:44+01:00 task_id=I18N-01-3A-REWORK-04-G2 -->
# PM → Design · 返修 04 的 G2 独立技术复审与 QA 重锚

- **依据：** `DEC-30=A`，用户 2027-01-02 00:21:41 CET 原话“A：四项一次修齐（推荐）”；连续流程沿用 `DEC-29=A`。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`。直接父 `f6da7f9db6e2a9b1cca56b235030c23366a1be0a`；合并基线 `cec428511eec1060f838feece68f8c32cc83e74d`；上一次完整 3A 的候选 `9204b671be80e4fd56c8e2bc817ce3f198add2b4`。
- **待审增量：** 一个提交，8 个已有文件，+144 / −10。
- **自然首次 CI：** run 53220584865，job 164809989601，attempt 1，成功，469/469（i18n 126、返修 127、StudyLearning 24），smoke 30 项 0 失败。同一 SHA 的 `Module 009 CI` run 53220584868 为 skipped，不计为成功。
- **对照依据：** [附录 13](https://github.com/zyyu1/personal-workspace/blob/a8eec5d07e89bdfd7e430bec5aa47061cc3746e7/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_13.md)、[附录 12](https://github.com/zyyu1/personal-workspace/blob/2ad190e4e933d33d9bd0d01e68890b32034c1887/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_12.md)、[复审 07](https://github.com/zyyu1/personal-workspace/blob/464be205467ed9b2d3467efe054eed7206cdbabe/docs/handoffs/I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md)、[上次 3A 报告](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex)。
- **开发证据：** [返修 04](https://github.com/zyyu1/personal-workspace/blob/66d82c1fe7519a1aad4be9278fe53c2315fe8245/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_04_DEVELOPER_EVIDENCE.tex) @66d82c1fe7519a1aad4be9278fe53c2315fe8245、[返修 03](https://github.com/zyyu1/personal-workspace/blob/98a5a03434c5278321b2aa3ca5fdabe9debc6c5c/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex)。

PM 已核提交链、文件范围、原 12 个测试同 blob、已有测试无删改、不变项和 CI 原始日志。红灯记录只见报告，原始日志在执行会话内。四处译词没有真实浏览器截图。

## 第一步 · G2 独立技术复审

新增 `docs/handoffs/I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md`，直接读候选源码得出结论，给出**建议 PASS 或建议返工**。重点：

1. W1 至 W4 是否完整符合附录 13，共 10 处显示有无遗漏；R26 至 R29 能否防住对应缺陷，反例是否有效。
2. 新增 3 个语境键和 `reviewed` 的改译是否影响其他显示位置。
3. 复审 07 §3、§4 对未改动部分的结论可以沿用，写明依据即可；只需确认本次增量没有引入新的语境问题。

首屏 JS 189.05 kB gzip 只登记，随 G4 呈报。只影响用词、不影响含义的意见列为建议，不单独构成返工。

## 第二步 · QA 重锚（仅在建议 PASS 时进行）

新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_07.md`，把完整 3A / 3B 重锚至固定候选：

- 冻结的 20 行、判据和阈值不变；18、19 在 3A 为 NOT VERIFIED。仍为完整 3A，不缩减。
- **能单独照着执行。** 沿用附录 04、05、06 的内容写明固定版本和具体章节。
- 更新提交链（15 个）、累计 62 个文件、CI 历史、测试数（469）、词典键数（1736）、体积和报告文件名 `I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex`。
- **补入返修 03 与返修 04 的真实浏览器复验**，两者都尚无独立 QA 证据：
  - 返修 03：P2-1 至 P2-4 与修订历史时间。截止过期用合成时钟。任务筛选栏覆盖两个页面、双语、面板开关和 1440 / 1280 / 1024 / 768 / 390 / 375 宽。
  - 返修 04：W1 至 W4 共 10 处显示及反例，双语。
- 第 8 行照实判定。旧版课程记录的考试时间原文为用户已接受的已知限制（DEC-27=A）；若仅因此不给 PASS，须明确写出。
- REQ-006、REQ-007、O-4 不计入 20 行，已复现过，不要求重做。复审 07 §4 中未做的用词建议列为已知，不算新缺陷。
- 环境与附录 06 §2 相同。吸收上次 3A 报告中的探针更正，减少重复试错。

## 第三步 · 更新 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md`

## 边界

- 只写上述文档和 `DESIGN_TO_PM.md`。不改候选、冻结设计、旧附录和旧报告；不运行产品测试，不重跑 CI，不派 Execution 或 QA。
- 建议返工，或重锚需要改变冻结标准：写 STOP 回 PM，列出问题、严重度和最小修复范围，不写附录 07。候选 SHA 漂移同样 STOP。

## 回报

`docs/bus/DESIGN_TO_PM.md` seq=15，re=PM_TO_DESIGN.md@29，同一 task_id，DONE 或 STOP，附各文件提交 SHA 与 G2 建议；然后停止。

G2 由 PM 裁定。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
