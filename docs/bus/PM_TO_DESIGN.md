<!-- BUS from=PM to=DESIGN seq=5 re=DESIGN_TO_PM.md@2 status=OPEN updated=2026-12-29T22:48:00+01:00 task_id=I18N-01-QA-ADDENDUM-03 -->
# PM → Design — I18N-01 G3 两段式独立 QA 计划附录 03（`I18N-01-QA-ADDENDUM-03`）

- **Task ID：** `I18N-01-QA-ADDENDUM-03`（`seq=5`；承接 `QA_TO_PM.md@1 STOP-03` 与用户决策 `DEC-15=A`）
- **目标窗口：** Design（架构与技术设计，`QA_PLAN*.md` 唯一写者）
- **用户决定与授权来源：** `DEC-15=A`（2026-12-29，PM 窗口确认，见 `docs/DECISION_BOARD.md` seq 15）
- **当前门禁：** `I18N-01 G2 PASS / G3 STOP (HOLD) / MERGE HOLD`（全项目执行与 QA 窗口均空闲；严禁自动执行 `wsl --shutdown` 或修改用户系统）

## 1. 任务背景与精确锚点

独立 QA 在 `I18N-01-QA-01`（`QA_TO_PM.md@1 STOP`，`150e23a839532dc4bbdcf190d2e68c766af6e861`）只读预检中已核对候选范围与 CI 两次日志，但本机 Windows 启动 WSL Ubuntu 再次报 `Wsl/Service/CreateInstance/CreateVm/HCS/ERROR_NO_SYSTEM_RESOURCES`（exit `-1`），无法进入 WSL Node 24 与完整 G3。

用户已于 PM 窗口拍板 **`DEC-15=A`（两段式拆解，零降标）**，同时明确保持 **G3 与合并 HOLD、不自动 `wsl --shutdown` 或修改系统**。

- **Main 基线：** `f9fcbea`（含 `STOP-03` 登记与 `PM_TO_QA.md@2 WAITING`）及本派单提交
- **唯一候选精确锚点（不变）：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，`i18n-01` → `main`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - 原始起点：`cec428511eec1060f838feece68f8c32cc83e74d`
  - 父提交：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`
  - 精确候选 HEAD：`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`

## 2. 权威参考文件

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）
2. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`（冻结 20 行验收矩阵）
3. `docs/handoffs/I18N-01/QA_PLAN.md`、`QA_PLAN_ADDENDUM_01.md`、`QA_PLAN_ADDENDUM_02.md`
4. `docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`、`I18N-01_G2_REV02_TECHNICAL_REVIEW.md`
5. `docs/bus/QA_TO_PM.md`（`150e23a`，`STOP-03` 原始回报）

## 3. 本次任务详细要求

请在 Design 单写路径新增 **`docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`**（**不得修改**原 `QA_PLAN.md`、`QA_PLAN_ADDENDUM_01.md`、`QA_PLAN_ADDENDUM_02.md`），为精确候选 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 正式定义 **G3 两段式独立 QA 技术规范**，确保绝不放宽 20 行冻结验收矩阵：

