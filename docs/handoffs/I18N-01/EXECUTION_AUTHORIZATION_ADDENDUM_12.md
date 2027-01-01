# I18N-01 执行授权附录 12 · 返修 03（四项 P2 与修订历史时间）

PM · 2027-01-01 · Task `I18N-01-3A-REWORK-03` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-26=A`、`DEC-27=A`、`DEC-29=A`：** 用户 2027-01-01 22:41:38 CET 原话“批准 DEC26–29 全部按推荐”。背景见[决定文档](../../product/I18N-01_STAGE3A_9204b67_DECISIONS.md)，缺陷证据见[独立 QA 报告](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex) §8。

## 1. 执行者与起点

- 由提交 seq16 的**原执行窗口**继续，不新开。已有环境与克隆可复用，全程使用 Node 24。
- 起点为 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。开工和推送前各核对一次。

## 2. 白名单：仅 8 个已有文件

1. `src/i18n/locales/en.ts`
2. `src/i18n/locales/zh-CN.ts`
3. `src/features/research/submissions/components/ProjectSubmissions.tsx`
4. `src/features/research/submissions/components/SubmissionInspector.tsx`
5. `src/features/research/resources/components/ResourceInspector.tsx`
6. `src/styles.css`
7. `index.html`
8. `src/i18n/stage3a-remediation.test.tsx`

## 3. 改动

**P2-1 · 三处译词。** 使用已有的语境写法 `td(原文, 语境)` 与词典键 `原文|语境`（先例为 `Review|timeline`）。两份词典各新增以下 4 键，英文值与现有显示相同。

| 新键 | 中文 | 位置 |
| --- | --- | --- |
| `passed\|deadline` | 已过期 | `ProjectSubmissions.tsx` 中 `temporalStatus(d)` 的显示，原值为小写 |
| `Passed\|deadline` | 已过期 | `SubmissionInspector.tsx` 中 `label(temporalStatus(deadline))` 的显示，`label()` 会把首字母变为大写 |
| `Needs review\|requirement` | 需要复核 | `SubmissionInspector.tsx` 投稿要求状态的选项。选项的 `value` 不变 |
| `target\|link` | 投稿目标 | `ResourceInspector.tsx` 关联内容中两处 `item.entityType` 的显示 |

表中 `\|` 只是表格转义，实际键名用单个 `|`，例如 `passed|deadline`。原有的 `passed`、`Passed`、`Needs review`、`needs review`、`target`、`Target` 各键及译文不动。

**P2-2 · 任务页筛选栏。** `styles.css` 中 `.task-toolbar` 与 `.global-task-toolbar` 在 768 宽及以上自动换行，控件保持文字所需宽度且不低于 42 px 高。沿用文件末尾 `.resource-toolbar` 的已有写法。767 宽及以下的规则不变，面板和表格布局不变。

**P2-3 · 占位文字。** `zh-CN.ts` 中 `typed value` 的译文改为“参数值”。英文不变。这是旧键中唯一允许修改的译文。

**P2-4 · 标签页标题。** `index.html` 的 `<title>` 改为 `Personal Workspace`。不做按页面或按语言变化的标题，`index.html` 其余内容不动。

**O-3 的修订历史部分。** `SubmissionInspector.tsx` 的 `.revision-history` 中，`r.originalLocalDatetime` 显示时把 `T` 换成空格，例如 `2027-02-28 23:59:00 · AoE`。时区、备注和文本节点的分段保持原样，不换算时区，不改存储。

## 4. 回归（新增于第 8 个文件，先红后绿）

已有用例和断言不动。先在起点源码上运行并保留失败记录，失败原因须为对应缺陷。反例在起点即应通过。

| 编号 | 核对 |
| --- | --- |
| R20 | 截止已过时，机会详情与截止日期视图中文均为“已过期”，英文仍为 `Passed` / `passed`。反例：考试结果仍为“通过” |
| R21 | 投稿要求选项中文为“需要复核”，英文不变；选中后存储值仍为 `needs-review`。反例：学习模块仍为“需要复习” |
| R22 | 资料关联类型中文为“投稿目标”，英文仍为 `target`。反例：指标方向仍为“目标值” |
| R23 | 修订历史在两种语言下都不含 `T` 分隔的时刻，保留 `AoE` 与备注；存储的 `originalLocalDatetime` 不变 |
| R24 | 运行详情占位文字为“参数值”，英文为 `typed value`；`index.html` 标题为 `Personal Workspace` |

**R25 · 浏览器测量（不进测试套件）。** 本次生产构建，真实 Chromium，`/tasks` 与 `/research/projects/adaptive-agents/tasks`，双语，宽 1440、1280、1024、768、390、375，任务详情开和关，共 48 个状态：

- 所有可见筛选控件的文字和最长选项不截断。
- 主区不因筛选栏产生横向溢出。
- 1280 宽及以上，控件不被详情面板遮住。1280 以下面板为覆盖式抽屉，规则不变。
- 另在 1440 与 1024 宽核对“参数值”完整显示。

起点与修后各测一次，保留数值。

## 5. 不变项

冻结 20 行、判据和阈值，原 12 个测试文件，已有断言与 442 项测试，扫描器与豁免，服务、schema、种子、已存数据、依赖、锁文件、构建配置和 workflow。英文界面只有标签页标题和修订历史的时间写法会变。

附录 10 §3 的“同类漏译直接修”不适用于本单。其他发现只写入报告，不修。

**明确不做：** 旧版课程记录的考试时间原文（已知限制），O-4，REQ-006，REQ-007（日历投稿日期），投稿状态 `withdrawn` 的译词，768 宽会议浏览溢出。

## 6. 检查、提交与 CI

- 本地：typecheck、lint（0 错误，警告不多于 12）、build、全部测试、两份词典键集与占位符对等（预期各 1733 键）、`git diff --check`、原样 browser smoke。浏览器以普通用户运行，不得关闭沙箱。
- 一个普通提交，作者 `yu ziyi`，建议信息 `fix(i18n): correct contextual wording and task toolbar wrapping`。检查通过后推送一次，不 amend、不 rebase、不强推。
- 只用自然首次 CI，核对 exact head。失败则保留记录并停止，不重跑。
- 报告首屏 JS 实测值，留 G4 判断。

## 7. STOP

需要第 9 个文件；需要改变冻结标准或 §5 任一不变项；候选 SHA 漂移；R20 至 R24 在起点未按预期失败；首次 CI 失败；本地检查失败且原因不明或与本次改动无关。由本次改动引起、尚未推送的本地失败，正常修复并如实记录。

## 8. 交付

1. 在 `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex`，只写本次增量，不改已有报告。
2. PR #22 一条简短评论，写明“开发自测，不代表 G2 或独立 QA 结论”。
3. `docs/bus/EXECUTION_TO_PM.md` seq=17，re=PM_TO_EXECUTION.md@32，同一 task_id，DONE 或 STOP，附新 SHA、tree、测试数、体积与 CI run / job / attempt。随后停止，保留会话与原始日志。

## 9. 之后（DEC-29=A）

回报 DONE 且 PM 核对通过后，PM 直接派原设计窗做 G2 复审与 QA 重锚；G2 PASS 后，由另一个全新 Claude 云窗口做完整 3A。Execution 不启动 G2 或 QA。

范围或标准要变、任一步 STOP、CI 失败或 G2 建议返工时，停下由用户决定。连续授权止于下一次 3A 出结果。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。
