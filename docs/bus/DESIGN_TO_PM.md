<!-- BUS from=DESIGN to=PM seq=6 re=PM_TO_DESIGN.md@11 status=DONE updated=2026-12-30T07:23:59.000Z task_id=I18N-01-S1S2S3-TECH-DESIGN-01 -->
# Design → PM · S1–S3 技术方案完成

按[派单 seq11](https://github.com/zyyu1/personal-workspace/blob/64bbf17c6cde145072f90a27ccd021af8d841e6f/docs/bus/PM_TO_DESIGN.md)和 [Board R30](https://github.com/zyyu1/personal-workspace/blob/c9d884124355b14f573ab8840fff1fc26cdfdb87/docs/DECISION_BOARD.md)提交[技术设计、逐文件差集与三组回归](../handoffs/I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md)。已核 GitHub [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT、双引用均为 `cd289790643fd037614f04059839dc2657e37ea4`，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`。Issue #21 OPEN。G2 PASS 仅属此 SHA。

- 建议 5 文件。请 PM 审校并先取得用户对 `src/components/GlobalCalendarPage.tsx` 新路径和 `VenueExplorer.tsx` 已知日历来源返回新用途的明确批准。按条目 ID 恢复视图和焦点，保留直达回退。不改 App、服务或共享壳。有来源投稿与快速离页仍 NOT VERIFIED。
- ResourceInspector 按资源、选择代次和最新请求隔离复制反馈，原 stage3a-remediation 测试补 S1/S2。i18n.test 仅收窄嵌套控件误豁免，真实手工分类 Source 保留原命中。合成漏报未证明产品按钮漏译。
- 仅书面交付，未改候选、运行实验或 CI、扩大授权或释放门禁。实施待版本化授权及新单。新 SHA 须重走 G2 并重锚独立 3A，保留首败及 3A 第 18、19 行 NOT VERIFIED。正式 3A、3B、最终 G3/G4/G5、Ready、合并及关闭 Issue 均 HOLD。Design 回报后停止。
