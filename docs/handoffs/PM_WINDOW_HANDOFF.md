# PM Window — Canonical Project Handoff / 项目管理与产品交接主文件

> **唯一 PM 跨窗口接力入口。** Repository：`zyyu1/personal-workspace`。唯一写者：**PM**。
> 新 PM 会话必须先 fetch 最新 `main`，核对在途 PR exact HEAD、CI 日志、Issue 及六条活动总线原始状态，再把本文件中的时间敏感内容当作当前事实。

## 0. Governance & Baseline

- **现行治理规范：** [`PWS-GOV-02`](../governance/PWS_FILE_BUS_WORKFLOW.md)（切流提交 `a2c23927e2f2843a7b39e591a114dd0e5dfb4ecb`）
- **当前 PM：** 自 2027-01-01 04:22:02 CET 起由 Claude PW PM 窗口唯一担任（`DEC-17=A`）；此前临时接替 PM 的 Dot 不再写 PM 文件。
- **最近执行授权：** [`EXECUTION_AUTHORIZATION_ADDENDUM_07.md`](./I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_07.md)（已执行完毕，当前无有效执行授权；03–06 见同目录）
- **架构技术接力入口：** [`DESIGN_WINDOW_HANDOFF.md`](./DESIGN_WINDOW_HANDOFF.md)（Design 单写）
- **项目决策看板：** [`docs/DECISION_BOARD.md`](../DECISION_BOARD.md)（PM 单写）

## 1. Current Project Snapshot

**截至 2027-01-01T05:41:01+01:00（Board R51）：PR #22 候选 `db24d17f510339c566b225f6e2b42a3c00204261` 的 G2 已 PASS（仅该 SHA），QA 附录 05 就绪。DEC-18=A 已执行，Dot 环境预检 STOP，3A 未开始。等待用户决定 DEC-19；3B、最终 G3 / G4 / G5 HOLD。**

| 模块 | PR / exact SHA | 当前门禁状态 | 下一步 |
| --- | --- | --- | --- |
| 007 Course Overview | PR #15 合并 `cd2c7145b2a27a7b7e2815b9ad4eea53a6416b08` | **MERGED / FINAL ACCEPTED**（QA 24/0/0） | — |
| 008 Learning Progress & Exercises | PR #18 合并 `48558a862b299b030fbd680aa9677115c92ca773` | **MERGED / FINAL ACCEPTED**（QA Rev01 30/0/0） | — |
| 009 Exams & Past Papers | PR #20 合并 `37423270d4e41148df2ffd40aaf2031b2a0b5ade` | **MERGED / FINAL ACCEPTED**（QA Rev02 29/1/0；已知限制已登记） | 随 I18N-01 新 SHA 阶段 3B 复核 `A11Y-SR-1` |
| **I18N-01 中文默认 + 语言切换** | PR #22（OPEN / DRAFT）`db24d17f510339c566b225f6e2b42a3c00204261`；Issue #21 OPEN | **G2 PASS；附录 05 就绪；Dot 无法运行 3A**（正式 3A / 3B、最终 G3 / G4 / G5 **HOLD**） | 用户决定 DEC-19 → PM 派 3A |
| Dispatch B0 / B1 / B2A | PR #5、#6、#9 已合并 | **历史已验收**（B2A 默认禁用） | — |
| Dispatch B2B V1.1（一键按需） | PR #13（OPEN 非 DRAFT）`650ef85dce0549602ba20bd2d8f10835ee219e70`；Issue #12 OPEN | **PAUSED BY USER**（原 QA REJECTED High `B2B-QA-001`） | 维持暂停 |
| Module 010 / B3 / Real Codex Queue | — | **NOT AUTHORIZED** | 维持禁止 |

## 2. Active Tasks and Gate Status

