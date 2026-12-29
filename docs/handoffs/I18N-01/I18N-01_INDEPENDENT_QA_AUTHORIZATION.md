# I18N-01 — G2 PASS Ruling & Independent Review Only QA Authorization (G3)

- **Owner：** PM Window（唯一写者，依据 `PWS-GOV-02 §6`）
- **Date：** 2026-12-29
- **Task ID：** `I18N-01-QA-01`
- **Authorization Basis：** `DEC-6=A`、`DEC-7`、`DEC-8=A`、`DEC-9=A`、`DEC-11=A`、`DEC-12=A`、`DEC-13=A`、`DEC-14=A`；Design 技术复审 [`I18N-01_G2_REV02_TECHNICAL_REVIEW.md`](./I18N-01_G2_REV02_TECHNICAL_REVIEW.md)（`main@d1d2fa5c641a97649f40b257679f72d59318b820`）及 PM 独立核验。

## 1. Formal G2 Ruling

- **Target Candidate：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01` → `main`），[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **Original Start SHA：** `cec428511eec1060f838feece68f8c32cc83e74d`
- **Previous Parent SHA：** `5439bfe6ea81133b56ed14d05506d6cdcc93b985`
- **Approved G2 Candidate Exact SHA：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`
- **G2 Gate Decision：** **`G2 = PASS`**（2026-12-29，PM 正式裁定）

### Recorded G2 Basis & Disclosures
1. **范围与返工核验：** 起点至父提交 61 文件合规（含 `DEC-9=A` 云端容器与 `.github/workflows/i18n-01-ci.yml` 及 `DEC-13=A` 明记之 `name` / `concurrency.group` / `github.head_ref` 三处差异，只读权限未扩大）；父至子仅 5 个 Addendum 02 白名单文件（+106/−9），前序评审 §3 三项缺陷均已关闭；双语各 1608 键对等、28 条路由扫描用例 + `AddResourceDialog` 协议错误覆盖；原 12 个测试文件零改动。
2. **首屏包体积按实更新登记（`DEC-14=A`）：** 入口及预加载 JS 合计 `183.43 kB gzip`（`index` `121.87` + `persistence` `55.68` + 其余预加载服务分包），较原始基线 `133.66 kB` 增 `+49.77 kB`（较前版 `183.34 kB` 微增 `+0.09 kB`），同步双词典与回退架构未变，仍属 `DEC-14=A` 已接受之已知权衡。
3. **CI 与焦点稳定性风险强制交 G3 独立复核：** 自然 `pull_request` CI run `52572429917` 在同 SHA `cd95f29` 首次 attempt 1（job `162667741261`）失败于 `StudyLearning.test.tsx:200`（257/258），受控复跑 attempt 2（job `162678532026`）14/14 步全绿（258/258）；Execution 单文件 5/5 未附逐次原始终端日志，根因未定。**严禁将 attempt 2 通过视为根因已查明；独立 QA 必须按 `QA_PLAN_ADDENDUM_02.md §2` 重点核验并保留任何首次失败证据。**

## 2. G3 Independent Review Only QA Authorization

PM 正式授权 **独立 Review Only QA 窗口**（须与 Execution 为不同会话及独立只读工作区）对精确候选 **`cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`** 执行完整 G3 独立验证。当前全项目其他重负载窗口均已停止，本次 QA 为唯一活动重负载任务。

### Binding Authority Stack（必须完整合读，不得删减）
1. [`docs/governance/PWS_FILE_BUS_WORKFLOW.md`](../../governance/PWS_FILE_BUS_WORKFLOW.md)（`PWS-GOV-02`，含 §4.3、§8、§9 主机测试限制、§11 STOP 规则）
2. [`docs/handoffs/I18N-01/DESIGN_APPROVED.md`](./DESIGN_APPROVED.md)（冻结验收矩阵第 1–20 行）
3. [`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`](./EXECUTION_AUTHORIZATION.md)、[`EXECUTION_AUTHORIZATION_ADDENDUM_01.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[`EXECUTION_AUTHORIZATION_ADDENDUM_02.md`](./EXECUTION_AUTHORIZATION_ADDENDUM_02.md)
4. [`docs/handoffs/I18N-01/QA_PLAN.md`](./QA_PLAN.md)、[`QA_PLAN_ADDENDUM_01.md`](./QA_PLAN_ADDENDUM_01.md)、[`QA_PLAN_ADDENDUM_02.md`](./QA_PLAN_ADDENDUM_02.md)（**Rev02 重锚主计划**）
5. Reference only（不作通过依据）：`i18n-01-run-reports@e0ad3d78f458a7d52b10ef8a1fd8319a79cff3af`（`I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`）与 `2899c804fde398353f99fd2ee926a718914c553b`（`I18N-01_DEVELOPER_EVIDENCE.md`）

## 3. Required Deliverables & Strict Boundaries

- **独立只读验证：** 首次 `git ls-remote` 与交付前复核均须确认 PR #22 / `i18n-01` / checkout 精确等于 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；本地运行 WSL Node 24 全套命令与独立 `StudyLearning.test.tsx` 稳定性核查；执行真实 Windows Chrome Guest 全路由双语走查（1440 / 1024 / 390，含 Progress 建单元 Escape 焦点时序，严格遵守 `PWS-GOV-02 §9` 并标注 `[HOST-AGENT]` / `[HOST-OPERATOR]`）；第 19 行读屏实际语音不可观察须如实标 `NOT VERIFIED`（保留 `A11Y-SR-1`）。
- **完整报告与回报：**
  1. 在 `i18n-01-run-reports` 分支追加新 LaTeX 报告 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_cd95f29.tex`（普通提交，不覆盖历史报告）。
  2. 在 PR #22 发表完整独立 QA 结论评论，在 Issue #21 发表简评。
  3. 确认独立只读工作区干净后，覆盖写 `docs/bus/QA_TO_PM.md`（头部 `from=QA to=PM seq=1 re=PM_TO_QA.md@1 status=DONE task_id=I18N-01-QA-01`，提交 `bus(qa): seq 1 I18N-01-QA-01` 到 `main`），随后 **STOP**。
- **严禁事项：** 不得修改候选分支代码或向 `i18n-01` 推送；不得自行复跑远端 GitHub Actions CI；不得向 `main` 写入除 `docs/bus/QA_TO_PM.md` 以外的任何文件；不得放宽 20 行冻结矩阵或以重复运行冲销首次失败；不得裁定 G4、转 Ready、合并 PR #22 或关闭 Issue #21。
- **STOP 条件：** 实时 HEAD 偏离 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`、环境/WSL 资源不可用、授权冲突或关键证据缺失时，立即写 `docs/bus/QA_TO_PM.md` 为 `seq=1 status=STOP` 回流 PM。
