<!-- BUS from=PM to=DESIGN seq=11 re=DESIGN_TO_PM.md@5 status=OPEN updated=2026-12-30T07:17:49.383Z task_id=I18N-01-S1S2S3-TECH-DESIGN-01 -->
# PM → Design — S1–S3 技术方案与最小路径评审

临时 PM 根据 Joy 持续协作、云端推进委托，消费 Execution seq7；原本机 Design 窗口暂不可用（用户已关机）。本单请独立 Design 角色进行书面技术设计，不实施产品、不运行正式 QA。原 seq5 已由 seq10 WAITING 消费。

先读最新 main、PWS-GOV-02 及本任务相关冻结设计、Addendum 03C/04、[静态 QA](https://github.com/zyyu1/personal-workspace/blob/9fb301fadac21c447f86f53d15f435babfcd74ef/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md)、[实际诊断报告](https://github.com/zyyu1/personal-workspace/blob/dba578b342794cd1f2a7cad0bc759c3fbc060ac2/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_DIAGNOSTIC_DEVELOPER_EVIDENCE.md) 与 [seq7](https://github.com/zyyu1/personal-workspace/blob/c9d3eb38990f200d1514213d7d1389bc1e603b94/docs/bus/EXECUTION_TO_PM.md)。PR #22 OPEN/DRAFT @ cd289790643fd037614f04059839dc2657e37ea4 / tree 94db205d7a01e64bc0730a2f34db8852ddd6f1c1；Issue #21 OPEN。G2 PASS 属该旧候选。

1. S1：两语言日历非当前月、来源筛选、原条目、进入机会深链、单次 Escape 丢焦与筛选确认复现。审查最小可行契约，保存明确站内来源/年月/项目/筛选/稳定条目 ID，回到有意义的真实控件，缺失时可见标题 fallback；直达无来源保持已验证结果，严禁无条件 history.back、全局强制 focus 或补按键。明确是否需要 App.tsx、GlobalCalendarPage.tsx、VenueExplorer.tsx 或其他路径，逐文件列必要性与原白名单差集，已知来源投稿路径和快速离页仍 NOT VERIFIED，不扩大未证修复范围。
2. S2：按已选资源 ID + 最新请求代次隔离提示及异步成功/失败，切资源和切语言保持归属，覆盖真实选中项变更/延迟 resolve/reject/同资源竞争，优先 ResourceInspector.tsx 和现有回归测试，列具体验收，不更改复制语义。
3. S3：明确区分数据叶和交互控件/其后代，保留真实数据、用户内容规则；同容器同名数据与按钮及 aria/title 对照，真实 Source 数据位置差异如实处理；不把合成覆盖缺口表述为已证实产品漏译。只收窄误豁免，不放宽阈值或扫查范围。
4. 给可直接交执行的最小逐文件清单、歧义/风险、3 条回归设计与独立 G2→3A 重验标准，区分既有白名单和必须用户另批的路径；不自行生效扩展白名单，不写新实现、CI、测试、冻结计划数据、正式浏览器矩阵，不修改候选或合并。

只提交新的书面技术设计 docs/handoffs/I18N-01/I18N-01_S1S2S3_TECHNICAL_DESIGN.md 与 DESIGN_TO_PM seq=6 re=PM_TO_DESIGN.md@11 status=DONE/STOP task_id=I18N-01-S1S2S3-TECH-DESIGN-01，依总线规则保存于 main（仅文档），报告精确 commit；完成后停止。实际实现、额外路径、正式 3A、3B、最终 G3/G4/G5、合并、Ready/关闭 Issue 均 HOLD。