- **总线无有效任务：** Design、Execution、QA 均 WAITING。
- **Dot 环境预检终态 STOP（2027-01-01 05:33:37–05:36:51 CET，经 Dot 回传，不算 QA 证据）：**
  - 符合：Debian 13.7 x86_64，9 CPU，可用内存 7.1 GiB，磁盘 3.0 GiB；Node 24.24.0，npm 11.21.3，git 2.56.1；独立目录写读删；回环 TCP；npm registry PONG；候选双引用均为固定 SHA。
  - 浏览器：官方 Chrome for Testing 156.0.8078.80（156.0.8078.79 不存在），ZIP 201329937 字节，SHA-256 `b711c720f774be355197f32edf37e0651418ba036d92446ee2da19ac017540a7`；`--version` 退出 0，`ldd` 无缺失。
  - **不符合：** 保留沙箱打开 `about:blank` 时 SIGABRT，`process_singleton_posix.cc:297 socket() failed: Operation not permitted`，DevTools 未启动。这是 Dot 执行环境的系统调用限制，与浏览器文件和候选代码无关，换版本无效。
  - 无法确认：新 QA 会话能否写入并保留该目录；QA 会话自身的提交途径。
- **Claude 云环境可行性（PM 2027-01-01 05:40 CET 在本窗口只读观察，不算 QA 证据）：** Ubuntu 24.04，2 CPU，内存 15 GiB，磁盘余 60 GiB；自带 Node 24.24.0 / npm 11.21.3（`/opt/node24`）与 Chrome for Testing 159.0.8154.112；以普通用户、保留沙箱打开 `about:blank`，DevTools 正常响应；仓库读写权限可用。未安装、未 checkout 或运行候选。
- **正式 3A / 3B、最终 G3、G4、G5、Ready、合并、关闭 Issue #21：** HOLD。没有已确认产品缺陷，不得改候选。

## 3. User Decisions and DEC Index

