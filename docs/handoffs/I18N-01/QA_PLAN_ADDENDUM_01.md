# I18N-01 独立 QA 计划附录 01

Design · 2026-12-29 · `I18N-01-G2-REV-01` · DEC-9=A / DEC-12=A

本附录补充 [QA_PLAN.md](QA_PLAN.md) 的预检及回报路径。与[原授权](EXECUTION_AUTHORIZATION.md)、[PM 追认附录](EXECUTION_AUTHORIZATION_ADDENDUM_01.md)、[冻结矩阵第 1–20 行](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3)合读。**20 行逐行保留，全部禁止项仅限下述两项具名例外。本文不释放 QA。**

## 1. 生效条件与锚点

按 [PWS-GOV-02 §§4、13](../../governance/PWS_FILE_BUS_WORKFLOW.md) 保留 Design 技术意见，由 PM 记录 G2 PASS 并通过 `PM_TO_QA.md` 正式派发后方可执行。独立会话、独立只读候选 clone，探针及夹具置于仓库外。

仅适用 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) `i18n-01` → `main`，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)。首次只读核对远端 PR head、分支、任务单及实际 checkout 均为 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`。起点 `cec428511eec1060f838feece68f8c32cc83e74d`，父提交 `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`。核验后及交付前复查 HEAD。漂移、权限冲突、关键证据缺失立即 STOP 回 PM，新 SHA 须重新确认授权与附录适用性。

## 2. 两项例外的独立核验

### 2.1 云端实现环境

对照 DEC-9、PM 附录 §1、[开发报告](https://github.com/zyyu1/personal-workspace/blob/2899c804fde398353f99fd2ee926a718914c553b/docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md)、PR 评论和起点至候选提交历史。逐项记录实现阶段云端独立 clone、Node v24.24.0 和作者 `yu ziyi` 的证据来源，区分授权陈述、可直接核验的作者及运行日志。不能由 Actions runner 的 Node 版本推断开发容器。无法观察的细节标 NOT VERIFIED，矛盾或关键证据缺失回 PM。

仅追认本次实现环境。独立 QA 保留 WSL Node 24 本地验证和 Windows 真机要求。云端 smoke 不能替代第 18、19 行。

### 2.2 单一只读 workflow

1. 枚举完整 start..head 的 name-status、文件模式及实际 diff，对照授权 §2。`.github/workflows/**` 仅允许新增 `.github/workflows/i18n-01-ci.yml`。确认 `module-009-ci.yml` 起止 blob 相同，其他 workflow 零变化。
2. 逐行比较原件和副本，列明 name、concurrency.group、github.head_ref 三处实际差异及作用。前两项为工作流命名和并发隔离，须对照 PM 的例外核验记录。不得将“仅分支变化”当作逐字节相同的证明。出现未解释差异或授权冲突即 STOP。
3. 验证仅 pull_request 目标 main，verify 限 `zyyu1/personal-workspace` 同仓 head `i18n-01`，仅 contents: read。checkout 固定 `3d3c42e5aac5ba805825da76410c181273ba90b1`，setup-node 固定 `949feb2413d6458794dcd2491c4babbbce0c15c1`。确认 ref 为 PR head SHA、persist-credentials 为 false，无额外 secrets、权限扩大、写入、部署、仓库设置或自动合并。检查实际命令，不依赖旧注释。
4. 独立读取 [run 51604926292](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292) attempt 1、job 159502590909 的元数据和原始日志，核对 event、head_sha、checkout、Tested HEAD、npm ci、typecheck、lint、build、test、diff check、三尺寸 smoke。记录实际错误、警告、测试数及失败项，不能以绿色摘要替代。偏离候选 SHA 即 STOP。

## 3. 原计划其余内容全部继续有效

- 逐项核查无新增依赖、package.json / lockfile、持久化、schema/types 版本、迁移、种子或 007–009 冻结文档改动。既有断言不得放宽或删除。检查 setupTests 和 smoke 仅作英文偏好设置，时区计算与服务错误码保持稳定。
- 原计划 §2–6 全部执行。在独立环境运行 `npm ci`、`npm run typecheck`、`npm run lint`、`npm run build`、`npm test -- --run` 和 diff check。逐行给出 PASS / PARTIAL / FAIL / NOT VERIFIED、证据及 P0/P1/P2。保留至少 40 条中文抽样、双语日期精度和 DST、IndexedDB 版本与备份、007–009 回归。
- 按原矩阵补充观察点，不新增或合并评分行。第 2–7、15 行查空项目四个资源按钮、打开详情后切换语言及焦点。第 5–7、10、12 行对照实际路由，包括两类深链、错误态、弹窗及同名数据，单列扫描掩码漏检。第 14、16、18 行记录时间线与窄栏溢出、主包及预加载 JS 合计，区分数据文案和控件。
- 第 18 行真实 Windows Chrome Guest 全路由 zh-CN / en，1440、1024、390，遵守治理 §9 的 localhost 和清理限制，准确标注 `[HOST-AGENT]` / `[HOST-OPERATOR]`。第 19 行核对语言播报及关键标签，听不到实际语音标 NOT VERIFIED，保留 A11Y-SR-1。
- 按原计划发布新 LaTeX 报告 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_5439bfe.tex` 至 `i18n-01-run-reports`，不得覆盖历史文件，附 PR 评论和 Issue #21 短评。结束确认工作区干净。唯一回报通道为 `docs/bus/QA_TO_PM.md`，按新派单填写 seq、re、task_id。交付完成写 DONE 后停止，阻塞写 STOP 回 PM。禁止改候选、旧总线或代行 G4。
