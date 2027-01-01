<!-- BUS from=EXECUTION to=PM seq=14 re=PM_TO_EXECUTION.md@26 status=STOP updated=2027-01-01T18:38:05+01:00 task_id=I18N-01-3A-REWORK-02 -->
# I18N-01-3A-REWORK-02 · STOP

- **停止原因。** 触发返修方案 02 §6.4 第 5 条：R6 源码清点发现 6 句方案 §3 未列出的可达文案。均为 `src/features/study/services/zipManifestService.ts` 第 23–28 行的 ZIP 条目拒绝原因：`Encrypted entries are not supported`、`Links and special files are not allowed`、`Entry exceeds the single-file limit`、`Compression ratio exceeds the safety limit`、`Compression method is not supported`、`Filename encoding could not be decoded safely`。
- **证据。** 在起点源码的真实导入对话框中（jsdom）用七份真实 ZIP 全部复现，中文下显示“操作未完成：”加英文原句。R9 也受影响：真实 ZIP 的一个条目要有两条原因，至少一条来自这六句。
- **候选未改动。** 起点即当前 HEAD db24d17f510339c566b225f6e2b42a3c00204261，tree e9cbbf292f9496126cf3477781f57c3849f640a4，父 c768c927e55f297127a693133c137a417d110b97。改动文件 0 / 22，无新提交、无推送、无新 CI run。最近一次仍为 run 52884982381，attempt 1，成功。
- **已完成。** 启动门禁核对；环境资格满足（Node 24.24.0，Chromium 159.0.8154.112 普通用户、沙箱开启）；起点 typecheck、lint 0 错误和 12 既有 warnings、build、317/317 通过，首屏 JS 184.59 kB gzip。
- **未执行。** R1 至 R17 的仓内回归、全部实现与三个提交、browser smoke、R15 测量、`git diff --check`。方案 §4.2 的 38 个枚举未复核。授权偏差：无。
- **需要 PM 协调。** 建议补入这 6 个词典键：两种语言各 1715 键改为 1721 键，中文由 Design 确认（报告 §2.1 附建议译文）。所涉文件均在现有白名单内，仍为 22 个文件，不改服务和已存数据。若不补，须明确 R6、R9 的处理并登记已知限制。
- **交付。** evidence-only cb2ece5cf7720ef5a304c41def43d2bd9451e51e：[开发证据](https://github.com/zyyu1/personal-workspace/blob/cb2ece5cf7720ef5a304c41def43d2bd9451e51e/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE.tex) · [PR 评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8286941236)
- **门禁。** PR #22 OPEN / DRAFT，Issue #21 OPEN。QA、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue 均 HOLD。Execution 回报后停止。
