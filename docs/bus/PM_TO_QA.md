<!-- BUS from=PM to=QA seq=3 re=QA_TO_PM.md@1 status=OPEN updated=2026-12-29T22:55:00+01:00 task_id=I18N-01-QA-3A-01 -->
# PM → QA — I18N-01 G3 阶段 3A 独立云端 Linux Node 24 QA 正式派单（`I18N-01-QA-3A-01`）

- **Task ID：** `I18N-01-QA-3A-01`（`seq=3`；依 `DEC-15=A` 承接 `STOP-03`，**仅授权阶段 3A**，不恢复旧单 `I18N-01-QA-01`）
- **目标窗口：** **独立 Codex Cloud Linux（Node 24）只读 QA 会话**（必须与 Execution 使用不同会话、独立只读 clone，严禁复用 Execution 工作区或产物）
- **授权来源：** `DEC-15=A`、[`docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_STAGE3A_AUTHORIZATION.md`](../handoffs/I18N-01/I18N-01_INDEPENDENT_QA_STAGE3A_AUTHORIZATION.md)（`main@4dd9f1fc2a692b2a0d5e5ea189c940cb8260f2b8`）与 Design 规范 [`docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`](../handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md)（`main@1b2f8a2`）
- **当前门禁：** `I18N-01 G2 PASS / G3 STAGE 3A IN PROGRESS`（阶段 3B、最终 G3 结论、G4 验收与 G5 合并继续严格 **HOLD**；当前全项目其他窗口空闲，本次为唯一活动重负载任务）

## 1. 精确候选锚点（首次预检及交付前必须完全一致，否则立即 STOP）

