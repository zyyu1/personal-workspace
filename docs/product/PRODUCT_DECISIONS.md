# Product & Governance Decisions Log — Personal Workspace

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02`）
- **规则：** 严格与 [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md) 共享同一 `DEC-n` 编号体系，不另行编号，不覆盖历史决定。

| DEC 编号 | 日期 | 决策窗口 | 决策主题 | 用户最终决定 | 关键影响与状态 |
| --- | --- | --- | --- | --- | --- |
| **DEC-1=A** | 2026-12-06 | Design | Module 009 QA 恢复 | 恢复 Module 009 QA Rev01 | 已完成 |
| **DEC-2=A** | 2026-12-06 | Design | I18N-01 产品定位与排期 | 先出设计，Module 009 合并后实现；简体中文默认 + English 切换；只翻译界面文字，不改演示/用户数据、不做数据迁移 | 已冻结并进入实现阶段 |
| **DEC-5=A** | 2026-12-06 | Design | Module 009 G5 合并 | 批准 PR #20（exact `3ba8b1d`）普通合并并接受已知限制（`A11Y-SR-1`、`F-12` 残余、延期 P2 `F-03/F-06/F-07`） | 已合并 `3742327`，Issue #19 关闭 |
| **DEC-6=A** | 2026-12-24 | Design | I18N-01 技术选型 | 采用自建类型化字典 + `Intl`（零新增依赖） | 已冻结于 `I18N-01/DESIGN_APPROVED.md` |
| **DEC-7** | 2026-12-24 | Design | I18N-01 G1 冻结与派单 | 冻结设计并立即派发 Execution 实现（Issue #21） | Execution 已回传 PR #22 `5439bfe` |
| **DEC-8=A** | 2026-12-29 | PM | 治理升级与 I18N-01 顺序 | 先完成 `PWS-GOV-02` 治理升级与文件总线切流，再在新四窗口架构下推进 I18N-01 G2 审查与独立 QA | 切流已完成（`a2c2392`），进入 I18N-01 G2 |
| **DEC-9=A** | 2026-12-29 | PM | I18N-01 两项偏离追认与包体积 | 正式追认云端容器执行与新增只读 `.github/workflows/i18n-01-ci.yml`；`+49.7 kB` 首屏体积交 Design 在 G2 评估 | 通过 `EXECUTION_AUTHORIZATION_ADDENDUM_01.md` 落盘，待 Design G2 评审与 `QA_PLAN_ADDENDUM_01.md` |
| **DEC-10=A** | 2026-12-29 | PM | PWS-GOV-02 设计起草路径 | 由 Design 先交付 `GOV-02-DESIGN-01` 规范草案与迁移评审意见，PM 审校后呈用户最终确认 | 已完成 |
| **DEC-11=A** | 2026-12-29 | PM | PWS-GOV-02 批准与切流授权 | 批准 `PWS-GOV-02` 全文；确认旧窗口停止轮询/写入；授权 PM 执行一次性 21 文件切流提交 | 已完成（`main@a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`），单写者规则生效 |
| **DEC-12=A** | 2026-12-29 | PM | 切流后立即衔接动作 | 切流验证通过后，PM 随即创建 `docs/product/` 四份初始产品文档、发布 `I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`，并经 `PM_TO_DESIGN.md (seq=1)` 派发 I18N-01 G2 技术符合性评审 | 已完成（`35b9ff5`、`91e319c`；Design 已返回 `94aa088`） |
| **DEC-13=A** | 2026-12-29 | PM | I18N-01 G2 门禁与定向返工 | 裁定 `G2 = REWORK REQUIRED`，派 Execution 在 PR #22 原授权范围内定向修复 Design §3 三项问题（空项目按钮误启用、详情切语言残留中文、扫描器补齐深链/弹窗/错误态并更正报告），并明记 `.github/workflows/i18n-01-ci.yml` 的 `name` / `concurrency.group` 标识差异 | 已发布 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md` 并派发 `I18N-01-REWORK-01` |
| **DEC-14=A** | 2026-12-29 | PM | I18N-01 首屏 JS 体积权衡 | 采纳 Design 建议 B：接受并登记首屏预加载 JS `+49.68 kB gzip`（返工后按实更新为 `+49.77 kB / 183.43 kB`）作为本地优先双语应用的已知权衡项，保留同步即时切换，不纳入本轮返工 | 已登记，后续按真实性能需求再评估 |
| **DEC-15=A** | 2026-12-29 | PM | I18N-01 G3 QA 环境阻塞（STOP-03）处置 | 采纳两段式拆解：先经 Design 发布 `QA_PLAN_ADDENDUM_03.md`，用独立云端 Codex Linux Node 24 QA 会话执行阶段 3A（构建/测试/稳定性/gzip/1608 键/28 路由/40+ 文案/矩阵 1–17、20）；第 18 行真实 Windows Chrome Guest 与第 19 行明确标 `NOT VERIFIED` 留待阶段 3B 补验后再进 G4；保持 G3 与合并 HOLD，不自动 `wsl --shutdown` 或改系统 | 已派发 Design `I18N-01-QA-ADDENDUM-03` |

