<!-- BUS from=PM to=EXECUTION seq=3 re=EXECUTION_TO_PM.md@2 status=OPEN updated=2026-12-29T18:20:00+01:00 task_id=I18N-01-REWORK-01R3 -->
# PM → Execution — I18N-01 `cd95f29` 单次受控 CI 复跑与证据补齐（`I18N-01-REWORK-01R3`）

- **Task ID：** `I18N-01-REWORK-01R3`（`seq=3`；承接前序 `I18N-01-REWORK-01R2` 及 `STOP-02`）
- **前序记录：** `I18N-01-REWORK-01R2`（`PM_TO_EXECUTION.md@2`）已在 Codex Cloud Linux（Node v24.22.3）完成 3 项定向修复并推送 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（仅改动 5 个白名单内文件，本地 258/258 全通过），但自然 `pull_request` 触发的 `I18N-01 CI` run `52572429917` attempt 1 在未改动文件 `src/features/study/StudyLearning.test.tsx:200`（`toHaveFocus()` 收到 Close 按钮而非 `New learning unit` 输入框）失败（257/258），Execution 按规于 `EXECUTION_TO_PM.md@2`（`24d4e5b2f038db03c75eb9a5746a0b865f0869db`）回报 `status=STOP`。
- **目标窗口：** Execution（Codex Cloud Linux Node 24 独立容器会话）
- **授权来源：** `DEC-13=A`、`DEC-14=A`、`EXECUTION_AUTHORIZATION_ADDENDUM_02.md` 及 `PWS-GOV-02 §11`（PM 阻塞协调权限；**零代码修改、零白名单扩大**）
- **当前门禁：** `I18N-01 G2 REWORK REQUIRED`（唯一在途重负载任务；独立 QA 尚未释放）

## 1. 精确锚点（零代码变更，预检不符立即 STOP）

- **候选分支 / PR / Issue：** `i18n-01`、[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT）、[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
- **冻结候选 HEAD（本次任务禁止修改任何代码或移动此 HEAD）：** `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`（父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`）
- **目标 CI run：** `I18N-01 CI` run `52572429917`（attempt 1 失败记录须完整保留并如实披露）

## 2. 授权执行的最小诊断与证据动作（仅限以下步骤）

1. **只读核验：** 确认远端 `i18n-01` 与 PR #22 实时 HEAD 均为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，工作区干净。
2. **至多一次受控 CI 复跑（`attempt 2`）：**
   - 对 exact `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 的 `I18N-01 CI` run `52572429917` 触发**唯一一次**全量复跑（`attempt 2`），等待完成并记录全部步骤结论。
3. **定向复现核查（不改代码）：**
   - 在干净的 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` 独立容器中，连续运行 `npx vitest run src/features/study/StudyLearning.test.tsx` **5 次**，记录精确通过次数（`X/5`）及每次耗时/异常；同时记录 `npm run build` 的主包、`persistence` 分包及入口+预加载 JS 总计 gzip 体积。
4. **按实测结果二选一分支交付：**
   - **分支 A（CI `52572429917` attempt 2 全步骤 `success` 258/258，且本地 `StudyLearning.test.tsx` 5/5 通过）：**
     - 在 `i18n-01-run-reports` 分支追加新文件 `docs/handoffs/I18N-01/reports/I18N-01_REWORK_01_DEVELOPER_EVIDENCE.md`（禁止覆盖旧 `I18N-01_DEVELOPER_EVIDENCE.md`）。
     - **强制如实披露：** 报告必须完整记录 `52572429917` **attempt 1 FAIL**（`StudyLearning.test.tsx:200` 焦点断言失败详情）与 **attempt 2 SUCCESS**（258/258），以及本地 5/5 复测结果、exact SHA `cd95f29`、parent `5439bfe`、5 个改动文件明细、28 条路由扫描用例与弹窗/错误态测试明细、双语 1608 键、最新 Vite gzip 体积、扫描器盲区（演示字面量掩码与 `tx`/`tm` 透传）、执行环境（Codex Cloud Linux Node v24.22.3）及 Git Data API 非强制快进推送说明。**严禁隐瞒 attempt 1 失败。**
     - 在 PR #22 发表事实评论（含报告链接、attempt 1 FAIL 与 attempt 2 SUCCESS 摘要）。
     - 覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `from=EXECUTION to=PM seq=3 re=PM_TO_EXECUTION.md@3 status=DONE task_id=I18N-01-REWORK-01R3`，提交 `bus(execution): seq 3 I18N-01-REWORK-01R3` 到 `main`），随后 **STOP**。
   - **分支 B（CI `52572429917` attempt 2 再次失败，或本地 5 次复测中出现任意失败）：**
     - **严禁触发 attempt 3，严禁擅自修改代码或放宽测试。**
     - 不追加正式通过报告、不评论 PR；立即覆盖写 `docs/bus/EXECUTION_TO_PM.md`（头部 `seq=3 re=PM_TO_EXECUTION.md@3 status=STOP task_id=I18N-01-REWORK-01R3`），附 attempt 2 与本地复测精确失败证据，回流 PM 升级交 Design 做根因技术分析。

## 3. 严禁事项

- 严禁修改 `i18n-01` 分支任何源码、测试或 workflow 文件；严禁改变候选 HEAD `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；严禁进行第 3 次（`attempt 3`）重试；严禁隐瞒 `attempt 1` 失败；严禁合并 PR #22、转 Ready、关闭 Issue #21 或释放/编写独立 QA 结论。

## 4. 下一步

- 分支 A 返回 `DONE` 后，PM 将连同 `attempt 1` 失败披露与 `cd95f29` 改动一并派发 Design 进行 G2 复审（含对该焦点抖动的专业技术意见及更新 `QA_PLAN_ADDENDUM` 锚点）。
- 分支 B 返回 `STOP` 后，PM 直接派发 Design 对 `StudyLearning.test.tsx:200` 失败进行根因分析。
