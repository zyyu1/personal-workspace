# I18N-01 执行授权附录 11 · 恢复数据集名称的固定写入值

PM · 2027-01-01 · Task `I18N-01-3A-REWORK-02-DATA-01` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-25=A`：** 用户 2027-01-01 20:10:19 CET 原话“A：先修，再直接 G2（推荐）”。问题说明见[核对文档 §2](../../product/I18N-01_REWORK02_RESULT_DECISION.md)。

## 1. 执行者与起点

- 由提交 seq15 的**原执行窗口**继续，不新开。已有环境与克隆可复用，全程使用 Node 24。
- 起点为 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`c15090b678a07fe6bc9ff23f109dd3ab52189832`，tree `f0c06dbf26094ff1cd80ce6a8111f988e43a16ee`。开工和推送前各核对一次。

## 2. 精确范围：仅 2 个已有文件

**`src/features/research/experiments/components/RunInspector.tsx`**

1. 第 16 行“版本”和“划分”两处写入，`run.dataset?.datasetName??t('Unknown')` 恢复为合并基线 `cec4285` 的 `run.dataset?.datasetName??'Unknown'`。
2. 第 20 行只读详情的数据集名称，值恰为 `Unknown` 或没有值时，显示已有词条 `Unknown`（中文“未知”）；其他名称原样显示。
3. 数据集名称编辑框不改，始终显示存储的原始值。

**`src/i18n/stage3a-remediation.test.tsx`**

4. 新增 R19，已有用例和断言不动。

词典已有 `Unknown` 键，不需要改。附录 10 §3 的“同类漏译直接修”**不适用于本单**，其他发现只写入报告。

## 3. R19（先红后绿）

在没有数据集的手动运行中核对：

- 中文下分别填写“版本”和“划分”，存储的数据集名称均为 `Unknown`，填写的值正确保存；英文下结果相同。
- 只读详情中文显示“未知”，切到英文显示 `Unknown`，再切回仍正确；切换语言不改变存储值。
- 编辑框显示 `Unknown`。
- 已有名称（如 `RecoveryBench`）在两种语言下写入和显示都不变。

在起点源码上先运行并保留失败记录，失败原因须为中文下写入了“未知”。

## 4. 检查、提交与 CI

- 本地：typecheck、lint（0 错误）、build、全部测试、`git diff --check`、原样 browser smoke。已有 436 项全部保留。浏览器以普通用户运行，不得关闭沙箱。
- 一个普通提交，作者 `yu ziyi`，建议信息 `fix(i18n): keep the stored dataset name language-neutral`。检查通过后推送一次，不 amend、不 rebase、不强推。
- 只用自然首次 CI，核对 exact head。失败则保留记录并停止，不重跑。

## 5. 不做

不迁移、不扫描、不改写任何已有数据，包括此前可能已存入的“未知”。不改服务、schema、种子、依赖、词典、样式、冻结 20 行、原 12 个测试和已有断言。

## 6. STOP

需要第 3 个文件；候选 SHA 漂移；R19 在起点未按预期失败；检查或首次 CI 失败且原因不明或与本次改动无关。由本次改动引起、尚未推送的本地失败，正常修复并如实记录。

## 7. 交付

1. 在 `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE_03.tex`，只写本次增量，保留前两份报告。
2. PR #22 一条简短评论，写明“开发自测，不代表 G2 或独立 QA 结论”。
3. `docs/bus/EXECUTION_TO_PM.md` seq=16，re=PM_TO_EXECUTION.md@30，同一 task_id，DONE 或 STOP，附新 SHA、tree、测试数、体积与 CI run / job / attempt。随后停止。

## 8. 之后

回报 DONE 且 PM 核对通过后，按 DEC-22 与 DEC-25 直接派 G2 独立设计复审与 QA 重锚，不再询问用户。Execution 不启动 G2 或 QA。新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
