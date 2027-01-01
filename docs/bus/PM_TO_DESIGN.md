<!-- BUS from=PM to=DESIGN seq=25 re=DESIGN_TO_PM.md@12 status=OPEN updated=2027-01-01T20:34:37+01:00 task_id=I18N-01-3A-REWORK-02-G2 -->
# PM → Design · 返修 02 的 G2 独立技术复审与 QA 重锚

- **依据：** `DEC-22=A`、`DEC-25=A`（用户 2027-01-01 20:10:19 CET 原话“A：先修，再直接 G2（推荐）”）。
- **固定候选：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。合并基线 `cec428511eec1060f838feece68f8c32cc83e74d`；上一次完整 3A 的候选 `db24d17f510339c566b225f6e2b42a3c00204261`。
- **待审增量：** `db24d17` 之后四个提交 `f4f16a6f7ae24dc80091fa34d9a47bfca021e82d`、`669499d528dd4f0865a382608621704e8817fe11`、`c15090b678a07fe6bc9ff23f109dd3ab52189832`、`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，共 22 个已有文件。
- **自然首次 CI：** run 53186494183，job 164701842572，attempt 1，成功，442/442，smoke 30 项 0 失败。
- **对照依据：** [返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md)，执行授权附录 [08](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_08.md)、[09](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md)、[10](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_10.md)、[11](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_11.md)。
- **开发证据：** [02](https://github.com/zyyu1/personal-workspace/blob/b7e39c17a1327275fb016b387a6dd71f9877d498/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_02.tex)、[03](https://github.com/zyyu1/personal-workspace/blob/20c206141ed5efc56c0018cfbae9b1193776c652/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_03.tex)；seq14 的 [STOP 报告](https://github.com/zyyu1/personal-workspace/blob/cb2ece5cf7720ef5a304c41def43d2bd9451e51e/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE.tex)。

PM 已核提交链、文件范围、原 12 个测试同 blob 和 CI 原始记录。红绿对照、R15 测量与走查只见报告，原始日志在执行会话内。

## 第一步 · G2 独立技术复审

新增 `docs/handoffs/I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md`，直接读候选源码得出结论，给出**建议 PASS 或建议返工**。重点：

1. 实现是否完整符合方案与附录，R1 至 R19 能否真正防住对应缺陷，已有断言有无放宽。
2. 显示与存储的边界：翻译文本不得进入存储。抽查全部写入路径，不只看 `RunInspector`。
3. 附录 09、10 和执行方直接修复的译文。这些不是 Design 拟定的，逐条确认用词与语境。
4. 扫描器两处收紧是否正确，有无新的豁免缺口。
5. 偏差与观察：`min-block-size: 42px`；界面走查在 Node 22 下完成；768 宽会议浏览既有的 32 px 横向溢出。首屏 JS 188.93 kB gzip 只登记，随 G4 呈报，不在此判定接受。

只影响用词、不影响含义的意见列为建议，不单独构成返工。

## 第二步 · QA 重锚（仅在建议 PASS 时进行）

新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_06.md`，把完整 3A / 3B 重锚至固定候选：

- 冻结的 20 行、判据和阈值不变；18、19 在 3A 为 NOT VERIFIED。
- **能单独照着执行。** 沿用附录 04、05 的内容写明固定版本和具体章节，不让 QA 自行判断几份附录的先后。
- 更新提交链、文件数、CI、测试数（442）、词典键数（1729）、体积和报告文件名。
- 补入真实浏览器复验：P1-1、P2-1 至 P2-6、O-1、O-2、附录 10 的 11 项、执行方直接修复项、R15 尺寸，以及中英两种界面执行同一写入操作后存储一致（含数据集名称）。
- 环境按 Claude 云写：自带 Node 24 与 Chromium，普通用户运行，沙箱开启，`npm ci` 仅访问 `registry.npmjs.org`。保留一次性自查，符合即继续。

## 第三步 · 更新 `docs/handoffs/DESIGN_WINDOW_HANDOFF.md`

## 边界

- 只写上述文档和 `DESIGN_TO_PM.md`。不改候选、冻结设计、旧附录和旧报告；不运行产品测试，不重跑 CI，不派 Execution 或 QA。
- 建议返工，或重锚需要改变冻结标准：写 STOP 回 PM，列出问题、严重度和最小修复范围，不写附录 06。候选 SHA 漂移同样 STOP。

## 回报

`docs/bus/DESIGN_TO_PM.md` seq=13，re=PM_TO_DESIGN.md@25，同一 task_id，DONE 或 STOP，附各文件提交 SHA 与 G2 建议；然后停止。

G2 由 PM 裁定。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
