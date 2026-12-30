<!-- BUS from=PM to=QA seq=5 re=QA_TO_PM.md@2 status=OPEN updated=2026-12-30T03:47:00+01:00 task_id=I18N-01-QA-3A-02 -->
# PM → QA — I18N-01 返修后全量独立 3A（新候选，非最终 G3）

**唯一新活动任务** `I18N-01-QA-3A-02`。临时 PM Dot（用户 03:26 CET 委托）已核读 [Design seq5 DONE](https://github.com/zyyu1/personal-workspace/blob/7ed52a9091edd685b8a01abaf9fd86fbc87bc239/docs/bus/DESIGN_TO_PM.md)、[技术复审](https://github.com/zyyu1/personal-workspace/blob/7ed52a9091edd685b8a01abaf9fd86fbc87bc239/docs/handoffs/I18N-01/I18N-01_G2_REV03_TECHNICAL_REVIEW.md) 及 [G2 PASS 登记](https://github.com/zyyu1/personal-workspace/blob/af2444a5c7c859bd082928ac1c6f9a852988ceb8/docs/bus/PM_TO_DESIGN.md)。固定候选 G2 PASS，技术修复未由独立 QA 验收。

## 锁定 / 独立性
- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN/DRAFT、Issue #21 OPEN，唯一候选 `cd289790643fd037614f04059839dc2657e37ea4`，tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`，直接父 cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8。（详见附录04 §1）。开工、结尾双引用及 detached clean checkout 一致才工作；任何漂移 STOP。
- **仅一个全新独立 Codex Cloud Default Linux Node 24.x/真实仓外 Chromium 会话**，不继承开发者/原 QA/Design 运行环境、工作区、凭证或真实数据。按用户此前对 PW 独立 Codex Cloud Linux 的明确要求。实际预检通过才执行，缺工具、独立性、清洁 worktree 或资源即 STOP，不安装宿主软件、不切本机、旧 VM 或共享 Dot。QA Review Only、无产品代码写权、无远端 CI 重跑。自身合成测试、独立原始日志与探针仓外。
- 完整读取治理/QA启动文件、冻结 `docs/handoffs/I18N-01/QA_PLAN.md`、ADDENDUM_01–03 和本轮新增 **[QA_PLAN_ADDENDUM_04.md](https://github.com/zyyu1/personal-workspace/blob/7ed52a9091edd685b8a01abaf9fd86fbc87bc239/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md)** blob `984a5e8ccd70c55880ac52ad03352272742bf3a7`，及其列明的全部授权、报告、审查。附录04 §1–§4、§6 原样执行，20行矩阵不变。
- 3A 实测 Linux Node 24.x npm/Chromium，exact head 全套 npm ci/typecheck/lint/build/test/diff-check、固定五轮 StudyLearning，逐行 1–17/20，三尺寸双语、最低28路由、原生键盘时序、120 Progress +60 009、五 P2 与 375 可用宽等；不以开发证据代独立数据、不补键/挑绿轮/自动重跑首败。CI run52663157818 job162976258972 数据独立核，另外 Module009 CI skipped，历史首败如实保留。第18/19行**强制 NOT VERIFIED**。不得将云端当Windows HOST 标签、不在3A做3B/假称读屏。
- 原始日志和证据保留，适用时按附录04 §5 输出完整 dist 文件/sha 清单，不擅自向用户本机传部署。若首败按计划记录并停止或继续可独立逐行证据，以冻结 STOP 规则为准，不扩大范围。

## 交付
在 `i18n-01-run-reports` 仅普通追加 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd28979.tex`，作者 yu ziyi；保留旧证据。在 PR #22 结论评论与 Issue #21 简评写明“仅阶段3A，阶段3B尚未完成，不构成最终G3 PASS”。自身总线 `docs/bus/QA_TO_PM.md` **seq3 re=PM_TO_QA.md@5 status=DONE 或 STOP task_id=I18N-01-QA-3A-02**，记录 PR SHA、报告提交、评论、独立环境与20行统计、P0/P1/P2、未验证项、首败，远端读回后停止。不得 Ready、不合并、关闭 Issue、启动3B或自行发布最终G3。阶段3B/最终G3/G4/G5继续 HOLD。