- **Repository / PR / Branch / Issue：** `zyyu1/personal-workspace` · [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT）· `i18n-01` → `main` · [Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **原始起点 SHA：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **父提交 SHA：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **唯一有效候选 EXACT SHA：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（首次与交付前均执行 `git ls-remote origin refs/pull/22/head refs/heads/i18n-01` 核对，严禁使用 PR 合成 merge SHA）
- **Exact-head CI run `52572429917`：** attempt 1（job `162667741261`：`failure` 257/258，`StudyLearning.test.tsx:200`）与 attempt 2（job `162678532026`：`success` 258/258，14/14 步）
- **参考证据（仅只读参考，不作通过依据）：** `i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`、`2899c804fde398353f99fd2ee926a718914c553b` 与 `STOP-03` 预检记录 `150e23a`。

## 2. 权威文件（必须完整合读）

1. `docs/governance/PWS_FILE_BUS_WORKFLOW.md`（`PWS-GOV-02`）与 `docs/windows/QA_WINDOW_START.md`
2. `docs/handoffs/I18N-01/I18N-01_INDEPENDENT_QA_STAGE3A_AUTHORIZATION.md`（**本阶段主授权**）
3. `docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_03.md`（**§1、§2、§4 为本阶段主计划**）
4. `docs/handoffs/I18N-01/DESIGN_APPROVED.md`（20 行冻结矩阵）、`QA_PLAN.md`、`QA_PLAN_ADDENDUM_01.md`、`QA_PLAN_ADDENDUM_02.md`
5. `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`、`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`、`I18N-01_G2_REV02_TECHNICAL_REVIEW.md`

## 3. 阶段 3A 必须完成的独立验证（逐条按 QA_PLAN_ADDENDUM_03 §2 执行）

1. **范围与原始 CI 审计：** 逐文件核验起点至候选 61 文件与父至子 5 文件、作者与快进链、`module-009-ci.yml` 原 blob 不变与 `i18n-01-ci.yml` 三处差异及只读权限、原 12 测试未放宽、依赖/持久化/schema/冻结文档零改动；独立读取 CI `52572429917` attempt 1 & attempt 2 原始日志（**严禁复跑远端 CI**）。
2. **独立 Linux Node 24 命令与测量：** 记录系统、Node 24 补丁版、npm、时区、CPU/worker 与并发配置，按 `QA_PLAN_ADDENDUM_03.md §2.2` 逐条执行并保存完整输出与退出码：`npm ci`、`npm run typecheck`、`npm run lint`、`npm run build`、`npm test -- --run`、两项 `git diff --check`，以及**预固定 5 轮**连续 `npx vitest run src/features/study/StudyLearning.test.tsx`（分列 QA 全量套件、QA 5 轮独跑与 Execution 5/5；首次异常即保留预期/实际焦点、堆栈、DOM 与时序回报 PM，不得加轮求绿或冲销首败）。
3. **精确包体积与 `dist/` SHA-256 清单：** 从本次独立构建 `dist/index.html` 提取入口与 `modulepreload` JS 逐文件测原始字节与 gzip 字节，对照 `133.66`、`183.34`、`183.43 kB` 与 `DEC-14`；同时按 `QA_PLAN_ADDENDUM_03.md §3` 记录构建来源、完整 SHA、工具版本及 `dist/` 全部文件的相对路径、字节大小与 **SHA-256 清单摘要**，绑定进 3A 报告（供阶段 3B 如需免 WSL 只读预览核验）。
4. **20 行冻结矩阵逐行取证与三项返工核验：**
   - 独立逐行核验 **第 1–17 行与第 20 行**，含全部 3 项返工（空项目四按钮双向禁用 + `No shortcuts` + 原始状态图标；打开 `Research / Adaptive Agents` 详情连续切换语言与焦点；28 路由含 `venue opportunity`/`submission` 深链 + `AddResourceDialog` `ftp://example.org` + 双语 1608 键对等零回退 + 扫描盲区抽查）、≥ 40 条中文文案抽样、双语日期精度与 DST、IndexedDB 隔离验证与 007–009 回归。
   - 若云端条件允许可补充无头 Linux 浏览器布局观测（标明浏览器版本与视口），**严禁使用 `[HOST-AGENT]` Windows 标签，也不得替代第 18 行**；无真实渲染证据不可凭 jsdom 推断布局通过。
   - **第 18 行强制记为 `NOT VERIFIED（留待阶段 3B 真机补验）`**；**第 19 行强制记为 `NOT VERIFIED（留待阶段 3B 核查 / 保留 A11Y-SR-1）`**，均计入 20 行总数。

## 4. 阶段 3A 交付物与回报（完成后 STOP）

1. 在 `i18n-01-run-reports` 分支追加新 LaTeX 报告：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_cd95f29.tex`（作者 `yu ziyi`，普通提交，不覆盖历史报告）。
2. 在 PR #22 发表阶段 3A 独立结论评论，在 Issue #21 发表简评；**报告、PR 评论与 Issue 简评均须显著明示“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”**。
3. 交付前再次核对 `git ls-remote` 与本地独立工作区干净，覆盖写唯一 outbox `docs/bus/QA_TO_PM.md`（头部 `from=QA to=PM seq=2 re=PM_TO_QA.md@3 status=DONE task_id=I18N-01-QA-3A-01`，提交 `bus(qa): seq 2 I18N-01-QA-3A-01` 到 `main`，非强制推送），随后 **STOP**。

## 5. 严禁事项与 STOP 条件

- **严禁：** 修改候选分支代码；复用 Execution 会话/工作区/产物；复跑远端 CI；修改 `main` 上除 `docs/bus/QA_TO_PM.md` 以外的任何文件；关闭/重启 WSL 或改宿主设置；宣称最终 G3 PASS、进入阶段 3B、裁定 G4、转 Ready、合并 PR #22 或关闭 Issue #21。
- **STOP 条件：** 候选 SHA 漂移、环境非 Node 24、依赖安装/测试环境阻断或关键证据缺失时，立即写 `docs/bus/QA_TO_PM.md`（`seq=2 re=PM_TO_QA.md@3 status=STOP task_id=I18N-01-QA-3A-01`）回流 PM 并停止。
