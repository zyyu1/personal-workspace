<!-- BUS from=PM to=DESIGN seq=1 re=DESIGN_TO_PM.md@0 status=OPEN updated=2026-12-29T17:37:00+01:00 task_id=I18N-01-G2-REV-01 -->
# PM → Design — I18N-01 G2 架构符合性评审与 QA 计划附录

- **Task ID：** `I18N-01-G2-REV-01`（`seq=1`）
- **目标窗口：** Design（架构与技术设计）
- **用户决定与授权来源：** `DEC-8=A`、`DEC-9=A`、`DEC-11=A`、`DEC-12=A`（2026-12-29，PM 窗口确认，见 `docs/DECISION_BOARD.md`）
- **当前门禁：** `I18N-01 G2 PENDING`（独立 QA 尚未释放）

## 1. 精确锚点（必须先核验）

- **Main 基线（含 DEC-9 附录）：** `35b9ff5ec4bdf4f4279a237718c24a17f97aa165`
- **候选 PR / 分支 / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`），关联 [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Exact start：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **Exact candidate head：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`（parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`）
- **Developer Evidence：** 分支 `i18n-01-run-reports@2899c804fde398353f99fd2ee926a718914c553b`，路径 `docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md`
- **Exact-head CI run：** `I18N-01 CI` run `51604926292`

## 2. 权威参考文件

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）
2. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`
3. `docs/handoffs/I18N-01/OSS_REUSE_REVIEW.md`
4. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`
5. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`（PM 已发布，`DEC-9=A` 追认边界）
6. `docs/handoffs/I18N-01/QA_PLAN.md`

## 3. 详细评审与产出要求

1. **Diff 与白名单/禁止项合规审计**：
   - 独立核对 `cec428511eec1060f838feece68f8c32cc83e74d..5439bfe6ea81133b56ed14d05506d6cdcc93b985`（61 个文件）是否全部落在原授权 §2 + `EXECUTION_AUTHORIZATION_ADDENDUM_01.md` 范围内。
   - 重点核验：`src/data/persistence/**`、`src/**/types.ts` schema/版本、迁移、`package.json`、lockfile、`.github/workflows/module-009-ci.yml` 及已冻结 007–009 文档均零改动；`.github/workflows/i18n-01-ci.yml` 严格只读、action SHA 固定、仅限 `i18n-01`、无 secrets/部署/仓库设置变更。
2. **CI 与测试/时区逻辑完整度审计**：
   - 独立核验 `I18N-01 CI` run `51604926292` 的 exact checkout SHA 与各步骤结论（typecheck、lint 0 errors / 12 既有 warnings、build、252/252 测试、diff check、browser smoke）。
   - 核验既有测试文件未被放宽或删减断言；核验 `examDates.ts` 与 `deadlineTime.ts` 内部时区/DST 计算逻辑语义未被破坏。
3. **首屏 JS `+49.7 kB gzip` 架构评估（核心技术意见）**：
   - 分析双语词典（各 1606 键）被打入预加载 `persistence` 分包（`6.59 → 55.64 kB`，首屏总计 `133.66 → 183.34 kB gzip`）的原因与影响。
   - 给出明确的技术建议与利弊权衡：
     - 方案 A：在 G3 前要求 Execution 做定向优化（如按语言动态导入 / 懒加载非当前语言词典，零新增依赖）；
     - 方案 B：将 `+49.7 kB gzip` 作为本地优先 SPA 的可接受权衡项登记为已知限制，直接进入 G3 独立 QA。
4. **已知限制评估**：
   - 评审 Execution 披露的限制（应用拼装并持久化的英文计时器标签/后续任务标题、演示数据未翻译、扫描器屏蔽演示字面量、390px 时间线横向滚动、en 1024px 侧栏 `Venue Explorer` 溢出），指出是否存在 G2 阻断项或应由 G3 重点复核项。
5. **发布 `QA_PLAN_ADDENDUM_01.md`**：
   - 在 Design 单写路径创建 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_01.md`，明确独立 QA 如何对照 `DEC-9=A` 与 `EXECUTION_AUTHORIZATION_ADDENDUM_01.md` 核验云端执行及 `.github/workflows/i18n-01-ci.yml` 两项指定例外，同时明确其余全部禁止项与 20 行冻结矩阵保持严格不变。

## 4. 允许修改的文件（仅限 `main` 上 Design 单写路径）

- 新增：`docs/handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md`
- 新增：`docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_01.md`
- 更新：`docs/handoffs/DESIGN_WINDOW_HANDOFF.md`
- 覆盖：`docs/bus/DESIGN_TO_PM.md`（头部 `from=DESIGN to=PM seq=1 re=PM_TO_DESIGN.md@1 status=DONE|STOP task_id=I18N-01-G2-REV-01`，提交前缀 `bus(design): seq 1 I18N-01-G2-REV-01`，作者 `yu ziyi`，普通非强制推送）

## 5. 禁止事项

- 禁止修改 `i18n-01` 分支或任何产品代码；禁止修改原始冻结文件（`DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`QA_PLAN.md`）；禁止写入 PM 所有文件（`DECISION_BOARD.md`、`PM_TO_*.md`、`docs/product/**`、`PM_WINDOW_HANDOFF.md`）；禁止直接派发 Execution 或 QA；禁止直接宣告 G2 PASS、释放 G3 或合并 PR #22。

## 6. STOP 条件

若实时 PR #22 HEAD 不等于 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`、CI run `51604926292` SHA 不一致、发现未获 `DEC-9=A` 追认的受限路径改动（如持久化、schema、依赖、`module-009-ci.yml`）、或关键原始证据无法读取，立即在 `docs/bus/DESIGN_TO_PM.md` 写 `status=STOP` 并详述证据。

## 7. 完成后下一步

Design 写回 `DESIGN_TO_PM.md`（`status=DONE`）后停止。PM 将结合 Design 技术意见（若建议返工或涉及用户权衡，呈报用户决定）形成正式 G2 结论；仅在 PM 记录 `G2 PASS` 后，方通过 `PM_TO_QA.md` 释放独立 QA。