| **DEC-16=A** | 2026-12-30 | 临时 PM | I18N-01 S1–S3 五文件限定返修 | 用户明确批准新增 GlobalCalendarPage.tsx 及 VenueExplorer.tsx 已知日历来源返回新用途，另三文件限原范围的复制归属、扫描器与回归。只实施和开发证据，重新 G2 / 独立 3A；不得合并或改变其他冻结门禁 | 已登记 [Addendum 04](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_04.md)，待正式唯一执行派单 |
| **DEC-17=A** | 2027-01-01 | PM（Claude PW PM，经 Dot 回传） | PM 接任、设计重锚派单与 QA 环境预检 | 用户 04:22:02 CET 在 Dot 选择，原话：“批准①②③（推荐）”（回传标识 `Sentinel_6046af66c78c8191b73e8494d4300dd6`）。① 1A：Claude PW PM 窗口接任唯一 PM，仅可写本项目 PM 所属文档与总线，Dot 不再写 PM 文件；② 2A：发布 `PM_TO_DESIGN` seq21 `I18N-01-QA-ADDENDUM-05`，只做 QA 计划附录 05 重锚与 Design handoff 更新两份文档，不改冻结判据、阈值、候选或产品代码；③ 3A：Dot 派独立 Astra High 子代理，仅准备可写目录并做 Chromium / Node 合规预检，不运行正式 3A / 3B | 已登记 Board R49。正式 3A / 3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均未放行。DEC-16 之后各项未编号批准仍以原授权文件及 Board 历史为准 |
| **DEC-18=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 阶段 3A 运行环境 | 用户 05:32:58 CET 选择，原话：“批准 A：补齐并通过后3A（推荐）”。允许 Dot 在 QA 独立目录内取得官方 Chromium、3A 的 `npm ci` 访问 `registry.npmjs.org`，完整预检全部符合后由 PM 派发 3A | 补齐已执行，预检 **STOP**：Dot 执行环境禁止创建浏览器所需的本地 socket。“全部符合”条件未成立，3A 未派发，`PM_TO_QA` 未发 seq10。后续见 DEC-19 |
| **DEC-19=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 阶段 3A 执行者 | 用户 05:48:42 CET 选择，原话：“批准 A：仅本次 Claude 独立 QA（推荐）”。仅本次由一个全新 Claude 云窗口（Opus 5.6 High）担任独立 QA 完整执行 3A；独立会话与全新克隆，保留浏览器沙箱，`npm ci` 仅访问 `registry.npmjs.org`；固定候选 `db24d17f510339c566b225f6e2b42a3c00204261`，20 行与验收标准不变，18 / 19 为 NOT VERIFIED | 已发布 [3A 授权](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_STAGE3A_db24d17.md) 与 `PM_TO_QA` seq10。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 未放行 |
| **DEC-20=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 3A 返修范围 | 用户 2027-01-01 17:34:20 CET 原话：“批准 DEC20–22 全部按推荐”。P1-1 与 P2-1 至 P2-6 一次修齐，含源码中同类缺键；冻结标准不变 | 已发布 `PM_TO_DESIGN` seq23 `I18N-01-3A-REWORK-02-DESIGN` |
| **DEC-21=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 首屏体积 | 用户 2027-01-01 17:34:20 CET 原话：“批准 DEC20–22 全部按推荐”。接受本轮 184.59 kB gzip（Vite 显示值之和，较 DEC-14 登记的 183.43 kB 多 1.16 kB，约 0.6%） | 返修后由 QA 实测，G4 再呈报 |
| **DEC-22=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 返修推进与 QA 路径 | 用户 2027-01-01 17:34:20 CET 原话：“批准 DEC20–22 全部按推荐”。按原标准连续推进：Design 方案 → 新 Claude 云执行窗口返修 → G2 独立设计复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A。PM 逐步派单，原门禁或范围异常即停 | 授权止于新 3A 出结果。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 未放行；旧 QA 会话原始日志须保留 |
| **DEC-23=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 返修 02 是否并入 O-1、O-2 | 用户 2027-01-01 18:27:44 CET 原话：“两处都修（推荐）”。资料来源与关联标签（O-1）、概览近期节点（O-2）并入本轮，白名单由 21 增至 22 个已有文件；冻结标准、依赖、已存数据不变，O-3、O-4 仍不做 | 已发布[附录 09](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_09.md) 与 `PM_TO_EXECUTION` seq26，取代未执行的 seq25。DEC-22 授权仍止于新 3A 结果 |
| **DEC-24=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 返修 02 补入同类漏译与停止规则 | 用户 2027-01-01 19:12:16 CET 原话：“A：11 项全修，同类漏译直接修（推荐）”。六句 ZIP 拒绝原因与 5 个应用标签并入本轮；执行方在原 22 个文件内、仅限词典或显示的同类漏译可直接修复并记入报告，由 G2 复核。服务、数据、依赖、冻结 20 行、原测试不变 | 已发布[附录 10](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_10.md) 与 `PM_TO_EXECUTION` seq28，由原执行窗口继续 |
| **DEC-25=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 数据集名称写入问题的处理顺序 | 用户 2027-01-01 20:10:19 CET 原话：“A：先修，再直接 G2（推荐）”。由原执行窗口追加一个普通提交，仅改 `RunInspector.tsx` 与 `stage3a-remediation.test.tsx`：写入恢复固定值 `Unknown`，只读详情在显示时翻译，编辑框保留原始值，新增 R19。不迁移、不改写已有数据。自然首次 CI 成功并经 PM 核对后直接进入 G2 | 已发布[附录 11](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_11.md) 与 `PM_TO_EXECUTION` seq30 |
| **DEC-26=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 新 3A 的四项 P2 | 用户 2027-01-01 22:41:38 CET 原话：“批准 DEC26–29 全部按推荐”。三处译词语境、任务页筛选栏遮挡、占位文字截断、标签页标题一次修齐；8 个已在 PR 内的文件，冻结标准不变 | 已发布[附录 12](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_12.md) 与 `PM_TO_EXECUTION` seq32 |
| **DEC-27=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 第 8 行与 O-3 | 用户 2027-01-01 22:41:38 CET 原话：“批准 DEC26–29 全部按推荐”。投稿修订历史的时间写法并入本轮；旧版课程记录的考试时间原文保持原样，若 QA 因此不给第 8 行 PASS，用户接受为已知限制，不阻塞后续。QA 照实判定，不改结论 | 修订历史已并入附录 12；已知限制随 G4 呈报 |
| **DEC-28=A** | 2027-01-01 | PM（经 Dot 回传） | 日历投稿日期早一天（REQ-007） | 用户 2027-01-01 22:41:38 CET 原话：“批准 DEC26–29 全部按推荐”。登记为 REQ-007，I18N-01 合并后与 REQ-006 一起处理，不并入本轮。开工前仍须用户另行批准 | 已登记于[需求池](./REQUIREMENTS_BACKLOG.md)，未授权修复 |
| **DEC-29=A** | 2027-01-01 | PM（经 Dot 回传） | I18N-01 返修 03 推进方式 | 用户 2027-01-01 22:41:38 CET 原话：“批准 DEC26–29 全部按推荐”。原执行窗口返修 → 自然首次 CI → G2 复审与 QA 重锚 → 另一个全新 Claude 云窗口完整 3A，连续推进。范围或标准要变、任一步 STOP、CI 失败或 G2 返工即停 | 授权止于下一次 3A 出结果。3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue、B2B、Module 010、B3 均 HOLD |
| **DEC-30=A** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 G2 复审 07 的译词返工 | 用户 2027-01-02 00:21:41 CET 原话：“A：四项一次修齐（推荐）”。运行状态、阅读状态、资料分类三处译词与考试结果用词一次修齐；仅 8 个已在 PR 内的文件，冻结标准、数据、服务、样式与依赖不变。沿用 DEC-29=A 的连续流程与停止条件 | 已发布[附录 13](../handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_13.md) 与 `PM_TO_EXECUTION` seq34。授权止于下一次 3A 出结果 |
| **DEC-31=A** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 两项版面 P2 与投稿时间字段名 | 用户 2027-01-02 04:25:27 CET 原话：“批准 DEC31–33 全部按推荐”。延期，登记为 REQ-008；I18N-01 合并后与 REQ-006、REQ-007 一起处理，开工前另须用户批准。若候选因其他原因必须更改，三项随那次一并修复。第 14 行保持 PARTIAL，作为用户接受的已知限制带入 G4 | 已登记于[需求池](./REQUIREMENTS_BACKLOG.md)，未授权修复 |
| **DEC-32=A** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 3A 的流程偏差 | 用户 2027-01-02 04:25:27 CET 原话：“批准 DEC31–33 全部按推荐”。接受 QA 自报的两处命令重叠，不补件；记录保留，随 G4 如实列出 | 不改 QA 报告与结论 |
| **DEC-33=A** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 阶段 3B 准备 | 用户 2027-01-02 04:25:27 CET 原话：“批准 DEC31–33 全部按推荐”。只由 Dot 在 Windows 上做一次只读检查：Chrome 访客模式、构建环境、可用资源、读屏能力。不安装、不改设置、不访问个人文件、不运行 3B。正式 3B 由 PM 另写安排，用户单独批准 | 已发布[只读检查范围](../handoffs/I18N-01/I18N-01_STAGE3B_READINESS_CHECK.md)；2027-01-02 06:34 CET 已执行，结论见 [3B 安排](../handoffs/I18N-01/I18N-01_STAGE3B_ARRANGEMENT.md) |
| **DEC-34=A** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 阶段 3B 方式 | 用户 2027-01-02 06:59:39 CET 原话：“批准自动 QA，但另约时间”。使用 3A 的 `dist`，由全新 Dot SolExtraHigh 窗口担任 QA；先自检，通过才走查，不通过即停；文件选择器和讲述人由用户配合。允许在 `C:\pws-3b` 存放测试文件、运行仅限本机的服务、操作并截取访客窗口、临时开启讲述人 | 依据 [3B 安排](../handoffs/I18N-01/I18N-01_STAGE3B_ARRANGEMENT.md)。已发布[文件包准备任务](../handoffs/I18N-01/I18N-01_STAGE3B_PACKAGE_TASK.md)；正式 3B 等时间确定后派单 |
| **DEC-35=另约** | 2027-01-02 | PM（经 Dot 回传） | I18N-01 阶段 3B 时间 | 用户 2027-01-02 06:59:39 CET 原话：“批准自动 QA，但另约时间”。未选 A（1月2日）或 B（1月3日） | 等用户给出时间，此前不启动 3B |

### 历史关键前置决定（早于 DEC-1 编号体系，继续有效）

- **2026-11-21：** 用户暂停全部 Dispatch B2B 自动化开发（含 PR #13 / Issue #12），拒绝任何后台常驻轮询/定时任务（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **2026-12-06：** 用户授予主机测试委托（`[HOST-AGENT]`，限定全新 Chrome Guest 窗口与本地 `localhost` 预览），继续保留于 `PWS-GOV-02 §9`。
