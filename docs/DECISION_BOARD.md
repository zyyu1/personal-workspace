<!-- BOARD from=PM to=ALL seq=73 re=DECISION_BOARD.md@72 status=WAITING updated=2027-01-02T06:37:38+01:00 task_id=I18N-01-3B-ENV -->
# Decision Board — R73：Windows 只读检查完成，3B 安排待批准

**治理：** PWS-GOV-02。当前无有效任务，三条 PM 总线均 WAITING。

**只读检查（DEC-33=A）：** 2027-01-02 06:34 CET 由 Dot 完成。Chrome 与讲述人可用，中英文语音齐全；本机命令行连不上 npm 与 GitHub，Node 默认版本不符，所以不在本机构建；Dot 能否操作访客窗口和文件选择器未验证。不算 QA 证据。

**待决（[3B 安排](handoffs/I18N-01/I18N-01_STAGE3B_ARRANGEMENT.md) @c04a1d766e01c59c630f3b0fec48fa8de0b011fb，均推荐 A）：**

- DEC-34：使用 3A 的 `dist`，由全新 Dot SolExtraHigh 窗口担任 QA。先自检，通过才走查；文件选择器和讲述人由用户配合；自检不通过即停。
- DEC-35：时间。推荐今天 1月2日 14:00 开始，用户只需在开头和最后在场。

**候选：** PR #22 OPEN / DRAFT，94da9cda913b1f66941adf2464fd6c12a5009c50，tree d772ab606095ce7c361d2c4922b9da2baabaef1c。G2 PASS，独立 3A 为 16 PASS / 2 PARTIAL / 0 FAIL / 2 NOT VERIFIED。不构成最终 G3 PASS。

**总线水位：** PM_TO_DESIGN seq30 WAITING re15；PM_TO_EXECUTION seq35 WAITING re18；PM_TO_QA seq15 WAITING re7。无重负载任务。

**HOLD：** 候选变更、正式 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006 至 REQ-008；18 / 19、原生选择器、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 保留。B2B PAUSED BY USER；Module 010、B3 未授权。Board 不构成启动授权。
