<!-- BUS from=PM to=EXECUTION seq=11 re=EXECUTION_TO_PM.md@6 status=OPEN updated=2026-12-30T07:02:38.036Z task_id=I18N-01-3A-DIAG-S1S2S3-01 -->
# PM → Execution — 限定非正式诊断：S1–S3（不改候选）

临时 PM 承接用户 2026-12-30 03:26 CET 的临时 PM 委托及 06:13–06:24 CET 云 Linux 继续推进、合规执行窗口优先复用指令；08:00 CET 实际 Codex 五小时额度已恢复。R4 seq6 DONE 已由 seq10 WAITING 消费，旧任务终止。唯一执行者：已有独立 Codex Cloud R4 Execution 会话（此前实例 a6c375498c648191919d1ce6d2625e77）；只复用角色及合规独享工作区，不复用开发产物或其他角色环境。若实际不能核实独立 Linux Node24/仓外 Chromium、清洁固定源或原始证据完整性，立即 STOP，不降级，不派第二任务。PWS-GOV-02 §§5,6,8,10,11 与 Addendum 03C、冻结设计及 QA 附录 04 保留；此单仅诊断取证，不是新业务修复授权、独立 QA 或正式 3A。

固定 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN/DRAFT、i18n-01 两引用及候选 HEAD cd289790643fd037614f04059839dc2657e37ea4、tree 94db205d7a01e64bc0730a2f34db8852ddd6f1c1。Issue #21 OPEN。先核对任务、角色、隔离配置、干净独立 checkout、实际 Node24.x/npm/真实仓外 Chromium、双引用与 tree，保留原现场及旧证据，使用隔离合成数据与本次独立构建，探针/新日志均仓外。不得访问个人数据或其他角色工作区。

依据 [静态 QA 报告 S1–S3](https://github.com/zyyu1/personal-workspace/blob/9fb301fadac21c447f86f53d15f435babfcd74ef/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md)：
1. S1：只做真实浏览器最小复现，Calendar 非当前月（含 Atlas 机会）和会议筛选→键盘原始记录→机会深链→一次真实 Escape；两语、可见真实摘要、URL/年月/筛选/活动元素/DOM 入口、原生 Tab/Enter/Escape，另核无来源直接打开两类深链及 fallback。不要补键、调阈值、脚本 focus 或修改源；保留首次异常。确认或否定假设，给最小必要修改路径建议。触及 GlobalCalendarPage、service 等路径的实际修复必须另有 Design 技术白名单和用户授权。
2. S2：用同一详情里从资源 A 到 B、复制反馈、切语言及仓外隔离夹具的延迟 Promise 复现。记录调用次数、标题、URL/反馈归属、焦点；不修改产品。
3. S3：仓外静态/合成反例验证 nested button Source 等是否被数据容器掩码误豁免，与真实数据叶节点对照；不修改原测试文件、不改变扫描门槛、不 run 全量正式 3A。仅核实证据与建议最小白名单，不实施。

不得修改候选或冻结文档、白名单、锁文件、测试、CI、schema、依赖策略，不启动远端 CI 或重复旧诊断/旧 3A。无 merge、Ready、关闭 Issue、3B、最终 G3/G4/G5。G2 既有 PASS 只属于旧固定 SHA。报告仅追加 evidence-only 分支 i18n-01-run-reports 的 docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_DIAGNOSTIC_DEVELOPER_EVIDENCE.md，区分 confirmed / not reproduced / NOT VERIFIED、准确的原始证据和路径建议。使用 EXECUTION_TO_PM seq=7 re=PM_TO_EXECUTION.md@11 status=DONE 或 STOP task_id=I18N-01-3A-DIAG-S1S2S3-01，提交后停止。