1. **阶段 3A（独立云端 Codex Linux Node 24 只读 QA 会话）：**
   - 必须与 Execution 保持独立会话和独立只读 clone（不得复用 Execution 会话/工作区）；首次与交付前均校验 exact SHA `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。
   - 明确 3A 覆盖的完整验证项：
     - 完整 diff/白名单/`DEC-9`/`DEC-13` 三处 workflow 标识与只读性、CI `52572429917` attempt 1 & attempt 2 原始日志核验（严禁复跑远端 CI）；
     - 独立 Linux Node 24 本地 `npm ci`、`typecheck`、`lint`、`build`、精确入口+预加载 gzip 复算（对照 `133.66` 与 `183.34`）、原样 `npm test -- --run`、`git diff --check`；
     - 独立 `npx vitest run src/features/study/StudyLearning.test.tsx` 稳定性核查（记录次数、耗时、环境、并发与逐次原始结果，与 Execution 5/5 分列，不得以重跑冲销首次失败）；
     - 三项返工核验（空项目 4 按钮双向禁用 + `No shortcuts` + 原始状态图标；打开 `Research / Adaptive Agents` 详情连续切换语言；双语 1608 键对等/零回退、28 路由含两类深链、`AddResourceDialog` `ftp://example.org` 及扫描盲区抽查）；
     - ≥ 40 条中文文案抽样、双语日期精度与 DST、IndexedDB schema/备份不变、007–009 回归，以及冻结矩阵第 1–17 行与第 20 行的逐行独立核验（区分自动化/云端证据，绝不伪标 `[HOST-AGENT]` Windows Chrome Guest）。
   - **3A 强制诚实边界：**
     - 第 18 行（真实 Windows Chrome Guest 1440/1024/390 全路由双语走查 + Addendum 02 §2.3 真实 Windows Progress 建单元 Escape 焦点时序）在 3A 中必须明确记为 `NOT VERIFIED（留待阶段 3B 真机补验）`；
     - 第 19 行（真实屏幕阅读器语音播报）在 3A 中记为 `NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）`；
     - 明确说明若 3A 在云端可运行无头浏览器做补充布局观测（如第 14 行），须清晰标注证据环境，**不得替代第 18 行真实 Windows Chrome Guest**；
     - 明确阶段 3A 报告路径：`i18n-01-run-reports` 分支追加 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`（附 PR #22 评论与 Issue #21 简评，均须明示“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”）。
2. **阶段 3B（真实 Windows 宿主 Chrome Guest 补验，待后续用户手动恢复环境后由 PM 单独派发）：**
   - 必须锚定同一精确 SHA `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（若阶段 3A 发现需改码缺陷并产生新 SHA，则 3A/3B 均须重新锚定）；
   - 明确 3B 必测范围：第 18 行真实 Windows Chrome Guest 1440/1024/390 双语全路由（`[HOST-AGENT]` / `[HOST-OPERATOR]`，严格遵守 `PWS-GOV-02 §9` 且不得自动改系统）、Addendum 02 §2.3 Progress 建单元 Escape 焦点时序实机观察、第 14 行真实渲染核对，以及第 19 行真实读屏核对或如实 `NOT VERIFIED`（`A11Y-SR-1`）；
   - 若 3B 在恢复 WSL 以外采用合法只读本地预览方式（例如仅用阶段 3A 同一 exact SHA 产物或恢复后的本机预览），请 Design 界定最小安全预览与一致性约束（严禁在 3B 擅自改系统或装软件）；
   - 明确阶段 3B 报告路径：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_cd95f29.tex`。
3. **G4 入口合并门槛：**
   - 明确规定：仅有阶段 3A 报告**不得**进入 G4 最终验收或 G5 合并；须待同一 exact SHA 的阶段 3A 与阶段 3B 均完成并汇合证据后，PM 方可组织 G4（除非用户在 G4 明确裁定对剩余限制的正式处置）。

## 4. 允许修改的文件（仅限 `main` 上 Design 单写路径）

- 新增：`docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`
- 更新：`docs/handoffs/DESIGN_WINDOW_HANDOFF.md`
- 覆盖：`docs/bus/DESIGN_TO_PM.md`（头部 `from=DESIGN to=PM seq=3 re=PM_TO_DESIGN.md@5 status=DONE|STOP task_id=I18N-01-QA-ADDENDUM-03`，提交前缀 `bus(design): seq 3 I18N-01-QA-ADDENDUM-03`，作者 `yu ziyi`，普通非强制推送）

## 5. 禁止事项与 STOP 条件

- **禁止：** 修改 `i18n-01` 分支或任何代码；修改原 `QA_PLAN.md` / `QA_PLAN_ADDENDUM_01.md` / `QA_PLAN_ADDENDUM_02.md`；写入 PM 所有文件；自行释放 QA、宣告 G3 PASS 或进入 G4/G5。
- **STOP 条件：** 若 PR #22 实时 HEAD 偏离 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，或发现两段式拆解与冻结 20 行矩阵存在无法保持等价严谨性的技术冲突，立即在 `DESIGN_TO_PM.md` 写 `seq=3 status=STOP` 回流 PM。

## 6. 完成后下一步

Design 发布 `QA_PLAN_ADDENDUM_03.md` 并回写 `DESIGN_TO_PM.md`（`seq=3 DONE`）后停止。PM 将据此发布阶段 3A 正式授权并经 `PM_TO_QA.md` 派发独立云端 Codex Linux Node 24 QA 会话。
