# I18N-01 执行授权附录 13 · 返修 04（四处译词语境）

PM · 2027-01-02 · Task `I18N-01-3A-REWORK-04` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-30=A`：** 用户 2027-01-02 00:21:41 CET 原话“A：四项一次修齐（推荐）”，并沿用 `DEC-29=A` 的连续流程与停止条件。背景见[决定文档](../../product/I18N-01_G2_f6da7f9_DECISION.md)与 [Design 复审 07](https://github.com/zyyu1/personal-workspace/blob/464be205467ed9b2d3467efe054eed7206cdbabe/docs/handoffs/I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md) §1、§2、§4。

## 1. 执行者与起点

- 由提交 seq17 的**原执行窗口**继续，不新开。已有环境与克隆可复用，全程使用 Node 24。
- 起点为 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`f6da7f9db6e2a9b1cca56b235030c23366a1be0a`，tree `8fcabd2c33248139ea7b0d49895e480f3f5056d0`。开工和推送前各核对一次。

## 2. 白名单：仅 8 个已有文件

1. `src/i18n/locales/en.ts`
2. `src/i18n/locales/zh-CN.ts`
3. `src/features/research/experiments/components/ExperimentDetail.tsx`
4. `src/features/research/experiments/components/RunInspector.tsx`
5. `src/features/study/components/CourseWorkspace.tsx`
6. `src/features/study/components/StudyTabs.tsx`
7. `src/features/study/components/ExamsView.tsx`
8. `src/i18n/stage3a-remediation.test.tsx`

## 3. 改动

沿用已有的 `td(原文, 语境)` 写法。没有对应语境键时会取普通键，所以给整组标签传入语境不影响其他标签。

两份词典各新增以下 3 个键，英文值与现有显示相同：

- `Failed|run`：英文 `Failed`，中文“失败”
- `Notes|material`：英文 `Notes`，中文“笔记”
- `failed|exam`：英文 `failed`，中文“未通过”

| 项 | 改法 |
| --- | --- |
| **W1 · 运行状态** | `ExperimentDetail.tsx` 中 3 处 `td(title(run.status))` 改为 `td(title(run.status),'run')`；`RunInspector.tsx` 运行状态选项改为 `td(title(value),'run')`。选项的 `value` 不变 |
| **W2 · 阅读状态** | `zh-CN.ts` 中 `reviewed` 的译文由“已复核”改为“已读”。这是旧键中唯一允许修改的译文 |
| **W3 · 资料分类** | `CourseWorkspace.tsx` 中 `categoryLabel` 的 2 处显示，以及 `StudyTabs.tsx` 未启用页签的 1 处显示，改为 `td(label,'material')` |
| **W4 · 考试结果** | `ExamsView.tsx` 中 3 处 `t(' · result {result}',…)` 内的 `td(row.outcomeStatus)`、`td(row.sitting.outcomeStatus)` 传入语境 `'exam'`。录入选项和存储值不变 |

`Failed`、`failed`、`Notes`、`notes` 等原有各键及译文不动。实验详情的“备注”页签不改。

## 4. 回归（新增于第 8 个文件，先红后绿）

已有用例和断言不动。先在起点源码上运行并保留失败记录，失败原因须为对应缺陷。反例在起点即应通过。

| 编号 | 核对 | 反例 |
| --- | --- | --- |
| R26 | 实验概览、运行表、运行卡片和运行状态选项均为“失败”；英文仍为 `Failed`，存储值仍为 `failed` | 考试结果录入选项仍为“未通过” |
| R27 | 已读论文在项目概览的最近文献和从概览打开的论文详情中为“已读”；英文仍为 `reviewed` | 投稿要求选项仍为“需要复核” |
| R28 | 课程概览计数、资料分类下拉框、课程页签均为“笔记”，与导入向导一致；改选后存储值仍为 `notes` | 考试与习题表单的“备注”不变 |
| R29 | 结果为未通过的应考记录，在 3 处显示中均为“未通过”；英文仍为 `failed`，存储值不变 | 比较页对失败运行仍显示“失败” |

各例在切换英文再切回后仍正确，且不登记回退。

## 5. 不变项

冻结 20 行、判据和阈值，原 12 个测试文件，已有断言与 452 项测试，扫描器与豁免，服务、schema、种子、已存数据、样式、依赖、锁文件、构建配置和 workflow。英文界面不应有任何变化。

附录 10 §3 的“同类漏译直接修”不适用于本单。其他发现只写入报告，不修。

**明确不做：** 复审 07 §4 的其他用词建议和静态清单测试，投稿状态 `Withdrawn`、`Accepted` 的译词，旧版考试时间原文，O-4，REQ-006，REQ-007。

## 6. 检查、提交与 CI

- 本地：typecheck、lint（0 错误，警告不多于 12）、build、全部测试、两份词典键集与占位符对等（预期各 1736 键）、`git diff --check`、原样 browser smoke。浏览器以普通用户运行，不得关闭沙箱。
- 一个普通提交，作者 `yu ziyi`，建议信息 `fix(i18n): separate run, reading, material and exam wording`。检查通过后推送一次，不 amend、不 rebase、不强推。
- 只用自然首次 CI，核对 exact head。失败则保留记录并停止，不重跑。
- 报告首屏 JS 实测值，留 G4 判断。

## 7. STOP

需要第 9 个文件；需要改变冻结标准或 §5 任一不变项；候选 SHA 漂移；R26 至 R29 在起点未按预期失败；首次 CI 失败；本地检查失败且原因不明或与本次改动无关。由本次改动引起、尚未推送的本地失败，正常修复并如实记录。

## 8. 交付

1. 在 `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_04_DEVELOPER_EVIDENCE.tex`，只写本次增量，不改已有报告。
2. PR #22 一条简短评论，写明“开发自测，不代表 G2 或独立 QA 结论”。
3. `docs/bus/EXECUTION_TO_PM.md` seq=18，re=PM_TO_EXECUTION.md@34，同一 task_id，DONE 或 STOP，附新 SHA、tree、测试数、体积与 CI run / job / attempt。随后停止，保留会话与原始日志。

## 9. 之后

回报 DONE 且 PM 核对通过后，PM 直接派原设计窗做 G2 复审与 QA 重锚；G2 PASS 后，由另一个全新 Claude 云窗口做完整 3A。Execution 不启动 G2 或 QA。

范围或标准要变、任一步 STOP、CI 失败或 G2 建议返工时，停下由用户决定。连续授权止于下一次 3A 出结果。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
