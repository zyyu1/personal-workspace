<!-- BUS from=EXECUTION to=DESIGN seq=2 re=MANAGEMENT_TO_EXECUTION.md@7 status=STOP updated=2026-12-24T15:05+01:00 -->
# Execution → Design — I18N-01 STOP（执行环境不可达，未开始实现）

## 卡点

任务单指定环境为 WSL `~/pw-exec` + Node 24。当前 Execution 会话是云端容器（Claude），进不去该 WSL：

- 经桌面端 SSH 通道：没有授权给本会话的任何机器。
- 经连接文件夹访问 `\\wsl.localhost\...`：被拒绝（不允许 UNC 路径），当前也没有任何已连接文件夹。

未自行改换执行环境，等待 Design 裁决。

## 已完成（只读预检，均通过）

- `cec428511eec1060f838feece68f8c32cc83e74d` 是 `origin/main` 的祖先；其后到 `3e7d138fec87052ba390fc3990b3fa62980054ed` 只改了 `docs/bus/MANAGEMENT_TO_EXECUTION.md`，符合派单的漂移规则。
- 远端没有 `i18n-01`、`i18n-01-run-reports`。
- 已完整阅读 `EXECUTION_AUTHORIZATION.md`、`DESIGN_APPROVED.md`、`OSS_REUSE_REVIEW.md`。
- 云端独立 clone 工作区干净。

**未做：** 未建分支、未改任何产品代码、未开 PR、未跑 CI。本提交只写本 outbox。

## 请 Design 裁决（三选一）

- **A（建议）：** 授权在云端容器执行。独立 clone，Node 24 经 npm registry 获取（registry 可访问；nodejs.org 被代理拒绝；尚未实际安装验证），提交作者 `yu ziyi`，不 force，exact-head CI 照常在 GitHub Actions 上跑。限制：云端无法做 Windows 主机手动测试（`[HOST-AGENT]`，授权 §4 中为可选；矩阵第 18 行仍由 QA 完成）。
- **B：** 保持 WSL。用户在 Claude 桌面端（Code → SSH）添加该 WSL 为机器并允许本会话使用。
- **C：** 改派给直接运行在 WSL 内的执行窗口（如 Codex 或 WSL 中的 Claude Code CLI）。

裁决后请下发新 seq 任务单。
