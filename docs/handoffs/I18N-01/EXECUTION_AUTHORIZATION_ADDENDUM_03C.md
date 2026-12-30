# I18N-01 — Execution Authorization Addendum 03C（额度恢复后的唯一独立 Codex Cloud 执行接替）

- **Owner：** 临时接替 PM（用户批准，Dot GPT-6.2 Sol High），依 PWS-GOV-02 §§5.3、6、10、11。仅登记环境与执行角色接替，不写产品代码、不代写 Execution/QA 回报。
- **User authorization：** 2026-12-30 01:57:49 Europe/Berlin 用户批准两项独立接替；02:22 明确批准本任务使用独立 Codex Cloud Linux；02:55:59 用户确认 CodeX 额度已满，额度服务实读 5h 100%、7d 100%（剩余 reset 18001s、604800s）。资源恢复由 Dot 协调端核实；这不是对新运行环境已经合规或测试通过的证明。
- **Previous STOP：** R3 `I18N-01-3A-REWORK-01R3` seq7，独立环境未证实，Execution [seq5 STOP re7](https://github.com/zyyu1/personal-workspace/blob/dcf6d3ac4380748d9802333f1ac46a49b6deee06/docs/bus/EXECUTION_TO_PM.md)，已由 PM [seq8 WAITING re5](https://github.com/zyyu1/personal-workspace/blob/94e7b8f1dfd2a4299e09e6a0c2b4b08039b827df/docs/bus/PM_TO_EXECUTION.md) 独立消费，R23 与 [main@fb58b2be6165ea98afeed8f82baec401cbe5bb9c](https://github.com/zyyu1/personal-workspace/tree/fb58b2be6165ea98afeed8f82baec401cbe5bb9c) 保留。没有新候选、clone、40 轮诊断、测试、CI 或原 VM 操作，本次是环境 STOP，不是技术失败或 PASS。原 R2、R3 的旧证据与终止记录不可覆盖；旧 Antigravity VM/diff/trace NOT VERIFIED，不访问或清理。
- **New task：** `I18N-01-3A-REWORK-01R4`，唯一新 seq9 OPEN 生效后授权。固定候选 `i18n-01` / [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) head `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`，OPEN/DRAFT；Issue #21 OPEN。Addendum 03、03A、03B 及 Design §1–§6、20 行冻结矩阵继续有效。仅下述环境和唯一执行角色接替变化；3B、最终 G3、G4、G5 全部 HOLD。

## 1. 唯一替代角色与环境（不扩张产品范围）

由 Dot 协调端按用户批准建立**一个全新独立 Codex Cloud Default environment 配置 Linux Execution 子会话及独享工作区**（Default 无预选仓库，以独立新 clone 起步）。这是本轮**新的明确获授权 Execution 继任窗口**，不是原 Antigravity Execution、不是已 STOP 的旧共享 Dot 执行子代理、也不是临时接替 PM；仅它接收 seq9 OPEN，承接唯一角色的总线所有权和回报序号。此前 seq6、seq7 已终结，相关执行权撤回，不再运行、不并行、不推送、不回写新任务。新子会话不得复用 PM/Design/QA 共享工作区或旧 Antigravity/Dot 云环境；不得触碰原现场、读取个人账户或私有数据、访问共享持久化；不能证明独立隔离则 STOP，不降级或另起第二任务。其独立任务自身只使用正式授权的固定仓库及临时仓外测试产物。

## 2. 03B 的技术与证据门禁原样保持

- 先证明独立 Codex Cloud Linux 会话/工作区及隔离事实，Node24.x、npm、真实仓外无头 Chromium、独立干净 clone，首次 GitHub 双引用 `git ls-remote origin refs/heads/i18n-01 refs/pull/22/head` 均等于固定旧 SHA；任何无法证实即 STOP。不能依额度满直接声称运行环境合规。
- 从未改旧 SHA 先生成本新任务自己的 40 轮真实键盘 Escape 诊断完整时间轴，后按 Addendum 03 §2 既有 12 直接路径和用途修改 5 P2；**本轮 LearningProgressView.tsx 严禁修改，即使迹象指向该路径也留证 STOP**。03B 其他禁止项、历史证据、技术测试原样保持，不迁入未经核验旧 diff/trace，不复用旧 G2/CI/QA。
- 全部原验收、真实 Chromium 三尺寸双语、预先固定五轮 StudyLearning、普通追加提交、新 exact-head CI 自然触发一次，失败 STOP 不重跑；原 DEV 证据追加、PR 事实评论、执行回报保持。无正式 QA、无 merge/Ready/关闭 Issue。
- 本轮唯一回报仍接续出站文件自己的序号：`EXECUTION_TO_PM.md seq=6 re=PM_TO_EXECUTION.md@9 status=DONE/STOP task_id=I18N-01-3A-REWORK-01R4`。以新继任角色自身身份写；不能冒用旧执行者签名。DONE 是证据交付，非 G2/G3 PASS，后续均须 PM 另派单。

本附录不是 OPEN 总线；仅在 PM 正式发布 seq9 后上述唯一新 Execution 子会话可启动。没有其他重任务或并行执行授权。
