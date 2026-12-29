# I18N-01 — Independent Review Only QA Stage 3A Authorization（独立云端 Linux Node 24）

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **Task ID：** `I18N-01-QA-3A-01`
- **Authorization Basis：** `DEC-15=A`（2026-12-29，PM 窗口确认）；Design 规范 [`QA_PLAN_ADDENDUM_03.md`](./QA_PLAN_ADDENDUM_03.md)（`main@1b2f8a2`）；承接 [`I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`](./I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)（`G2 = PASS`）及 `STOP-03`（`150e23a`）。
- **Gate Boundary：** **本文件仅授权阶段 3A；阶段 3B（Windows 真机）、最终 G3 结论、G4 验收与 G5 合并继续严格维持 HOLD。**

## 1. Exact Candidate Anchor（首次及交付前必须完全一致，否则立即 STOP）

- **Repository / PR / Branch / Issue：** `zyyu1/personal-workspace` · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT）· `i18n-01` → `main` · [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Original Start SHA：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **Parent SHA：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **Sole Authorized Candidate Exact SHA：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **Exact-head CI run `52572429917`：** attempt 1（job `162667741261`，`failure` 257/258，`StudyLearning.test.tsx:200`）与 attempt 2（job `162678532026`，`success` 258/258，14/14 步）

## 2. Authorized Scope — Stage 3A ONLY（独立云端 Codex Linux Node 24 会话）

1. **会话与工作区完全独立：** 必须在新开/独立的 Codex Cloud Linux（Node 24）只读 QA 会话中执行，**严禁复用 Execution 会话、工作区或构建产物**；探针、夹具与日志置于仓库之外；不复用 `I18N-01-QA-01` 旧任务单。
2. **合读全部权威计划：** [`PWS-GOV-02`](../../governance/PWS_FILE_BUS_WORKFLOW.md)、[`DESIGN_APPROVED.md`](./DESIGN_APPROVED.md)（20 行矩阵）、[`EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md)、[`ADDENDUM_01`](./EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[`ADDENDUM_02`](./EXECUTION_AUTHORIZATION_ADDENDUM_02.md)、[`I18N-01_G2_REV02_TECHNICAL_REVIEW.md`](./I18N-01_G2_REV02_TECHNICAL_REVIEW.md)、[`QA_PLAN.md`](./QA_PLAN.md)、[`QA_PLAN_ADDENDUM_01.md`](./QA_PLAN_ADDENDUM_01.md)、[`QA_PLAN_ADDENDUM_02.md`](./QA_PLAN_ADDENDUM_02.md) 与 **[`QA_PLAN_ADDENDUM_03.md`](./QA_PLAN_ADDENDUM_03.md)**（§1、§2、§4 为本段核心依据）。
3. **阶段 3A 必须完成的核验项：**
   - 完整 diff/模式/作者/快进链核验（原 61 文件 + 父至子 5 文件）、`module-009-ci.yml` 原 blob 不变与 `i18n-01-ci.yml` 三处差异及只读限制核验、CI `52572429917` 两次原始日志核验（**禁止自行复跑远端 CI**）。
   - 独立 Linux Node 24 执行 `QA_PLAN_ADDENDUM_03.md §2.2` 全部命令（`npm ci`、`typecheck`、`lint`、`build`、`npm test -- --run`、两项 `git diff --check`、预固定 **5 轮** 连续 `npx vitest run src/features/study/StudyLearning.test.tsx`，完整记录每轮环境、并发、耗时与原始结果；首次异常即保留预期/实际焦点、堆栈、DOM 与时序回报 PM，**严禁增加轮次求绿或冲销首败**）。
   - 从本次独立构建 `dist/index.html` 提取入口与 `modulepreload` JS 逐文件测量原始字节与 gzip 字节并对照 `133.66`、`183.34`、`183.43 kB` 与 `DEC-14`；同时按 `QA_PLAN_ADDENDUM_03.md §3` 记录本次独立构建 `dist/` 全部文件的相对路径、字节大小与 **SHA-256 清单摘要**并绑定进 3A 报告（为后续阶段 3B 如需免 WSL 只读预览预留验证基线）。
   - 逐行独立核验冻结矩阵 **第 1–17 行与第 20 行**，含三项返工（空项目四按钮双向禁用 + `No shortcuts` + 原始状态图标；打开 `Research / Adaptive Agents` 详情连续切换语言与焦点；28 路由含两类深链 + `AddResourceDialog` `ftp://example.org` + 1608 键对等零回退 + 扫描盲区抽查）、≥ 40 条中文文案抽样、双语日期精度/DST、IndexedDB 持久化/备份、007–009 回归。若云端条件允许可补充无头 Linux 浏览器布局观测（须标明环境与视口，**严禁使用 `[HOST-AGENT]` Windows 标签，也不得替代第 18 行**）。
4. **阶段 3A 强制诚实边界（不可越界）：**
   - **第 18 行：** 强制记录 **`NOT VERIFIED（留待阶段 3B 真机补验）`**。
   - **第 19 行：** 强制记录 **`NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）`**。
   - 阶段 3A 报告、PR 评论、Issue 简评均须显著明示：**“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”**。

## 3. Required Deliverables & Strict Prohibitions

- **交付物：**
  1. 在 `i18n-01-run-reports` 分支追加新 LaTeX 报告 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`（作者 `yu ziyi`，普通提交，不覆盖任何旧报告；含 20 行完整表格、逐项证据、P0/P1/P2、`StudyLearning.test.tsx` 5 轮明细与 `dist/` 逐文件 SHA-256 清单）。
  2. 在 PR #22 发表阶段 3A 独立报告评论，在 Issue #21 发表阶段 3A 简评。
  3. 交付前复核 PR #22 HEAD 未漂移且本地独立工作区干净，覆盖写 `docs/bus/QA_TO_PM.md`（头部 `from=QA to=PM seq=2 re=PM_TO_QA.md@3 status=DONE task_id=I18N-01-QA-3A-01`，提交 `bus(qa): seq 2 I18N-01-QA-3A-01` 到 `main`），随后 **STOP**。
- **严禁事项：** 严禁修改候选分支或任何代码；严禁复跑远端 CI；严禁向 `main` 写除 `QA_TO_PM.md` 外的任何文件；严禁在 3A 声称最终 20/20 或最终 G3 PASS；严禁进入阶段 3B、裁定 G4、转 Ready、合并 PR #22 或关闭 Issue #21。
- **STOP 条件：** 候选 SHA 漂移、环境非 Node 24、无法独立安装/运行或关键证据缺失时，立即在 `docs/bus/QA_TO_PM.md` 写 `seq=2 status=STOP`（`re=PM_TO_QA.md@3`，`task_id=I18N-01-QA-3A-01`）回流 PM。
