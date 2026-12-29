<!-- BUS from=PM to=DESIGN seq=3 re=DESIGN_TO_PM.md@1 status=OPEN updated=2026-12-29T18:36:30+01:00 task_id=I18N-01-G2-REV-02 -->
# PM → Design — I18N-01 G2 返工定向复审与 QA 计划附录重锚（`I18N-01-G2-REV-02`）

- **Task ID：** `I18N-01-G2-REV-02`（`seq=3`；承接前序 Design G2 评审 `I18N-01-G2-REV-01` 与 Execution 返工 `I18N-01-REWORK-01R2` / `01R3`）
- **目标窗口：** Design（架构与技术设计）
- **用户决定与授权来源：** `DEC-13=A`（采纳 Design §3 建议做 3 项定向修复并明记 `i18n-01-ci.yml` 三处标识差异）、`DEC-14=A`（采纳 Design 体积建议 B，接受首屏同步双词典增长）；见 `docs/DECISION_BOARD.md` seq 12
- **当前门禁：** `I18N-01 G2 RE-REVIEW`（独立 QA 尚未释放；无在途重负载任务）

## 1. 精确锚点（必须先核验）

- **Main 基线：** `ed7d4e837c78e08a522b760e9a334adfec3e496b`（含 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md`、`EXECUTION_TO_PM.md@3 DONE` 及 `PM_TO_EXECUTION.md@4 WAITING`）及本派单提交
- **候选 PR / 分支 / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **原始起点：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **前序候选（父提交）：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **新候选 HEAD（本次复审唯一目标）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **新 Developer Evidence：** `i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`，路径 `docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`（未覆盖历史 `I18N-01_DEVELOPER_EVIDENCE.md`）
- **PR 事实评论：** [PR #22 comment 8194110979](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8194110979)
- **Exact-head CI run `52572429917`（未触发 attempt 3）：**
  - attempt 1（job `162667741261`）：`failure`（257/258，唯一失败 `src/features/study/StudyLearning.test.tsx:200` `toHaveFocus()` 收到 `Close learning unit inspector` 按钮而非 `New learning unit` 输入框）
  - attempt 2（job `162678532026`）：`success`（14 步全部通过，258/258）

## 2. 权威参考文件

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）
2. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`
3. `docs/handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md`（前序评审 `94aa088`）
4. `docs/handoffs/I18N-01/QA_PLAN.md`、`QA_PLAN_ADDENDUM_01.md`（原锚定 `5439bfe`）

## 3. 定向复审与产出要求

1. **5 文件返工 Diff 审计（`5439bfe..cd95f29`）**：
   - 核验仅修改 `ContinueResearch.tsx`、`Inspector.tsx`、`src/i18n/i18n.test.tsx`、`src/i18n/locales/en.ts`、`src/i18n/locales/zh-CN.ts`，全量符合 Addendum 02 白名单；确认 `.github/workflows/**`、持久化、schema/types、依赖、既有 12 个测试文件均零新增改动。
   - 逐项核验前序评审 §3 三项缺陷是否真实关闭：
     - ① 空项目 4 个资源按钮按存在性禁用、原始状态码驱动图标，双向切换及 `"No "` 前缀回归测试有效；
     - ② 详情面板保存原始状态、渲染时实时翻译，打开详情连续 `zh-CN → en → zh-CN` 切换状态更新、标题原值与焦点保持；
     - ③ 扫描器路由计数更正（旧 26 → 补 `venue opportunity` 与 `submission` 深链后 28），补充 `AddResourceDialog` 与 `ftp://` 协议错误测试、双语 1608 键对等，且如实披露扫描盲区。
2. **CI `52572429917`（attempt 1 FAIL + attempt 2 SUCCESS）与 `StudyLearning.test.tsx:200` 技术裁定意见**：
   - 独立核对 attempt 1 失败日志与 attempt 2 通过日志、本地 `StudyLearning.test.tsx` 5/5（24/24）结果及未改动该文件这一事实。
   - 给出明确专业技术意见：`StudyLearning.test.tsx:200` 是否属于与 `cd95f29` 五文件改动无关的既有 CI 并发/焦点抖动（可接受进入 G3 并交 QA 重点关注），还是构成 G2 阻断项须在 G3 前修代码？
3. **更新后包体积与提交方式核验**：
   - 核验最新 Vite gzip（主包 `121.87 kB`、`persistence` `55.68 kB`、入口+预加载合计 `183.43 kB`，较 `5439bfe` 的 `183.34 kB` 仅因 2 新键微增 `+0.09 kB`，较基线 `133.66 kB` 增 `+49.77 kB`）是否仍落在 `DEC-14=A` 已接受的同步双词典权衡范围内。
   - 确认 `cd95f29` 父提交链（Git Data API 非强制快进）及作者 `yu ziyi` 合法完整。
4. **发布新评审报告与 `QA_PLAN_ADDENDUM_02.md`（不覆盖旧文件）**：
   - 新增 `docs/handoffs/I18N-01/I18N-01_G2_REV02_TECHNICAL_REVIEW.md`（明确给出是否建议 PM 裁定 `G2 PASS` 的技术结论）。
   - 若技术上建议可进入 G3，同步新增 `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_02.md`（不修改原 `QA_PLAN.md` 与 `QA_PLAN_ADDENDUM_01.md`）：
     - 将独立 QA 候选锚点重锚至完整 40 位 SHA `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`）；
     - 纳入 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md`（`DEC-13=A` 三处 workflow 标识差异明记、`DEC-14=A` 已接受 `+49.77 kB` 权衡）；
     - 明确 QA 须同时核对 CI `52572429917` attempt 1 FAIL 与 attempt 2 SUCCESS、复核 `StudyLearning.test.tsx` 焦点稳定性及 3 项返工修复点；
     - 指定独立 QA 新 LaTeX 报告路径为 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_cd95f29.tex`（`i18n-01-run-reports` 分支）。

## 4. 允许修改的文件（仅限 `main` 上 Design 单写路径）

- 新增：`docs/handoffs/I18N-01/I18N-01_G2_REV02_TECHNICAL_REVIEW.md`
- 新增（若建议可进入 G3）：`docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_02.md`
- 更新：`docs/handoffs/DESIGN_WINDOW_HANDOFF.md`
- 覆盖：`docs/bus/DESIGN_TO_PM.md`（头部 `from=DESIGN to=PM seq=2 re=PM_TO_DESIGN.md@3 status=DONE|STOP task_id=I18N-01-G2-REV-02`，提交前缀 `bus(design): seq 2 I18N-01-G2-REV-02`，作者 `yu ziyi`，普通非强制推送）

## 5. 禁止事项与 STOP 条件

- **禁止：** 修改 `i18n-01` 分支或任何产品代码；覆盖原始 `QA_PLAN.md` / `QA_PLAN_ADDENDUM_01.md` / `DESIGN_APPROVED.md`；写入 PM 所有文件；直接派发 Execution 或 QA；自行宣告 G2 PASS、释放 G3 或合并 PR #22。
- **STOP 条件：** 若 PR #22 实时 HEAD 偏离 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、CI `52572429917` SHA 不一致、或发现白名单外未授权改动，立即在 `DESIGN_TO_PM.md` 写 `seq=2 status=STOP` 回流 PM。

## 6. 完成后下一步

Design 写回 `DESIGN_TO_PM.md`（`seq=2 DONE`）后停止。PM 将结合 Design 复审结论形成正式 G2 裁定；若 `G2 PASS` 且无须额外用户裁决，PM 将通过 `PM_TO_QA.md` 正式释放独立 QA。
