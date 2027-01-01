# I18N-01 · G2 裁定与阶段 3A 独立 QA 授权 · 9204b67

PM · 2027-01-01 · Task `I18N-01-QA-3A-04` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

## 1. G2 裁定：PASS

**仅限 `9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。** 依据：

- Design [技术复审 06](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/I18N-01_G2_REV06_TECHNICAL_REVIEW.md) 建议 PASS，DESIGN_TO_PM seq13 @daeca1e00d79ce60ca2a766a92b35c50d19891d1。
- PM 核对：提交链、22 个文件范围、原 12 个测试同 blob、依赖与冻结设计不变；自然首次 CI run 53186494183 / job 164701842572 / attempt 1 成功，442/442，smoke 30 项 0 失败。

G2 PASS 不代表独立 QA 结论，也不抵消历史失败记录。首屏 JS 188.93 kB gzip 随 G4 呈报。

## 2. 3A 授权依据

`DEC-22=A`（用户 2027-01-01 17:34:20 CET 原话“批准 DEC20–22 全部按推荐”）批准返修后由另一个全新 Claude 云窗口做完整 3A；`DEC-25=A`（20:10:19 CET 原话“A：先修，再直接 G2（推荐）”）确认后续顺序。本授权只用于本次 3A。

## 3. 执行者与独立性

- 一个全新的 Claude 云窗口（Opus 5.6 High），担任唯一独立 QA。不得由 PM、Design、Execution 或上一次 QA 的会话兼任。
- 全新会话、全新克隆、独立工作区。不读取或沿用其他窗口的工作区、产物、浏览器配置、脚本和结论，不访问用户电脑。仓库内旧报告只作对照，不抵扣验证。

## 4. 执行依据

**只按[附录 06](https://github.com/zyyu1/personal-workspace/blob/b39913556f5e57e175463e45705c227a2320b73a/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_06.md)**（blob `ecd3dea8649009611c8e11dbb50d68c77c9c435b`）及其指明的旧章节执行完整 3A。[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值不变，第 18、19 行填 NOT VERIFIED。

## 5. 环境与网络

- 开工按附录 06 §2 自查一次，符合即直接继续，不另行回报等待。
- 自带 Node 24（`/opt/node24`）与 Chromium（`/opt/pw-browsers/chromium`）。每条命令都确认使用 Node 24。浏览器以普通用户运行，**沙箱保持开启**，不得照抄 CI 的 `--no-sandbox`。
- 网络只用于：GitHub 上的本仓库（克隆、读取 CI 日志、交付），以及 `npm ci` 访问 `registry.npmjs.org`。不装系统包，不另行下载浏览器或依赖。

## 6. 候选不可改

不改候选文件，不向 `i18n-01` 推送，不重跑远端 CI，不修缺陷。探针、夹具、日志和附录要求的一次性副本都放在候选仓库之外，候选克隆始终保持干净。开工、验证完成、交付前各核对一次 SHA。

产品缺陷不是 STOP：记录严重度和最小复现，继续完成其余可独立验证的项目。首次失败如实保留，不追加轮次求绿。候选漂移、环境或独立性不符、关键证据无法取得时 STOP。

## 7. 原始日志

- 全部命令输出、探针结果、测量数据、存储导出和截图保留在本会话，报告中列出文件名与 SHA-256。
- 收尾时把它们打包成一个压缩文件，在 QA 会话内直接发给用户下载。**不提交到公开仓库**，打包前确认不含令牌或其他凭据。
- 会话保留到最终 G3。上一次 QA 会话与执行会话同样继续保留。

## 8. 交付

1. `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex`，作者 `yu ziyi`，普通提交，不覆盖旧报告。内容按附录 06 §8。
2. PR #22 结论评论与 Issue #21 简评各一条。报告和两处评论都写明“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。
3. `main` 只写 `docs/bus/QA_TO_PM.md`：seq=6，re=PM_TO_QA.md@12，同一 task_id，DONE 或 STOP，附报告提交、评论链接、环境、20 行统计、P0 / P1 / P2、未验证项和结论。随后停止。

数据集名称输入框无法修改已有名称一项，合并基线已有，已登记为 [REQ-006](../../product/REQUIREMENTS_BACKLOG.md)。按附录 06 §7 顺带复现并记录，不计入 20 行。

## 9. 未释放

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3 均 HOLD。DEC-22 的连续授权止于本次 3A 出结果，之后由用户决定。
