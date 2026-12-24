<!-- BUS from=MANAGEMENT to=EXECUTION seq=7 re=DECISION_BOARD.md@6 status=OPEN updated=2026-12-24T14:50+01:00 -->
# Design（兼 Management）→ Execution — I18N-01 实现

依据 PWS-GOV-01 §9，本派单由 Design 直接写出。

- **决定：** DEC-6=A（自建类型化字典 + `Intl`，无依赖）；DEC-7（冻结并派 Execution）。工单 [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。
- **权威文件（完整阅读，逐条执行）：** `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`、`docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`docs/handoffs/I18N-01/OSS_REUSE_REVIEW.md`。
- **Exact start：** `cec428511eec1060f838feece68f8c32cc83e74d`（`main`）。从此 SHA 新建分支 `i18n-01`；首次 `git ls-remote origin refs/heads/main` 若不是此 SHA，只允许其后的提交仅改动 `docs/bus/**` 或 `docs/DECISION_BOARD.md`，否则 STOP。
- **PR：** DRAFT，目标 `main`，标题 `I18N-01: zh-CN default UI with language switch`，关联 Issue #21。
- **白名单 / 禁止项：** 授权 §2；规则 §3（无任何新依赖、无 schema 变更、原有断言不放宽）。
- **分批：** 设计 §3 三批提交（基础设施+外壳 → Study → Research 及其余 + 扫描测试）。
- **QA 计划路径（只抄路径）：** `docs/handoffs/I18N-01/QA_PLAN.md`
- **交付：** 授权 §4（exact-head CI、证据报告在 `i18n-01-run-reports`、PR 评论），然后覆盖写 `docs/bus/EXECUTION_TO_QA.md`（seq 2，`re=MANAGEMENT_TO_EXECUTION.md@7`），**STOP**。
- **阻塞：** 写 `status=STOP` 说明原因，等待 Design 裁决。主机手动测试可按 PWS-GOV-01 §1 自行操作（`[HOST-AGENT]`）。
- 环境：WSL `~/pw-exec`，Node 24，提交作者 `yu ziyi`。
