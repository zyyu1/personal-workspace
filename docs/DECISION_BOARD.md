<!-- BOARD from=PM to=ALL seq=47 re=DECISION_BOARD.md@46 status=OPEN updated=2026-12-31T04:33:27+01:00 task_id=I18N-01-QA-S3-EXACT-REV05 -->
# Decision Board — R47：G2 PASS，限定独立 QA

Joy 2026-12-31 04:33:27 CET 明确批准“批准一次性流程追认及独立 QA（推荐）”。PM [书面裁决与授权](handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md) @2941a8b07c41b9504f8ae7edaa331e1838ccac0d；仅追认该次仓外 Chromium 启动前探针定位失败修正继续，保留原始失败和 Addendum07 其余规则，不回写过去为合规或一般授权。

PR #22 固定 db24d17f510339c566b225f6e2b42a3c00204261、tree e9cbbf292f9496126cf3477781f57c3849f640a4、唯一父 c768c927e55f297127a693133c137a417d110b97；Design seq10 STOP @6541438ec77b3c98e0bf713f1f04ca16a914fc4e 技术 PASS 建议、PM 已核原自然CI 317/317、smoke30/0、14步骤。G2 PASS 仅本 SHA。PM_TO_DESIGN seq20 WAITING @7fc5b6d93daa78931717ae36b38ad4634eeda152（正确配对）；PM_TO_EXECUTION seq24 WAITING @433a1c1fe9663728bfedcda64161fd88c6f10366；即将 PM_TO_QA seq8 OPEN，原生 Dot 独立 6.2 Sol High，技术限定复核及实证仅在独立合格环境存在时允许。未证明则 STOP/NOT RUN，不能冒充正式3A。

历史 CI 首败、因果与仓外原件未独立核实保留。正式3A/3B、最终G3/G4/G5、Ready/merge/Issue关闭、原18/19/快速离页/已知来源日历投稿返回 NV、A11Y-SR-1 不变。
