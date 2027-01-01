# I18N-01 · 阶段 3A 独立 QA 授权 · db24d17

PM · 2027-01-01 · Task `I18N-01-QA-3A-03` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-19=A`：** 用户 2027-01-01 05:48:42 CET 原话“批准 A：仅本次 Claude 独立 QA（推荐）”。本授权仅用于本次 3A，只释放下列固定候选。

## 1. 执行者与独立性

- 一个全新的 Claude 云窗口（Opus 5.6 High）担任唯一独立 QA。对“QA 仅用 Dot、不建 QA 云窗”的例外仅限本次，3B 及以后不适用。
- 独立会话、全新克隆、独立工作区。不读取或沿用 PM、Design、Execution 或 Dot 的工作区、产物、浏览器配置和结论，不访问用户电脑。仓库内的开发与旧 QA 报告仅供对照，不能抵扣验证。

## 2. 固定候选与验收依据

- [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`，起点 `cec428511eec1060f838feece68f8c32cc83e74d`。开工、验证完成和交付前各核对一次。
- 按[附录 05](QA_PLAN_ADDENDUM_05.md) 及其沿用的[附录 04](QA_PLAN_ADDENDUM_04.md) 完整执行 3A。[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值不变，第 18、19 行填 NOT VERIFIED。

## 3. 环境许可

- 开工按附录 05 §6 自查一次，全部符合即直接继续，不另行回报等待；不符合则 STOP。
- 使用环境自带的 Node 24（`/opt/node24`）、Chromium（`/opt/pw-browsers/chromium`）和浏览器驱动。记录实际版本，与 CI 不同处如实说明。
- `npm ci` 仅可访问 `registry.npmjs.org`，依赖以候选锁文件为准。不安装系统包，不另行下载浏览器，不增改候选依赖。
- 浏览器以普通用户运行，**不得关闭沙箱**。CI workflow 的启动命令带 `--no-sandbox`，不得照抄；原 smoke 脚本通过 CDP 连接已启动的浏览器，脚本无需修改。
- 探针、夹具、日志及附录 05 §5 的 P2 一次性副本均放在候选仓库之外，候选 clone 保持干净。

## 4. 执行规则

- 首次失败如实保留，按附录预定的次数执行，不追加轮次求绿，不放宽等待或断言。产品失败记录严重度和最小复现后，继续完成其余可独立验证的项目。
- 候选 SHA 漂移、环境不符、独立性无法保证或关键证据无法取得时 STOP。
- 不改候选，不向 `i18n-01` 推送，不重跑远端 CI，不修复缺陷。

## 5. 交付

1. 在 `i18n-01-run-reports` 以作者 `yu ziyi` 普通提交新增 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex`，不覆盖旧报告。
2. PR #22 结论评论与 Issue #21 简评各一条。报告和两处评论均写明“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。
3. 在 `main` 只写 `docs/bus/QA_TO_PM.md`：seq=5，re=PM_TO_QA.md@10，同一 task_id，DONE 或 STOP。附报告提交、两条评论链接、环境、20 行统计、P0 / P1 / P2、未验证项和结论。随后停止。

## 6. 未释放

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。3A 通过不自动释放下一阶段。
