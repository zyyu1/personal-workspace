<!-- BUS from=PM to=EXECUTION seq=1 re=EXECUTION_TO_PM.md@0 status=OPEN updated=2026-12-29T17:50:00+01:00 task_id=I18N-01-REWORK-01 -->
# PM → Execution — I18N-01 G2 定向返工修复（`I18N-01-REWORK-01`）

- **Task ID：** `I18N-01-REWORK-01`（`seq=1`；承接历史实现 `5439bfe` 与 Design G2 评审 `I18N-01-G2-REV-01`）
- **目标窗口：** Execution（执行窗口，使用独立工作区，不与 QA 共用目录）
- **用户决定与授权来源：** `DEC-13=A`（G2 = `REWORK REQUIRED`，定向修复 3 项问题）、`DEC-14=A`（接受 `+49.68 kB gzip` 首屏增长，不纳入本轮返工）；见 `docs/DECISION_BOARD.md` seq 9
- **当前门禁：** `I18N-01 G2 REWORK REQUIRED`（唯一在途重负载任务；独立 QA 尚未释放）

## 1. 精确锚点（预检不符立即 STOP）

- **Main 授权基线：** `3a21dbdf35451a2301e9426c5721305168cfd01c`（含 `EXECUTION_AUTHORIZATION_ADDENDUM_02.md`）
- **工作分支 / PR / Issue：** 现有分支 `i18n-01`、[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（保持 OPEN / DRAFT）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（保持 OPEN）
- **本次返工唯一起点（首次 `git ls-remote origin refs/heads/i18n-01` 必须一致）：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **提交规则：** 在 `i18n-01` 上追加普通提交（作者 `yu ziyi`）；**严禁** force push、rebase、reset --hard 或将 `main` 合并进 `i18n-01`。

## 2. 权威文件（先完整阅读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）
2. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_02.md`（**本轮主授权**）
3. `docs/handoffs/I18N-01/I18N-01_G2_TECHNICAL_REVIEW.md`（§3 技术依据）
4. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`EXECUTION_AUTHORIZATION.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`
5. **冻结 QA 计划路径（仅抄路径，不执行 QA）：** `docs/handoffs/I18N-01/QA_PLAN.md`（及后续更新后的 QA 附录）

## 3. 详细返工要求（仅此 3 项，严格按 Addendum 02 §2 执行）

1. **修复中文空项目 4 个资源按钮误启用（`ContinueResearch.tsx`）：**
   - 移除对已翻译标签的 `startsWith('No ')` 判断；改为依据资源存在性计算 `disabled`，依据原始状态码选择图标。
   - 补回归测试：空项目在 `zh-CN ↔ en` 双向切换时 4 个按钮均保持正确禁用；真实资源标题以 `"No "` 开头时不被误禁用。
2. **修复已打开资源详情切语言残留中文（`ContinueResearch.tsx`、`Inspector.tsx` 及必要载荷类型）：**
   - `onInspect` 传入并保存原始未翻译状态标识，渲染时在 `Inspector` 按活跃语言实时翻译。
   - 补回归测试：中文下打开本地目录/资源详情后不关闭面板连续切换 `zh-CN → en → zh-CN`，验证状态文案实时更新、原始标题原值保留且焦点不丢失（冻结矩阵第 3、15 行）。
3. **补齐扫描器覆盖范围并更正开发报告（`src/i18n/i18n.test.tsx` 及新证据报告）：**
   - 补齐 `venue opportunity`、`submission` 深链路由，以及代表性弹窗与错误态扫描/断言覆盖。
   - 在新证据报告中更正路由用例精确计数（此前为 26 而非 27），并如实披露扫描器对演示字面量屏蔽与 `tx`/`tm` 透传的盲区。

## 4. 本轮允许修改的文件与禁止事项

- **允许修改（仅限 `i18n-01` 分支）：** `src/features/research/components/ContinueResearch.tsx`、`src/components/Inspector.tsx`、`src/App.tsx`（仅若载荷类型/状态需要）、`src/i18n/**`（禁止改动同步词典加载架构）、`src/**/*.test.ts(x)`（仅新增测试，**禁止删减或放宽既有断言**）。
- **证据分支（`i18n-01-run-reports`）：** 追加新文件 `docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`（不覆盖旧 `I18N-01_DEVELOPER_EVIDENCE.md`）。
- **执行环境：** 本地 WSL `~/pw-exec`（Node 24）或云端独立容器（Node 24，独立 clone，作者 `yu ziyi`）均可，报告须如实记录实际环境与 Node 版本。
- **严禁：** 修改 `.github/workflows/**`（`i18n-01-ci.yml` 与 `module-009-ci.yml` 均不可改动）、持久化目录、`types.ts` schema/版本、迁移、`package.json`、lockfile、冻结 007–009 文档；禁止异步化词典（`DEC-14=A` 已接受 `+49.68 kB`）；禁止合并、PR 转 Ready、关闭 Issue #21 或写独立 QA verdict。

## 5. 验收条件与交付

1. 本机/容器运行：`npm run typecheck`、`npm run lint`（0 errors / 仅既有 12 warnings）、`npm run build`、`npm test -- --run`、`git diff --check` 全部通过。
2. 推送至 `i18n-01` 后，确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success`。
3. 在 `i18n-01-run-reports` 追加 `docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`，并在 PR #22 发表事实评论（含新 exact SHA、parent SHA、CI run、测试前/后数量、扫描器精确用例数、更新后的包体积 gzip、改动清单与已知限制）。
4. 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=1 re=PM_TO_EXECUTION.md@1 status=DONE task_id=I18N-01-REWORK-01`，提交信息 `bus(execution): seq 1 I18N-01-REWORK-01` 到 `main`），随后 **STOP**。

## 6. STOP 条件

若 `i18n-01` 远端 HEAD 不等于 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`、需要修改白名单外文件、出现环境/CI 失败或任何指令冲突，立即在 `docs/bus/EXECUTION_TO_PM.md` 写 `status=STOP` 回流 PM 并停止。
