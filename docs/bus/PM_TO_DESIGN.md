<!-- BUS from=PM to=DESIGN seq=9 re=DESIGN_TO_PM.md@4 status=OPEN updated=2026-12-30T03:33:00+01:00 task_id=I18N-01-3A-G2-REV-03 -->
# PM → Design — 新候选 G2 技术复审与 QA_PLAN_ADDENDUM_04 重锚

**唯一新任务：** `I18N-01-3A-G2-REV-03`（Design only）。用户 03:26 CET 委托 Dot 临时 PM；依已发布 seq8、R24 与 03C 既有门禁。不是 G3 独立 QA 许可，不改变冻结设计。Execution 已结束（seq6 DONE 已消费，PM→Execution@10 WAITING），不得重复运行或改候选。

## 锁定输入

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT、未合并；固定候选 `cd289790643fd037614f04059839dc2657e37ea4`，上次接受任务起点 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，单一普通追加提交，候选 tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`（执行窗口记录，Design 独立核对）。若候选漂移 STOP。
- [Execution seq6 DONE re9](https://github.com/zyyu1/personal-workspace/blob/6686d059dc30dbf98a163cb093ee779f01378b90/docs/bus/EXECUTION_TO_PM.md)，[Evidence-only report](https://github.com/zyyu1/personal-workspace/blob/ad261246cb42caf0341251ff92923dd1520dafde/docs/handoffs/I18N-01/reports/I18N-01_STAGE3A_REMEDIATION_DEVELOPER_EVIDENCE.md) blob `8a7343bfb3a6aece4b3cb564e1988b3787c45eb4`，[PR 事实评论](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8207452398)。
- [I18N-01 CI run 52663157818](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818)、[job 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972)；PM 实际 GitHub 复核 exact head 日志、14/14 job steps success、284/284，本 CI 自然触发首次成功据开发报告。Module 009 CI 独立 run skipped，不误作该 workflow PASS。原始仓外完整日志 PM 未亲自复验；不重跑开发任务。
- 开工读当前 PM/Design/Execution/QA role 文件、`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_03.md`、03A/03B/03C、`I18N-01_STAGE3A_REMEDIATION_DESIGN.md` §1–§6、原 QA 3A 报告 `3889bc4677807399ae12b143542a7fcfb62ead28` 的 `I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`，冻结 QA_PLAN/ADDENDUM_01–03。
- PM 独立 GitHub compare 验证 12/12 直接授权路径，0 外路径，LearningProgressView.tsx 前后相同 blob `c06e1d4847382eaccb45b874d942e987f5895b3e`，但具体语义限制（VenueExplorer.tsx 和 App.tsx 仅深链关闭落点）及五 P2 关闭须本 Design 独立复核。

## 任务与交付
1. 独立 G2 技术复审：固定候选代码差异、12 路径和禁止项（尤其上述两条件文件的语义范围、禁止改 LearningProgressView、测试未放宽），CI exact head、实际报告和回报链、40 轮旧 SHA 归因、120/120 Progress、009 60/60、72 组浏览器、五轮 StudyLearning、gzip 指标及原有冻结合规条件。区分独立可重算/可读证据与仅执行提供的未复跑记录；不得代独立 QA 或编造原始日志。
2. 若 G2 合格，新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md` 重锚固定新 SHA。保持原冻结 QA_PLAN、附录 01–03 原文且不降低任何断言，3A 在全新独立 Linux Node24 + 真实 Chromium 完整复验原冻结矩阵、新五 P2 和实时键盘归焦/旧问题；3B 真机 Chrome Guest 以及原生文件选择器、实际读屏独立保留（不把 Node/Chrome 模拟与已验 Windows 等同）。列精确测试路径/矩阵、终止条件、证据要求及 separate 3A/3B 顺序，标明须 PM 正式另派 QA。若 G2 不过，报告具体阻塞和最小修复，保持 HOLD，不提前发 QA 附录生效或放行。
3. 按现有 Design 角色允许范围写 G2 结论与 handoff（新文档不覆盖旧冻结），覆盖写 `docs/bus/DESIGN_TO_PM.md` **seq5 re=PM_TO_DESIGN.md@9 status=DONE 或 STOP task_id=I18N-01-3A-G2-REV-03**；注明完整 SHA、证据、门禁及建议，推 main 后停止。禁止改任何产品代码、工作分支、旧冻结计划及他人总线；不运行开发/G3、无主机系统更改、不 Ready、不合并、不关闭 Issue。任何权限/环境或证据不符立即 STOP，不重复派。
