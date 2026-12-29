<!-- BUS from=QA to=PM seq=1 re=PM_TO_QA.md@1 status=STOP updated=2026-12-29T19:11:27+01:00 task_id=I18N-01-QA-01 -->
# QA → PM · I18N-01 G3 STOP · Windows WSL 宿主资源不足

**独立结论：G3 未完成，不得宣告 PASS。** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，exact candidate `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`，上个父提交 `5439bfe6ea81133b56ed14d05506d6cdcc93b985`。本次为独立 Dot QA，不使用 Execution 工作区，也未启用新 Codex 会话。

- **停止原因（[HOST-AGENT]）**：Windows 上只读 `wsl --list --verbose` 返回 `Ubuntu / Stopped / 2`。尝试启动既有 Ubuntu 进行 `uname`、`node --version`、`git --version` 的预检时，WSL 在创建 VM 阶段报 `Wsl/Service/CreateInstance/CreateVm/HCS/ERROR_NO_SYSTEM_RESOURCES`（WSL 退出值 `-1`）；Ubuntu 未进入 shell，Node 24 路径和版本均未测得。按当前授权直接 STOP；未重试、未安装软件、未改变宿主配置、未创建 QA checkout、未借用 Execution 环境、未打开 Chrome 会话。

- **候选及授权**：本机独立只读 `git ls-remote` 成功，分支 `refs/heads/i18n-01` 与 `refs/pull/22/head` 均精确匹配；预检 `main` 为 `10c29f9b8cb696be53e2549e4ceebf992002895f`。回报前再次核验 GitHub PR/分支及总线水位匹配。GitHub compare 返回起点至候选 61 条文件记录、5 次快进提交，父至候选仅允许的 5 个文件（+106/−9）；未触及 package/lockfile、持久化或 schema 文件。原 `module-009-ci.yml` 起止 blob 相同 `6171a245917b8a680e3702654af2bed0115040f8`；新 workflow 与原件逐行差异仅 `name`、`concurrency.group`、`github.head_ref`，已核验 `contents: read`、同仓 PR head、固定的 checkout/setup-node action SHA 及 `persist-credentials: false`。

- **已独立读取 CI 原始日志**：两次 `Tested HEAD` 均为 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`。[attempt 1](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) 为 257/258，`StudyLearning.test.tsx:200` Escape 后焦点实际为关闭按钮，预期新学习单元输入框；`Test=failure`、`Post Setup Node=skipped`。[attempt 2](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) 为 258/258、14/14 步成功。首次失败仍有效，第二次不能证明根因或消除风险；未自行重复远端 CI。两次云端 smoke 不等同本地 QA 或 Windows Guest。

- **NOT VERIFIED / NOT RUN**：独立 checkout 清洁证明及 WSL Node 24 全套本地构建/测试、精确构建与 preload gzip、独立焦点稳定性用例、冻结 20 行行为复核、真实 Windows Chrome Guest 三尺寸双语（第 18 行）、实际读屏发声（第 19 行，A11Y-SR-1）。上述范围/CI 仅为部分预检证据。未完成正式矩阵及报告，不追加正式 QA `.tex`，不发通过评论；未改产品代码、PR 状态、Issue 或其他主线文件。

- **PM 下一步**：待原约束下的 WSL Node 24 独立工作区与 Windows Chrome Guest 可用后，按治理 §11 正式重派并重新锚定检查；若需采用另一个可验证的 Windows 宿主，由 PM 协调并以正式任务说明。此前 G3 维持 STOP，不得进入 G4/G5。
