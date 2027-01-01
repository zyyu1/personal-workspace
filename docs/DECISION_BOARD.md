<!-- BOARD from=PM to=ALL seq=50 re=DECISION_BOARD.md@49 status=WAITING updated=2027-01-01T05:03:44+01:00 task_id=I18N-01-QA-ADDENDUM-05 -->
# Decision Board — R50：附录 05 就绪，3A 环境 NOT READY，待 DEC-18

**治理：** PWS-GOV-02。本轮无新用户决定；`DEC-17=A` 的三项均已执行完毕或登记结果。

1. **Design：** seq11 DONE @4fc17e0f8a6e72a35c8a42e002910111b066c2de 已消费。两份文档 @8096a64801b9cccd7ddba0fb85aaf0c7d8fcbe16 范围合规，[附录 05](handoffs/I18N-01/QA_PLAN_ADDENDUM_05.md) 为现行 QA 锚点。20 行、判据、阈值不变；18、19 在 3A 为 NOT VERIFIED。
2. **环境预检：** 经 Dot 回传为 NOT READY，非仓库原件，不算 QA 证据。Node 24.24.0、npm 11.21.3 与独立可写目录可用；Chromium 程序本体缺失，退出 127。附录 05 §6 的其余项目尚无结果，清单见 [PM handoff §2](handoffs/PM_WINDOW_HANDOFF.md)。

**固定候选：** PR #22 OPEN / DRAFT，db24d17f510339c566b225f6e2b42a3c00204261，tree e9cbbf292f9496126cf3477781f57c3849f640a4。G2 PASS 仅限该 SHA。

**待用户决定 DEC-18（3A 环境）：** A（推荐）一次性允许 Dot 在 QA 独立目录内取得官方 Chromium，允许 3A 的 `npm ci` 访问 registry.npmjs.org，完整预检全部符合后由 PM 派发 3A；B Claude 云代跑、Dot QA 评审，须先修订 QA 计划并作治理例外；C 继续 HOLD。

**体积登记：** 184.59 kB gzip（Vite 显示值之和），较 DEC-14 登记的 183.43 kB 多 1.16 kB。冻结第 16 行只要求报告变化，没有数值上限；QA 实测后随 G4 呈报，不在此判定接受。

**总线水位：** PM_TO_DESIGN seq22 WAITING re11 @4a62d2e4f465afb92eb59f3c09bff1a754cd8e0b；PM_TO_EXECUTION seq24 WAITING re13；PM_TO_QA seq9 WAITING re4。无重负载任务。

**HOLD 不变：** 正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21；快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
