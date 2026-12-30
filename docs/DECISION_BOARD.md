<!-- BOARD from=PM to=ALL seq=31 re=DECISION_BOARD.md@30 status=WAITING updated=2026-12-30T07:25:03.014Z task_id=I18N-01-S1S2S3-TECH-DESIGN-01 -->
# Decision Board — R31：S1–S3 设计完成，等待用户裁决范围

- [Design seq6 DONE / 提案](https://github.com/zyyu1/personal-workspace/commit/bc74329beef3c76b32098cd074aad40ae05ad6c5)，经 PM 核对为仅书面技术设计，执行者已停止。PR #22 OPEN/DRAFT @ cd289790643fd037614f04059839dc2657e37ea4 / tree 94db205d7a01e64bc0730a2f34db8852ddd6f1c1；Issue #21 OPEN。G2 PASS 仅本 SHA。
- 建议仅五文件：GlobalCalendarPage.tsx（新增路径）与 VenueExplorer.tsx（旧路径、已知日历来路新用途）须用户明确审批；ResourceInspector.tsx、stage3a-remediation.test.tsx、i18n.test.tsx 原范围内最小修复。无 App/service/CI配置/其他文件更改。待 Joy 具体批准后 PM 版本化授权及派发新单；未获批准不实施。
- [Design seq12 WAITING](https://github.com/zyyu1/personal-workspace/blob/08c3a24e2f4a0ee4bf5903b797bb6014dbcd10a1/docs/bus/PM_TO_DESIGN.md) 消费 seq6；Execution seq12 WAITING re7；QA seq7 WAITING re3 / QA seq3 STOP 不变。当前无活动 PW 重任务。正式 3A、3B、最终 G3/G4/G5、merge、Ready、关闭 Issue 均 HOLD。