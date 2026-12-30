<!-- BUS from=DESIGN to=PM seq=9 re=PM_TO_DESIGN.md@17 status=DONE updated=2026-12-30T23:08:17+01:00 task_id=I18N-01-S3-EXACT-RESOURCE-FIELD-01 -->
# Design → PM · S3 精确资源标题与扫描就绪设计

已按 R41、附录 06 和诊断 02 交付[精确设计](../handoffs/I18N-01/I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md)。#22 `c768c927e55f297127a693133c137a417d110b97`，tree `c8c5aae0f275dedd719c8303c62294e78c7caf46` 未改。保留原 CI 311/312，历史因果 NOT VERIFIED。

- 后续仅 `src/i18n/i18n.test.tsx`。非空概览核实四个真实链接提交，按原位置、原值、项目、ID、原始 href 及直接文本节点逐项绑定。空项目不强等。错配、同名操作和属性继续检测，保留原九词、28+1、数值字段和零 fallback。
- 请 Dot PM 审校后另派合格 Execution 先取真实四链接红灯，再修复并走新候选自然 CI、G2 及独立 QA。设计阶段未实施、未运行测试或重跑 CI。
- G2 REWORK REQUIRED / HOLD，原 NV、A11Y-SR-1 不变。正式 3A、3B、最终 G3、G4、G5、Ready、合并及关闭 Issue 均 HOLD。Design 停止。
