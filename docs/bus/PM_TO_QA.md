<!-- BUS from=PM to=QA seq=1 re=QA_TO_PM.md@0 status=OPEN updated=2026-12-29T19:06:00+01:00 task_id=I18N-01-QA-01 -->
# PM → QA — I18N-01 独立 Review Only QA 正式派单（G3，`I18N-01-QA-01`）

- **Task ID：** `I18N-01-QA-01`（`seq=1`）
- **目标窗口：** 独立 Review Only QA 窗口（必须与 Execution 为不同会话及独立只读工作区）
- **门禁与授权来源：** PM 已采纳 Design `I18N-01-G2-REV-02`（`d1d2fa5c641a97649f40b257679f72d59318b820`）并正式裁定 **`G2 = PASS`**，发布 [`docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md)（`main@ace46a122197f7dffaff8b34c4169e5d137f9075`）。当前全项目其他重负载窗口均已停止，本次 QA 为唯一活动重负载任务。

## 1. 精确候选锚点（首次及交付前均须核验一致，否则立即 STOP）

- **Repository / PR / Branch / Issue：** `zyyu1/personal-workspace` · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT）· `i18n-01` → `main` · [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **原始起点 SHA：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **父提交 SHA：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **唯一有效候选 EXACT SHA：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **Exact-head CI run `52572429917`：**
  - attempt 1（job `162667741261`）：`failure`（257/258，`StudyLearning.test.tsx:200` 焦点断言失败，Post Setup Node skipped）
  - attempt 2（job `162678532026`）：`success`（14/14 步全绿，258/258）
- **Developer Evidence（仅作只读参考，不作通过依据）：** `i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`（`I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`）及 `2899c804fde398353f99fd2ee926a718914c553b`（`I18N-01_DEVELOPER_EVIDENCE.md`）；[PR #22 comment 8194110979](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8194110979)

## 2. 权威文件（必须完整合读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）与 `docs/windows/QA_WINDOW_START.md`
2. `docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_AUTHORIZATION.md`（**PM 正式 G2 PASS 与 G3 授权**）
3. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`（冻结验收矩阵第 1–20 行）
4. `docs/handoffs/I18N-01/QA_PLAN.md`、`QA_PLAN_ADDENDUM_01.md`、`QA_PLAN_ADDENDUM_02.md`（**Rev02 重锚验证主计划**）
5. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`
6. `docs/handoffs/I18N-01/I18N-01_G2_REV02_TECHNICAL_REVIEW.md`

## 3. 核心验证要求（逐条按 QA_PLAN + 附录 01 + 附录 02 执行）

1. **只读预检与范围审计：** `git ls-remote` 确认实时 PR/分支/checkout 精确等于 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；核对 `cec4285..cd95f29` 全部改动符合原授权与 `DEC-9` / `DEC-13`（仅增只读 `.github/workflows/i18n-01-ci.yml`，逐行确认 `name` / `concurrency.group` / `github.head_ref` 三处差异、`module-009-ci.yml` 零改动、固定 action SHA、无权限扩大）；核对 `5439bfe..cd95f29` 仅 5 文件；确认无新增依赖/schema/持久化/原 12 测试放宽；核对首屏实际构建与预加载清单 gzip（对比基线 `133.66` 与前版 `183.34`，当前登记 `183.43 kB / +49.77 kB`，记录第 16 行）。
2. **CI 原始日志与焦点稳定性重点复核（第 13、15、17、20 行）：**
   - 独立读取 `52572429917` attempt 1（`162667741261`）与 attempt 2（`162678532026`）原始日志；**严禁自行复跑远端 CI**。
   - 在独立只读 WSL Node 24 环境运行 `npm ci`、`npm run typecheck`、`npm run lint`、`npm run build`、原样 `npm test -- --run`、`git diff --check`。
   - 独立运行 `npx vitest run src/features/study/StudyLearning.test.tsx`，记录次数、耗时、环境、并发设置与每次结果（与 Execution 5/5 分列）；**不得靠重复运行冲销首次失败**。
   - 在真实 Windows Chrome Guest 双语进入 Progress，测试“创建学习单元后立即 Escape”及“面板稳定后 Escape”以及“从单元按钮打开后 Escape”，记录面板出现、关闭按钮聚焦、Escape、卸载及焦点归还顺序；若再现问题，保留首败日志与步骤回 PM。
3. **三项返工与完整 20 行冻结矩阵：**
   - 验证空项目 `zh-CN → en → zh-CN` 四个资源按钮均禁用、真实 `No shortcuts` 标题可打开且原文保持、原始状态驱动图标；
   - 验证中文打开 `Research / Adaptive Agents` 详情后不关闭面板连续切 `en → zh-CN`，状态按 `不可用 → Unavailable → 不可用` 实时更新、标题原值保持、真实键盘可达与焦点不丢；
   - 独立核验双语各 1608 键对等/零回退、28 条路由（含 `venue opportunity` 与 `submission` 深链）、`AddResourceDialog` `ftp://example.org` 中英文拒绝提示及扫描盲区抽查；
   - 完成 ≥ 40 条中文文案抽样、双语日期精度与 DST、IndexedDB schema/备份不变、007–009 回归；
   - 第 18 行真实 Windows Chrome Guest 双语全路由（1440 / 1024 / 390，含时间线与窄栏溢出区分），严格遵守 `PWS-GOV-02 §9` 并准确标注 `[HOST-AGENT]` / `[HOST-OPERATOR]`；
   - 第 19 行屏幕阅读器如不可观察实际语音须如实标 `NOT VERIFIED`（保留 `A11Y-SR-1`）。

## 4. 交付物与回报（完成后 STOP）

1. 在 `i18n-01-run-reports` 分支追加新 LaTeX 报告：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_cd95f29.tex`（普通提交，不覆盖任何旧报告）。
2. 在 PR #22 发表完整独立 QA 报告评论，在 Issue #21 发表简评。
3. 交付前再次核对 PR #22 HEAD 未漂移且本地独立工作区干净。
4. 覆盖写唯一 outbox `docs/bus/QA_TO_PM.md`（头部 `from=QA to=PM seq=1 re=PM_TO_QA.md@1 status=DONE task_id=I18N-01-QA-01`，正文含 PR、exact SHA、报告链接、独立 verdict、20 行矩阵统计、P0/P1/P2 缺陷与复现步骤、NOT VERIFIED 清单及焦点稳定性复核摘要），提交 `bus(qa): seq 1 I18N-01-QA-01` 到 `main`（作者 `yu ziyi`，非强制推送），随后 **STOP**。

## 5. 严禁事项与 STOP 条件

- **严禁：** 修改候选代码或推送 `i18n-01`；自行复跑远端 CI；修改 `main` 上除 `docs/bus/QA_TO_PM.md` 以外的任何文件；放宽 20 行矩阵或伪造通过；裁定 G4、转 Ready、合并 PR #22 或关闭 Issue #21。
- **STOP 条件：** 候选 HEAD 漂移、WSL / Windows 宿主机资源不足（如 OOM / HCS 错误）、授权冲突或关键证据缺失时，立即在 `docs/bus/QA_TO_PM.md` 写 `seq=1 status=STOP`（`re=PM_TO_QA.md@1`，`task_id=I18N-01-QA-01`）附卡点与已获证据回流 PM 并停止。
