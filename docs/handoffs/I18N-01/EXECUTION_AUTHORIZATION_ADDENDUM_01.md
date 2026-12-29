# I18N-01 — Execution Authorization Addendum 01（DEC-9=A 追认附录）

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **User Decision：** `DEC-9=A`、`DEC-12=A`（2026-12-29，PM 窗口确认，见 [`docs/DECISION_BOARD.md`](../../DECISION_BOARD.md)）
- **Amends（不覆盖原文）：** [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md)
- **Related Frozen Docs：** [`DESIGN_APPROVED.md`](./DESIGN_APPROVED.md)、[`QA_PLAN.md`](./QA_PLAN.md)
- **Target Candidate Anchor：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（分支 `i18n-01`），start `cec428511eec1060f838feece68f8c32cc83e74d`，exact head `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)

## 1. 追认范围（仅限本模块上述两项指定例外）

在 I18N-01 实现阶段（旧 `EXECUTION_TO_QA.md` seq 2、seq 3 曾两次 `STOP`），用户曾在 Execution 对话中直接许可两项偏离原授权的操作。经 2026-12-29 PM 窗口正式确认（`DEC-9=A`），现以版本化附录形式予以正式追认：

1. **执行环境例外：** 追认 I18N-01 实现阶段在云端容器环境（独立 clone，Node v24.24.0，提交作者 `yu ziyi`）完成，替代原派单建议的本地 WSL `~/pw-exec`。
   - **未豁免项：** 冻结验收矩阵第 18 行（真实 Windows Chrome Guest 全路由中英文走查，`[HOST-AGENT]`）与第 19 行（屏幕阅读器，或如实标 `NOT VERIFIED`）仍保持为 G3 独立 QA 的正式要求。
2. **只读 CI Workflow 例外：** 追认在 `i18n-01` 分支新增单个文件 `.github/workflows/i18n-01-ci.yml`，作为 `.github/workflows/module-009-ci.yml` 的只读副本（仅将触发分支条件调整为 `i18n-01`），用于满足原授权 §4 要求的 exact-head 自然 `pull_request` CI 证据。
   - **严格边界：** `.github/workflows/module-009-ci.yml` 必须保持完全未改动；新增 workflow 必须保持只读权限、固定 action SHA、无 secrets、无部署、无仓库设置修改（须由 Design 在 G2 核验确认）。

## 2. 明确不构成通用授权

本附录仅适用于 **I18N-01（PR #22）** 上述两项已具名例外，**不得**被解释为：
- 允许任意修改或新增其他 `.github/workflows/**` 文件；
- 允许扩大 GitHub Actions 权限；
- 允许未来模块未经 PM 正式任务单自行变更执行环境或白名单。

## 3. 继续严格有效的全部原约束

除第 1 节两项具名例外外，[`EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md) 中的全部禁止项与规则继续完全有效：
- 严禁改动 `src/data/persistence/**`、`src/**/types.ts` schema/版本、迁移逻辑、`package.json`、lockfile、已冻结的 007–009 文档。
- 严禁新增任何运行或开发依赖；严禁放宽或删除任何既有测试断言。
- 冻结验收矩阵第 1–20 行全部保持不变。

## 4. 门禁边界

本附录仅补齐 `DEC-9=A` 的正式治理依据，**不构成 G2 PASS、不释放 G3 独立 QA、不批准首屏 JS `+49.7 kB gzip` 增长、不授权合并或关闭 Issue #21**。Design 仍须完成 I18N-01 G2 技术符合性评审并发布配套的 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_01.md`。
