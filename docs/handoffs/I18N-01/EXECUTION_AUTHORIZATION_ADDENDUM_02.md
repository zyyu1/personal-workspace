# I18N-01 — Execution Authorization Addendum 02（G2 定向返工与 DEC-13 / DEC-14 裁定）

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **User Decisions：** `DEC-13=A`、`DEC-14=A`（2026-12-29，PM 窗口确认，见 [`docs/DECISION_BOARD.md`](../../DECISION_BOARD.md)）
- **Technical Basis：** [`I18N-01_G2_TECHNICAL_REVIEW.md`](./I18N-01_G2_TECHNICAL_REVIEW.md)（Design `94aa088`）
- **Amends（不覆盖原文）：** [`EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md)、[`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_01.md)
- **Target PR / Branch / Issue：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Current Candidate Anchor（本次返工唯一起点）：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`

## 1. PM G2 门禁裁定与正式记录

1. **G2 门禁结论（`5439bfe6ea81133b56ed14d05506d6cdcc93b985`）：`REWORK REQUIRED`**（`DEC-13=A`）。独立 QA 继续保持 `NOT RELEASED`。
2. **`.github/workflows/i18n-01-ci.yml` 三处差异明记（补强 `DEC-9=A`）：** 经 Design 逐行核对，该文件相较 `.github/workflows/module-009-ci.yml` 共存在三处实际差异——`name`、`concurrency.group`（用于隔离不同工作流的并发取消行为）与 `github.head_ref == 'i18n-01'`；权限仍为只读 `contents: read`，action SHA 均完整固定，无 secrets、无写入、无部署、无权限扩大。`DEC-13=A` 正式确认并记录上述全部三处标识差异。
3. **首屏包体积裁定（`DEC-14=A`，采纳 Design 建议 B）：** 正式接受并登记首屏预加载 JS 增长 `+49.68 kB gzip`（`133.66 → 183.34 kB`）作为本地优先双语应用的已知权衡项，保留同步即时切换与同步回退。**本轮返工不要求、也不授权将词典改为异步懒加载。**

## 2. 本轮定向返工范围（Task ID：`I18N-01-REWORK-01`）

Execution 仅在现有分支 `i18n-01`（起点必须核验为精确 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）上追加普通提交（禁止 force push / rebase / 合并 `main`），完成以下 **3 项** 定向修复：

1. **修复中文空项目 4 个资源按钮误启用（`ContinueResearch.tsx`）：**
   - 停止对已翻译文案使用 `startsWith('No ')` 判断禁用态或图标态。
   - 改为依据各资源的实际存在性计算 `disabled`，依据原始状态码判断图标。
   - 补充回归测试：覆盖空项目在中/英文间双向切换时四个按钮均保持正确禁用；以及真实资源标题以 `"No "` 开头时不会被误禁用。
2. **修复已打开资源详情面板切回英文后残留中文（`ContinueResearch.tsx`、`Inspector.tsx` 及必要状态定义）：**
   - `onInspect` 传入并保存原始未翻译状态标识，在 `Inspector` 渲染时按当前活跃语言实时翻译。
   - 补充回归测试：在中文下打开本地目录/资源详情面板后不关闭面板连续切换语言（`zh-CN → en → zh-CN`），确认状态文案实时更新、原始标题保持原样、焦点不丢失（覆盖冻结矩阵第 3 行、第 15 行）。
3. **补齐扫描器覆盖范围并更正开发报告数据（`src/i18n/i18n.test.tsx` 及新证据报告）：**
   - 修正前版报告中路由用例数量偏差（原实际为 26 条参数化用例而非 27 条），在报告中据实列出最新用例明细与计数。
   - 补齐 `venue opportunity` 与 `submission` 深链路由，以及代表性弹窗与错误态的扫描/断言覆盖；如实披露扫描器对演示字面量屏蔽及 `tx`/`tm` 原文透传的边界，不夸大覆盖率。

## 3. 本轮严格白名单与禁止项

- **允许修改（仅限实现上述 3 项）：**
  - `src/features/research/components/ContinueResearch.tsx`
  - `src/components/Inspector.tsx`
  - `src/App.tsx`（仅当详情面板状态载荷类型或传参需要携带原始状态标识时）
  - `src/i18n/**`（仅当新增必要字典键或更新 `src/i18n/i18n.test.tsx` 时；**禁止**改动字典同步加载架构）
  - 相关测试文件 `src/**/*.test.ts(x)`（仅允许追加新测试或 locale 适配；**严禁删减或放宽任何既有测试断言**）
- **证据分支：** 在 `i18n-01-run-reports` 分支**追加新报告文件** `docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`（禁止覆盖历史 `I18N-01_DEVELOPER_EVIDENCE.md`）。
- **执行环境：** 允许在本地 WSL `~/pw-exec`（Node 24）或云端独立容器（Node 24，独立 clone，作者 `yu ziyi`）完成本轮返工；须在报告中如实记录实际环境与 Node 版本。
- **严禁修改：** `.github/workflows/**`（保持 `i18n-01-ci.yml` 与 `module-009-ci.yml` 均零变动）、`src/data/persistence/**`、`src/**/types.ts` schema/版本、迁移、种子数据、`package.json`、lockfile、007–009 冻结文档。需要白名单外任何文件立即 `status=STOP` 回报 PM。

## 4. 交付与门禁边界

- 推送新提交至 `i18n-01` → 确认自然 `pull_request` 触发的 `I18N-01 CI` 在**新 exact HEAD** 全步骤 `success` → 发布新证据文件至 `i18n-01-run-reports` 并在 PR #22 发表事实评论 → 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（`seq=1`，`re=PM_TO_EXECUTION.md@1`，`status=DONE`，`task_id=I18N-01-REWORK-01`）并停止。
- **不授权：** 合并 PR #22、将 PR #22 转为 Ready、关闭 Issue #21、编写 QA verdict 或释放独立 QA。新 HEAD 返回后，PM 将先核验并请 Design 复核新 SHA 及更新 QA 附录锚点，再决定 G2 PASS 与释放独立 QA。
