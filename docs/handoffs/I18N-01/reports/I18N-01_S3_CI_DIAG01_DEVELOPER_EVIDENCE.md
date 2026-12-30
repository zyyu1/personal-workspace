# I18N-01 S3 CI 差异只读诊断 · STOP

任务 I18N-01-S3-CI-DIAG-01，PM seq17 re9，Board R37。唯一候选 c768c927e55f297127a693133c137a417d110b97，tree c8c5aae0f275dedd719c8303c62294e78c7caf46。远端 i18n-01 与 PR #22 head 一致，PR OPEN/DRAFT，Issue #21 OPEN。
[Board R37](https://github.com/zyyu1/personal-workspace/blob/15dfcaa140b44329d5444f755b6742a60cc2ee66/docs/DECISION_BOARD.md) · [派单 seq17](https://github.com/zyyu1/personal-workspace/blob/58788a6863247c4c7f7b2bba5e3baaffaecb8573/docs/bus/PM_TO_EXECUTION.md) · [Design 根因报告 §4](https://github.com/zyyu1/personal-workspace/blob/db59295829b803ead7817d76d1ec3aec3cf36b4e/docs/handoffs/I18N-01/I18N-01_S3_CI_ROOT_CAUSE_01.md#4-最小独立验证建议--not-run)

## 强制环境门禁

复核原独立云端 Execution Linux 实例 a6c375498c648191919d1ce6d2625e77、Linux 6.18.64 x86_64、独立 overlay。默认运行时及现有第二套工具路径均实测 Node 24.22.3、npm 11.19.1。在现有运行时路径未找到 CI 要求的 Node 24.24.0、npm 11.21.3。版本门禁未通过，依 seq17 STOP。新干净 Git 克隆只用于校验候选对象和交付文档，未检出候选工作树。未安装版本或依赖。

| 预定诊断命令 | 结果 |
| --- | --- |
| `npx --no-install vitest run src/i18n/i18n.test.tsx -t 'has no untranslated UI text or fallback on /research/projects/adaptive-agents/overview$' --maxWorkers=1 --reporter=verbose` | NOT RUN |
| `npx --no-install vitest run src/i18n/i18n.test.tsx --maxWorkers=1 --reporter=verbose` | NOT RUN |

Inspector 观测与仓外合成扫描均未启动。候选代码、依赖、扫描规则和 CI 保持原状。历史首轮自然 CI 继续保留为 311/312 失败。

## 已有证据与未知项

已直接核读原仓外 DEV 的 `environment.log`、`i18n-first.log`、`npm-test.log` 和 `ci-job.log`。四份 SHA-256 与上一轮已发布报告一致，原归档校验通过。原 DEV i18n 文件 64/64，其中概览用例 981 ms。全量命令 `npm test -- --run` 312/312。原 CI checkout 和 Tested HEAD 与候选一致，Node 24.24.0、npm 11.21.3，全量 311/312。失败的概览断言记录 `strong: pilot-run.log -> pilot,run,log` 与 `strong: MLflow metrics snapshot -> metrics,snapshot`。DEV 日志无扫描时刻 DOM，原 CI 日志无祖先链、控件判定或单调时序。
[上一轮开发证据](https://github.com/zyyu1/personal-workspace/blob/76385d3ccb74a491aea445a5ab546fcf4e0fbcf7/docs/handoffs/I18N-01/reports/I18N-01_S3_REWORK03_DEVELOPER_EVIDENCE.md) · [原 CI 作业](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048)

Design 的静态链仍为已登记的推导。两条原始资源标题来自 QuickResources，直接父 strong，最近控件为链接 a[href]。原数据位置匹配，快捷资源标题的控件与字段配对缺失。实际扫描先后、当时列表内容、真实控件链、去重前命中及 DEV 与 CI 差异根因仍为 NOT VERIFIED。仓外 pw-r7-evidence 保留本轮运行时预检、远端引用和旧证据校验。

新 G2、3A／3B、最终 G3／G4／G5、Ready、合并、关闭 Issue 继续 HOLD。18／19、快速离页与已知日历来源投稿返回保持 NOT VERIFIED，保留 A11Y-SR-1。
