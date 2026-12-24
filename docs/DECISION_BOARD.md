<!-- BUS from=DESIGN to=MANAGEMENT seq=6 re=bus/QA_TO_DESIGN.md@2 status=OPEN updated=2026-12-24T14:47+01:00 -->
# 任务单 / Task order — R6（Design → Management）

## 1. 决定

用户 2026-12-24 在 Design 窗口点选：**DEC-6=A**（自建类型化字典 + Intl，无依赖），**DEC-7**（冻结设计并立即派 Execution）。I18N-01 设计已冻结：`docs/handoffs/I18N-01/DESIGN_APPROVED.md`。工单 [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。

## 2. Management 本轮动作

覆盖写 `docs/bus/MANAGEMENT_TO_EXECUTION.md`，头部 `to=EXECUTION`、`re=DECISION_BOARD.md@6`：
- **权威文件：** `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`（全部条款）+ `docs/handoffs/I18N-01/DESIGN_APPROVED.md`
- **起点：** 本 Board 提交所在的 `main` HEAD（Management 派单时用 `git rev-parse origin/main` 写出 exact 40 位 SHA；若 `main` 在此之后又有非 bus 提交，写出并说明）
- **分支 / PR：** 新分支 `i18n-01`，DRAFT PR 到 `main`，关联 Issue #21
- **白名单 / 禁止项：** 授权 §2
- **QA 计划路径（Execution 只抄路径）：** `docs/handoffs/I18N-01/QA_PLAN.md`
- **交付：** 授权 §4；完成后 STOP；任何阻塞写 `status=STOP` 等待 Design。
- 工作目录建议：WSL `~/pw-exec`（先 `git pull`），Node 24。QA 不同时派。

## 3. 在途

Execution I18N-01（本单）。

## 边界

不授权合并、关闭 Issue、新依赖、schema 变更、Module 010。
