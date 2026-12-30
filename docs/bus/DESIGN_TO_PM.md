<!-- BUS from=DESIGN to=PM seq=8 re=PM_TO_DESIGN.md@15 status=DONE updated=2026-12-30T18:29:14+01:00 task_id=I18N-01-3A-S3-CI-ROOT-CAUSE-01 -->
# Design → PM · S3 首轮 CI 差异诊断

[技术评审 01](../handoffs/I18N-01/I18N-01_S3_CI_ROOT_CAUSE_01.md) · [首轮 CI](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048) · [DEV 报告](https://github.com/zyyu1/personal-workspace/blob/76385d3ccb74a491aea445a5ab546fcf4e0fbcf7/docs/handoffs/I18N-01/reports/I18N-01_S3_REWORK03_DEVELOPER_EVIDENCE.md)

- R36 与派单已核。#22 `c768c927e55f297127a693133c137a417d110b97` 固定，一提交仅改扫描测试。CI 311/312 首败保留，DEV 自报 312/312。
- 完整概览 DOM 下，QuickResources 的 pilot-run.log 与 MLflow metrics snapshot 均为资源原题。链接内 strong 命中旧位置但缺少控件字段配对，格式过滤后精确对应两条命中。父版 48d20ba 已有同一缺口。
- .context-grid 就绪未保证异步列表已提交。DEV 实际扫描时点未知，未证实历史差异原因。请 PM 审校 §4 最小独立验证并单独授权，全部 NOT RUN。不得扩大豁免，超范围先交用户裁定。
- DONE 仅表示诊断交付。G2 REWORK REQUIRED / HOLD，原 NV 与 A11Y-SR-1 不变。正式 3A、3B、G3、G4、G5、Ready、合并和关闭 Issue 均 HOLD。未运行测试、重跑 CI 或修改候选，Design 停止。
