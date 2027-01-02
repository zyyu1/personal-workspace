# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **当前 PM：** 自 2027-01-01 04:22:02 CET 起由 Claude PW PM 窗口唯一担任（`DEC-17=A`）；此前临时接替 PM 的 Dot 不再写 PM 文件。
- **执行授权：** 当前无有效执行授权。附录 08–13 已执行完毕，见 [`I18N-01`](./I18N-01/) 目录。
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2027-01-02T07:01:12+01:00（Board R74）：DEC-34=A（3B 方式）；3B 时间由用户另约。候选 `94da9cda913b1f66941adf2464fd6c12a5009c50` 的 G2 PASS 与独立 3A（16 / 2 / 0 / 2）有效。当前只有文件包准备可由原 3A QA 会话先做。正式 3B、最终 G3 / G4 / G5 HOLD。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 新 SHA 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`94da9cda913b1f66941adf2464fd6c12a5009c50`；Issue #21 OPEN | **G2 PASS；3A 完成，P2=2 已获准延期；3B 准备中**（3B、最终 G3 / G4 / G5 **HOLD**） | 用户确定 3B 时间 → PM 发布 seq16 |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **唯一有效事项：** `I18N-01-3B-PKG`，依据[文件包准备任务](./I18N-01/I18N-01_STAGE3B_PACKAGE_TASK.md)，由原 3A QA 会话把 `dist` 原样打包交给用户。不是 QA，不占用总线，不接触 Windows，不依赖 3B 时间。三条 PM 总线均 WAITING。
- **3B 方式已定，时间未定：** 见 [3B 安排](./I18N-01/I18N-01_STAGE3B_ARRANGEMENT.md)。`I18N-01-3B-ENV` 只读检查已完成：Chrome 与讲述人可用；本机不构建，PM 核准使用 3A 的 `dist`；Dot 能否操作访客窗口未验证，3B 先自检。
- **3A 结果（`94da9cd`）：** PARTIAL 第 8、14 行，NOT VERIFIED 第 18、19 行，其余 PASS。第 8 行仅因 DEC-27=A 的已知限制。P2：文献页打开详情时筛选按钮被挤压遮挡；运行详情两个时间框重叠，均为合并基线已有。[报告](https://github.com/zyyu1/personal-workspace/blob/9468a976dc9a0156fb7e29e19ae5d751471ee082/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex) @9468a976dc9a0156fb7e29e19ae5d751471ee082。QA 自报两处命令重叠，已接受，随 G4 列出。处置见[决定文档](../product/I18N-01_STAGE3A_94da9cd_DECISIONS.md)。
- **当前 G2：** PASS，仅限 `94da9cda913b1f66941adf2464fd6c12a5009c50`。依据 Design seq15 @1f52491e34f6e8fb49add63b41865108d21b88e1、[技术复审 08](./I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md) 与 PM 核对。现行 QA 计划为[附录 07](./I18N-01/QA_PLAN_ADDENDUM_07.md)，均 @a34571c0c4fa7591e0daed5f7b090d960b1d4390。
- **返修 04：** Execution seq18 DONE @f29beb3a88742a75174c302281ef53512cb0e3ad，[开发证据](https://github.com/zyyu1/personal-workspace/blob/66d82c1fe7519a1aad4be9278fe53c2315fe8245/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_04_DEVELOPER_EVIDENCE.tex) @66d82c1fe7519a1aad4be9278fe53c2315fe8245。PM 已核：一个单父提交、8 个文件与附录 13 一致、原 12 个测试同 blob、已有测试无删改、服务、样式与依赖不变；CI run 53220584865 / job 164809989601 / attempt 1 成功，469/469，smoke 30 项 0 失败。首屏 JS 189.05 kB gzip，随 G4 呈报。四处译词没有真实浏览器证据，由新 3A 补验。
- **G2 复审 07：** [报告](./I18N-01/I18N-01_G2_REV07_TECHNICAL_REVIEW.md) @464be205467ed9b2d3467efe054eed7206cdbabe。三处 P2：运行失败显示“未通过”，已读论文显示“已复核”，课程“笔记”显示“备注”。均早于返修 03，PM 已核源码属实。QA 附录 07 未编写。选项与推荐见[决定文档](../product/I18N-01_G2_f6da7f9_DECISION.md)。
- **返修 03：** Execution seq17 DONE @1b95fce412f9d498a441f37e4f968dd15282b3f5，[开发证据](https://github.com/zyyu1/personal-workspace/blob/98a5a03434c5278321b2aa3ca5fdabe9debc6c5c/docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_03_DEVELOPER_EVIDENCE.tex) @98a5a03434c5278321b2aa3ca5fdabe9debc6c5c。PM 已核：一个单父提交、8 个文件与附录 12 一致、原 12 个测试同 blob、已有测试无删改、服务与依赖不变；CI run 53205246716 / job 164761320175 / attempt 1 成功，452/452，smoke 30 项 0 失败。首屏 JS 189.00 kB gzip，随 G4 呈报。
- **连续流程（DEC-29=A，已完成）：** 返修 → 自然首次 CI → G2 与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A。
- **上次 3A 结果（`9204b67`）：** PARTIAL 第 5、8、14 行，NOT VERIFIED 第 18、19 行，其余 PASS。P2：三处译词语境、任务页筛选栏被遮、一处占位文字截断、标签页标题为英文。[报告](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex) @7b7d5fb820a4b0c8030f2a212a975739008c2063。PM 核对、选项与推荐见[决定文档](../product/I18N-01_STAGE3A_9204b67_DECISIONS.md)。
- **上次 G2：** PASS，仅限 `9204b671be80e4fd56c8e2bc817ce3f198add2b4`，不适用于当前候选。依据[技术复审 06](./I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md)与[附录 06](./I18N-01/QA_PLAN_ADDENDUM_06.md)。
- **上一候选（`9204b67`）核对：** 自 `db24d17` 起四个普通提交，共 22 个已有文件；原 12 个测试与合并基线同 blob。自然首次 CI run 53186494183 / job 164701842572 / attempt 1 成功，442/442，smoke 30 项 0 失败。首屏 JS 188.93 kB gzip（+4.34 kB），随 G4 呈报。
- **数据写入修复（DEC-25=A）：** Execution seq16 DONE @299289c24a885a41a9e0c7da71ecd563d5e6e321，证据 @20c206141ed5efc56c0018cfbae9b1193776c652。`RunInspector.tsx` 两处写入已恢复为与合并基线相同的固定值 `Unknown`，R19 共 6 例通过。此前可能已存入的“未知”按授权未改写。
- **补查结果：** 见[清点文档](../product/I18N-01_REWORK02_INVENTORY_DECISION.md)。六句 ZIP 原因与 5 个应用标签共 11 项已并入；38 个枚举无漏项。同类漏译在 22 个文件内可直接修复并记录，由 G2 复核。
- **返修方案：** Design seq12 DONE @0f2c5a871636446e47ddceed546787f6f6bbcc3f 已消费，[方案 02](./I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) @45774672e08a96608951cbf594c0038746c1bc19。PM 已核：冻结 20 行未变；21 个文件均存在且不含原 12 个测试；所列 35 句文案与 38 个枚举在候选词典中确实缺键；三个原禁改文件均为 P2-3 显示所必需。
- **首次完整 3A 结果（`db24d17`）：** 不通过。FAIL 第 5、6、14 行，PARTIAL 第 8、12 行，NOT VERIFIED 第 18、19 行。P1-1：中文下成功操作提示“操作未完成”，用户重复操作会新增重复投稿记录。[报告](https://github.com/zyyu1/personal-workspace/blob/d4c5b3037b868e8dd5a1123e638074a44f02a38b/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex) @d4c5b3037b868e8dd5a1123e638074a44f02a38b。
- **PM 核对与用户选择：** 见 [3A 决定文档](../product/I18N-01_STAGE3A_db24d17_DECISIONS.md)。原始日志仅在旧 QA 会话内，须保留该会话至最终 G3。
- **上轮连续流程（DEC-22=A，已完成）：** Design 方案 → 新 Claude 云执行窗口返修 → G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A。每步由 PM 派单，无需再次询问用户；范围或标准需改变、任一步 STOP、CI 失败或 G2 建议返工即停下呈报。授权止于新 3A 结果。
- **3B、最终 G3、G4、G5、Ready、合并、关闭 Issue #21：** HOLD。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A` ~ `DEC-15=A` + 23:55:57 委托 + 00:25 等效执行容器裁定请求；2026-12-30 01:57:49 Berlin 用户选择“批准两项独立接替（推荐）”，见 R21 与 Addendum 03B；2026-12-30 02:22 用户批准独立 Codex Cloud Linux，02:55:59 确认额度恢复，见 R24 与 Addendum 03C
- 2026-12-30 `DEC-16=A` 及其后各项批准：见 Addendum 04–07、诊断授权 01、[S3 限定 QA 授权](./I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md)
- 2027-01-01 04:22:02 CET `DEC-17=A`：“批准①②③（推荐）”
- 2027-01-01 05:32:58 CET `DEC-18=A`：“批准 A：补齐并通过后3A（推荐）”
- 2027-01-01 05:48:42 CET `DEC-19=A`：“批准 A：仅本次 Claude 独立 QA（推荐）”
- 2027-01-01 17:34:20 CET `DEC-20=A`、`DEC-21=A`、`DEC-22=A`：“批准 DEC20–22 全部按推荐”
- 2027-01-01 18:27:44 CET `DEC-23=A`：“两处都修（推荐）”
- 2027-01-01 19:12:16 CET `DEC-24=A`：“A：11 项全修，同类漏译直接修（推荐）”
- 2027-01-01 20:10:19 CET `DEC-25=A`：“A：先修，再直接 G2（推荐）”
- 2027-01-01 22:41:38 CET `DEC-26=A`、`DEC-27=A`、`DEC-28=A`、`DEC-29=A`：“批准 DEC26–29 全部按推荐”
- 2027-01-02 00:21:41 CET `DEC-30=A`：“A：四项一次修齐（推荐）”
- 2027-01-02 04:25:27 CET `DEC-31=A`、`DEC-32=A`、`DEC-33=A`：“批准 DEC31–33 全部按推荐”
- 2027-01-02 06:59:39 CET `DEC-34=A`、`DEC-35` 另约时间：“批准自动 QA，但另约时间”

## 4. Pending Decisions

- **3B 时间待用户确定（DEC-35）。** 需要两段在场时间：开头约 15 分钟，最后约 45 分钟；中间电脑交给 QA。最后一段可以另约。
- **随 G4 呈报的已知限制：** 第 8 行旧版课程记录的考试时间原文（DEC-27=A）；第 14 行两项版面 P2（DEC-31=A，REQ-008）；3A 两处命令重叠（DEC-32=A）；首屏 JS 189.05 kB gzip；英文界面两个占位文字被截断；O-4 不做。
- REQ-006（数据集名称无法修改）、REQ-007（日历投稿日期早一天）与 REQ-008（两处版面与一处用词）在 I18N-01 合并后一起处理，开工前须用户另行批准。若候选因其他原因必须更改，REQ-008 随那次一并修复（DEC-31=A）。
- 正式 3B（Windows 真机）、G4 及 G5 合并另行决定。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`，当前候选 `94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`；`f6da7f9db6e2a9b1cca56b235030c23366a1be0a`（G2 未通过）、`9204b671be80e4fd56c8e2bc817ce3f198add2b4` 与`db24d17f510339c566b225f6e2b42a3c00204261` 的 G2 PASS 与 3A 结论不适用于新 SHA。关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。
- **PR #2（OPEN / DRAFT）：** `design/windows-codex-dispatch-v1`，仅历史提案，不合并。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** 无。

## 8. STOP Register and Escalation

| ID | 日期 | 来源任务 / 提交 | 阻塞原因 | 处置与状态 |
| --- | --- | --- | --- | --- |
| **STOP-01** | 2026-12-29 | `I18N-01-REWORK-01`（`4ec760c`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | **已关闭** |
| **STOP-02** | 2026-12-29 | `I18N-01-REWORK-01R2`（`24d4e5b`） | CI `52572429917` attempt 1 失败于 `StudyLearning.test.tsx:200` | **已纳入 `I18N-01-3A-REWORK-01R2` 诊断与修复** |
| **STOP-03** | 2026-12-29 | `I18N-01-QA-01`（`150e23a`） | 本机 WSL `HCS/ERROR_NO_SYSTEM_RESOURCES` | 阶段 3A 已检出 5 P2，正返修；新 SHA 后重跑 3A & 3B |
| **STOP-04** | 2026-12-29 | `I18N-01-3A-REWORK-01`（`74473ef` / Codex `thread 6b343bf6`） | Codex Cloud 平台使用额度耗尽系统级终止（至 Dec 30 02:31 AM），无输出、无提交、PR #22 未动 | **已协调重派（非技术失败、非 PASS）**：发布 `Addendum 03A` 与 `I18N-01-3A-REWORK-01R2`（`seq=6`），授权全新独立隔离 Antigravity Linux Node 24 容器或恢复后 Codex Cloud |
| **STOP-05** | 2026-12-30 | `I18N-01-3A-REWORK-01R2`（原隔离 Antigravity Execution 会话，UI 3/7） | Gemini 模型额度耗尽中断；本地未提交改动（UI 自述 12 files +963/-95），远端仍 `cd95f29`，`EXECUTION_TO_PM` 仍 `seq=3` | **Board R20 裁定**：同一会话/VM/工作区切换可用 Claude 模型原地续作，`seq=6` 不变；先全量核对 diff ⊆ 白名单（禁 `LearningProgressView.tsx`）、进程与仓库外原始日志，现场丢失或边界不符即 `STOP` |
| **STOP-06** | 2026-12-30 01:57:49 Berlin | 同一原 Antigravity 会话 Sonnet 恢复中断，用户批准接替 | 旧 VM 原始证据及未提交改动未核验，远端未变 | **R21：撤权、未交付；R22 已消费独立继任者 seq4 STOP，seq7 OPEN**；旧现场未核实 |
| **STOP-07** | 2026-12-30 02:05:31 Berlin | R3 seq7 独立环境强制预检未满足 | 无合规独立 Linux 工作区证据、额度尚未恢复；未附着/clone/test/CI | **R23 已消费 seq5 STOP，seq8 WAITING；R24 额度恢复后 seq9 OPEN**；不是技术失败 |
| **STOP-08** | 2026-12-31 | `I18N-01-QA-S3-EXACT-REV05`（QA seq4 @ae4dcd5a7df7cd27bc654507e3c5714e8d3a2a46） | Dot QA 工作区只读、无合格 checkout、Chromium 退出 127 | **已由 DEC-19 替代处置**：3A 改在 Claude 云执行 |
| **STOP-09** | 2027-01-01 | DEC-18=A 环境预检（Dot 独立 Astra High） | Dot 执行环境拒绝浏览器创建本地 socket（EPERM） | **已由 DEC-19 替代处置**：不再补 Dot 环境 |
| **STOP-10** | 2027-01-01 | `I18N-01-3A-REWORK-02`（EXECUTION seq14 @acc4e97ee1bbfb621134e722554cd3e10aecee95） | R6 清点发现方案未列的 6 句可达 ZIP 文案，候选未改动 | **已由 DEC-24=A 处置**：11 项并入，seq28 由原执行窗口继续 |
| **STOP-11** | 2027-01-01 | `I18N-01-3A-REWORK-03-G2`（DESIGN seq14 @df9963544de7af98c20d16a06aaabe1f5c2ab966） | 全词典语境复查发现三处既有 P2 译词误导，建议返工 | **已由 DEC-30=A 处置**：四项并入返修 04，seq34 由原执行窗口继续 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=30 WAITING`（`I18N-01-3A-REWORK-04-G2`），消费水位 `DESIGN_TO_PM.md@15`。
- **PM → Execution：** `seq=35 WAITING`（`I18N-01-3A-REWORK-04`），消费水位 `EXECUTION_TO_PM.md@18`。
- **PM → QA：** `seq=15 WAITING`（`I18N-01-QA-3A-05`），消费水位 `QA_TO_PM.md@7`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29 ~ 12-30：`PWS-GOV-02` 切流（`a2c2392`）→ 阶段 3A 云端 QA 检出 5 P2（`3889bc46`）→ Design 方案 A（`c0f0b45`）→ PM 派 `I18N-01-3A-REWORK-01`（`74473ef`）→ Codex 额度中止 `STOP-04`（零副作用）→ PM 发布 `Addendum 03A` 并重派 `I18N-01-3A-REWORK-01R2`（`seq=6`）授权全新独立隔离 Antigravity Linux Node 24 容器。

- 2026-12-30 ~ 12-31：R4 返修 `cd28979` → S1–S3 五文件修复（`DEC-16=A`）→ S3 精确字段 `db24d17` → G2 PASS（R47）→ 限定 QA 静态 PASS、实跑 STOP（R48）。
- 2027-01-01：`DEC-17=A`，Claude PW PM 接任唯一 PM，发布 Design seq21（R49）。Design seq11 交付附录 05；Dot 环境预检 NOT READY（R50）。`DEC-18=A` 补齐后预检仍 STOP（R51）。`DEC-19=A` 派发 3A（R52）。独立 3A 完成，不通过，待用户决定（R53）。`DEC-20` 至 `DEC-22` 均选 A，发布 Design seq23（R54）。Design seq12 交付方案 02，派发 Execution seq25（R55）。`DEC-23=A`，以 seq26 取代未执行的 seq25（R56）。Execution seq14 STOP，补查同类缺键，待 DEC-24（R57）。`DEC-24=A`，发布 seq28 由原窗口继续（R58）。Execution seq15 交付 `c15090b`，核对通过，待 DEC-25（R59）。`DEC-25=A`，发布 seq30 修复数据写入（R60）。seq16 交付 `9204b67`，派发 G2（R61）。G2 PASS，派发新 3A（R62）。新 3A 完成，P2=4，DEC-26 至 DEC-29 待决（R63）。四项均选 A，派发返修 03（R64）；转交前更正附录 12 的语境键数（R65）。Execution seq17 交付 `f6da7f9`，派发 G2（R66）。Design seq14 STOP，DEC-30 待决（R67）。
- 2027-01-02：`DEC-30=A`，派发返修 04（R68）。Execution seq18 交付 `94da9cd`，派发 G2（R69）。G2 PASS，派发新 3A（R70）。3A 完成，P2=2，DEC-31 至 DEC-33 待决（R71）。三项均选 A，发布 3B 只读检查范围（R72）。检查完成，DEC-34、DEC-35 待决（R73）。DEC-34=A，时间另约，发布文件包准备任务（R74）。

## 12. Next Authorized Actions

1. 原 3A QA 会话可按固定范围准备 `pws-3b.zip`，在会话内交给用户。
2. 用户确定 3B 时间，由 Dot 回传原话。
3. PM 发布正式 3B 授权与 `PM_TO_QA` seq16，Dot 新开全新 Dot SolExtraHigh 窗口担任 QA。
4. 在时间确定之前不启动 3B，不开 QA 窗口。不启动 G4、G5、REQ-006、REQ-007 或 REQ-008，不改候选。
