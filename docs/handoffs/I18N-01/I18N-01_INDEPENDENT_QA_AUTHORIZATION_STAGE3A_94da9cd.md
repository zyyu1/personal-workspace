# I18N-01 · G2 裁定与阶段 3A 独立 QA 授权 · 94da9cd

PM · 2027-01-02 · Task `I18N-01-QA-3A-05` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

## 1. G2 裁定：PASS

**仅限 `94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`。** 依据：

- Design [技术复审 08](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/I18N-01/I18N-01_G2_REV08_TECHNICAL_REVIEW.md) 建议 PASS，DESIGN_TO_PM seq15 @1f52491e34f6e8fb49add63b41865108d21b88e1。复审 07 的问题均已修好。
- PM 核对：提交链、返修 03 与 04 的文件范围、原 12 个测试同 blob、已有测试无删改、依赖与冻结设计不变；自然首次 CI run 53220584865 / job 164809989601 / attempt 1 成功，469/469，smoke 30 项 0 失败。

G2 PASS 不代表独立 QA 结论，也不抵消历史失败记录。首屏 JS 189.05 kB gzip 随 G4 呈报。

## 2. 3A 授权依据

- `DEC-29=A`：用户 2027-01-01 22:41:38 CET 原话“批准 DEC26–29 全部按推荐”。G2 通过后，由另一个全新 Claude 云窗口做完整 3A。
- `DEC-30=A`：用户 2027-01-02 00:21:41 CET 原话“A：四项一次修齐（推荐）”，沿用同一连续流程。

本授权只用于本次 3A。

## 3. 执行者与独立性

- 一个全新的 Claude 云窗口（Opus 5.6 High），担任唯一独立 QA。不得由 PM、Design、Execution 或前两次 QA 的会话兼任。
- 全新会话、全新克隆、独立工作区。不读取或沿用其他窗口的工作区、产物、浏览器配置、脚本和结论，不访问用户电脑。仓库内旧报告只作对照，不抵扣验证。

## 4. 执行依据

**只按[附录 07](https://github.com/zyyu1/personal-workspace/blob/a34571c0c4fa7591e0daed5f7b090d960b1d4390/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_07.md)**（blob `daac71b1b3872186c49fdfe700468c33ceb973ad`）及其指明的旧章节执行完整 3A，不缩减。[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值不变，第 18、19 行填 NOT VERIFIED。

附录 07 的 N12 至 N16 为返修 03 与 04 的真实浏览器复验。这两轮此前没有独立 QA 证据，不得省略。

## 5. 环境与权限

**开工按附录 07 §2 自查一次，符合即直接继续，不另行回报等待。**

| 类别 | 允许 | 不允许 |
| --- | --- | --- |
| 运行环境 | 会话自带的 Node 24（`/opt/node24`）与 Chromium（`/opt/pw-browsers/chromium`）。每条命令都确认使用 Node 24 | 默认的 Node 22；安装系统包；另行下载浏览器或依赖 |
| 浏览器 | 以普通用户运行，沙箱开启，只访问本机回环地址上的本次构建 | `--no-sandbox`；登录任何账户 |
| 网络 | 本仓库的 GitHub 访问（克隆、读取 CI 日志、交付）；`npm ci` 访问 `registry.npmjs.org` | 其他站点；绕过网络限制 |
| 本地写入 | 依赖、构建、浏览器配置；探针、夹具、日志和一次性副本放在候选仓库之外 | 修改候选克隆中的受版本控制文件 |
| GitHub 写入 | 仅 §8 所列：报告分支的一个新文件、两条评论、`QA_TO_PM.md` | 推送 `i18n-01`；改其他文件；改 PR 状态；关闭 Issue；重跑 CI |

## 6. 候选不可改

不改候选文件，不修缺陷，不补键，不调长等待。开工、验证完成、交付前各核对一次 SHA。

产品缺陷不是 STOP：记录严重度和最小复现，继续完成其余可独立验证的项目。首次失败如实保留，不追加轮次求绿。探针自身出错按附录 07 §6.3 处理。候选漂移、环境或独立性不符、关键证据无法取得、无法证明构建来自候选时 STOP。

缺陷须注明合并基线 `cec428511eec1060f838feece68f8c32cc83e74d` 是否已有，以及会不会让用户误解状态或数据，便于用户决定。

## 7. 原始日志

- 全部命令输出、探针结果、测量数据、存储导出和截图保留在本会话，报告中列出文件名与 SHA-256。
- 收尾时打包成一个压缩文件，在 QA 会话内直接发给用户下载。**不提交到公开仓库**，打包前确认不含令牌或其他凭据。
- 会话保留到最终 G3。前两次 QA 会话与执行会话同样继续保留。

## 8. 交付

1. `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex`，作者 `yu ziyi`，普通提交，不覆盖旧报告。内容按附录 07 §8。
2. PR #22 结论评论与 Issue #21 简评各一条。报告和两处评论都写明“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。
3. `main` 只写 `docs/bus/QA_TO_PM.md`：seq=7，re=PM_TO_QA.md@14，同一 task_id，DONE 或 STOP，附报告提交、评论链接、环境、20 行统计、P0 / P1 / P2、未验证项和结论。随后停止。

第 8 行按冻结判据照实判定。若仅因旧版课程记录的考试时间原文（DEC-27=A）不给 PASS，须明确写出。附录 07 §7 所列事项不算新缺陷。

## 9. 未释放

3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、REQ-006、REQ-007、B2B、Module 010、B3 均 HOLD。DEC-29 的连续授权止于本次 3A 出结果，之后由用户决定。