完整记录见 [`docs/product/PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)：
- 历史：`DEC-1=A`、`DEC-2=A`、`DEC-5=A`、`DEC-6=A`、`DEC-7`
- 2026-12-29 PM 窗口：`DEC-8=A` ~ `DEC-15=A` + 23:55:57 委托 + 00:25 等效执行容器裁定请求；2026-12-30 01:57:49 Berlin 用户选择“批准两项独立接替（推荐）”，见 R21 与 Addendum 03B；2026-12-30 02:22 用户批准独立 Codex Cloud Linux，02:55:59 确认额度恢复，见 R24 与 Addendum 03C
- 2026-12-30 `DEC-16=A` 及其后各项批准：见 Addendum 04–07、诊断授权 01、[S3 限定 QA 授权](./I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md)
- 2027-01-01 04:22:02 CET `DEC-17=A`：“批准①②③（推荐）”
- 2027-01-01 05:32:58 CET `DEC-18=A`：“批准 A：补齐并通过后3A（推荐）”

## 4. Pending Decisions

- **DEC-19（待用户决定）：** 3A 由谁运行。A（推荐）仅本次由一个全新 Claude 云窗口担任独立 QA，完整执行并出具 3A 报告；治理与附录 05 均不需修改，只对“QA 仅用 Dot、不建 QA 云窗”的窗口配置作一次性例外。B Claude 云只运行取证、Dot SolExtraHigh 审核并出具结论；需对“QA 自己运行”作治理例外。C 继续 HOLD。
- **不需现在决定：** 首屏 JS 184.59 kB 比 DEC-14 登记值多 1.16 kB。冻结第 16 行只要求报告体积变化，没有数值上限；QA 实测后随 G4 呈报。
- 3B（Windows 真机）、G4 及 G5 合并另行决定。

## 5. Pull Requests, Issues and Exact Anchors

- **PR #22（OPEN / DRAFT）：** `i18n-01` → `main`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`，固定候选 `db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`；关联 **Issue #21（OPEN）**。
- **PR #13（OPEN / 非 DRAFT / PAUSED）：** `codex/dispatch-b2b-on-demand` → `main`，`650ef85dce0549602ba20bd2d8f10835ee219e70`；关联 **Issue #12（OPEN / PAUSED）**。
- **PR #2（OPEN / DRAFT）：** `design/windows-codex-dispatch-v1`，仅历史提案，不合并。

## 6. Paused and Unauthorized Work

- **B2B V1.1：** `PAUSED BY USER`（见 [`docs/dispatch/B2_STATUS.md`](../dispatch/B2_STATUS.md)）。
- **Module 010 / B3 / Real Codex Queue / 后台常驻任务：** `NOT AUTHORIZED`。

## 7. Dependencies and Resource Scheduling

- **Active heavy task：** 无。环境预检不得运行完整测试；下一重负载任务须 PM 另行释放。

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
| **STOP-08** | 2026-12-31 | `I18N-01-QA-S3-EXACT-REV05`（QA seq4 @ae4dcd5a7df7cd27bc654507e3c5714e8d3a2a46） | Dot QA 工作区只读、无合格 checkout、Chromium 退出 127 | **OPEN**：可写目录经 Dot 回传已解决；Chromium 本体仍缺失；checkout 待 3A 自建。等待 DEC-18 |
| **STOP-09** | 2027-01-01 | DEC-18=A 环境预检（Dot 独立 Astra High） | Dot 执行环境拒绝浏览器创建本地 socket（EPERM） | **OPEN**：停止在 Dot 上继续补环境；等待 DEC-19 |

## 9. File Bus Watermarks

- **PM → Design：** `seq=22 WAITING`（`I18N-01-QA-ADDENDUM-05`），消费水位 `DESIGN_TO_PM.md@11`。
- **PM → Execution：** `seq=24 WAITING`（`I18N-01-S3-EXACT-RESOURCE-FIELD-01`），消费水位 `EXECUTION_TO_PM.md@13`。
- **PM → QA：** `seq=9 WAITING`（`I18N-01-QA-S3-EXACT-REV05`），消费水位 `QA_TO_PM.md@4`。

## 10. Product Roadmap and Backlog References

- [`docs/product/PRODUCT_VISION.md`](../product/PRODUCT_VISION.md) · [`PRODUCT_ROADMAP.md`](../product/PRODUCT_ROADMAP.md) · [`REQUIREMENTS_BACKLOG.md`](../product/REQUIREMENTS_BACKLOG.md) · [`PRODUCT_DECISIONS.md`](../product/PRODUCT_DECISIONS.md)

## 11. Historical Project Events

- 2026-12-29 ~ 12-30：`PWS-GOV-02` 切流（`a2c2392`）→ 阶段 3A 云端 QA 检出 5 P2（`3889bc46`）→ Design 方案 A（`c0f0b45`）→ PM 派 `I18N-01-3A-REWORK-01`（`74473ef`）→ Codex 额度中止 `STOP-04`（零副作用）→ PM 发布 `Addendum 03A` 并重派 `I18N-01-3A-REWORK-01R2`（`seq=6`）授权全新独立隔离 Antigravity Linux Node 24 容器。

- 2026-12-30 ~ 12-31：R4 返修 `cd28979` → S1–S3 五文件修复（`DEC-16=A`）→ S3 精确字段 `db24d17` → G2 PASS（R47）→ 限定 QA 静态 PASS、实跑 STOP（R48）。
- 2027-01-01：`DEC-17=A`，Claude PW PM 接任唯一 PM，发布 Design seq21（R49）。Design seq11 交付附录 05；Dot 环境预检 NOT READY（R50）。`DEC-18=A` 补齐后预检仍 STOP（R51）。

## 12. Next Authorized Actions

1. 等待用户对 DEC-19 的决定；决定前不派 QA、不再补 Dot 环境。
2. 若选 A：PM 登记决定，发布 3A 授权与 `PM_TO_QA` seq10 OPEN，再由用户或 Dot 新建 QA 云窗口。
3. 若选 B：PM 登记治理例外并拆分运行与审核职责后再派单。
