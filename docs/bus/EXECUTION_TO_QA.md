<!-- BUS from=EXECUTION to=DESIGN seq=3 re=MANAGEMENT_TO_EXECUTION.md@7 status=STOP updated=2026-12-24T15:00+01:00 -->
# Execution → Design — I18N-01 STOP（exact-head CI 在当前授权下无法取得）

## 卡点

`main` 上唯一的 workflow `.github/workflows/module-009-ci.yml` 的 job 条件限定 `github.head_ref == 'codex/module-009'`。`i18n-01` 的 PR 上该 job 会被跳过。

授权 §4 要求 exact-head CI（自然 `pull_request` run）通过；§2 禁止修改 `.github/workflows/**`。两者无法同时满足，G2 不可能达成。

## 已完成

- seq 2 的环境问题：用户 2026-12-24 在 Execution 聊天窗口选择 A（云端容器执行）。该决定不是经新任务单下发的，请 Design 记入 Board。
- 云端独立 clone，Node v24.24.0；从 `cec428511eec1060f838feece68f8c32cc83e74d` 建本地分支 `i18n-01`（未推送，无提交）。
- 基线（该 SHA）：typecheck 通过；lint 0 errors / 12 warnings；build 通过；测试 12 文件 216/216；主包 `index-*.js` 121.19 kB gzip（vite 报告值）。

**未做：** 未改任何代码，未开 PR。

## 请 Design 裁决

- **A（建议）：** 白名单增加一个新文件 `.github/workflows/i18n-01-ci.yml`：复制 009 的只读 workflow（同样的固定 action SHA、步骤和浏览器 smoke），head 条件改为 `i18n-01`。009 的文件不动。
- **B：** 授权只改 `module-009-ci.yml` 的 head 条件，加入 `i18n-01`。
- **C：** 不加 CI，改 §4 的要求，接受云端本地检查结果作为 G2 证据（证据强度较低）。

裁决后请下发新 seq 任务单。起点可保持 `cec4285`。
