<!-- BOARD from=PM to=ALL seq=7 re=DECISION_BOARD.md@6 status=WAITING updated=2026-12-29T17:32:00+01:00 task_id=GOV-02 -->
# Decision Board — R7（PM 治理切流与状态登记）

> **治理版本：** `PWS-GOV-02`（取代 `PWS-GOV-01` 及其 §9）
> **切流基准：** `main@00f6a4904a34f8b4ceb664b33d82d1ed71012ef2`
> **说明：** 本文件由 PM 唯一维护，仅作项目决策、门禁与状态登记；Design、Execution、QA 不得仅依据 Board 启动任务。

## 1. 本轮用户决定（2026-12-29，PM 窗口）

| DEC | 决定 | 范围与约束 |
| --- | --- | --- |
| **组织架构调整** | 启用四窗口星型架构（PM / Design / Execution / QA），PM 兼任产品经理与项目经理，接管原 Management 及 §9 临时并入 Design 的项目管理与派单职责；Design 专注架构与技术设计 | 用户日常需求与决策唯一入口移至 PM |
| **DEC-8=A** | 先完成 `PWS-GOV-02` 治理升级与文件总线切流，再在新四窗口架构下推进 I18N-01 的 G2 审查与独立 QA | 切流期间冻结 I18N-01 候选分支 `i18n-01` |
| **DEC-9=A** | 正式追认 I18N-01 Execution 期间的“云端容器执行”与“新增只读 `.github/workflows/i18n-01-ci.yml`”；`+49.7 kB` 首屏包体积留待 G2 由 Design 评估 | 仅限 I18N-01 指定例外，不构成通用授权；切流后通过版本化附录正式落盘 |
| **DEC-10=A** | 由 Design 先交付 `GOV-02-DESIGN-01` 规范草案与迁移评审意见，经 PM 审校后呈报用户最终确认 | 已完成（2026-12-29 Design 交付，PM 审校通过） |
| **DEC-11=A** | 正式批准 `PWS-GOV-02` 全文；确认旧窗口停止轮询/写入；授权 PM 执行一次性 21 文件引导切流提交（含本次单次跨文件初始化例外） | 本次提交即执行；推送后跨文件例外立即失效，单写者矩阵生效 |
| **DEC-12=A** | 切流验证通过后，PM 随即建立 `docs/product/` 四份初始产品文档、发布 `I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`，并通过 `PM_TO_DESIGN.md (seq=1)` 派发 I18N-01 G2 技术符合性评审 | 不提前释放 G3 QA，不修改候选代码 |

## 2. 当前项目与门禁状态

- **GOV-02：** `CUTOVER COMPLETE`（21 文件一次性引导提交）
- **I18N-01（中文默认界面与语言切换）：** `G1 FROZEN / IMPLEMENTATION RETURNED / G2 PENDING`
  - PR：[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)（OPEN / DRAFT，分支 `i18n-01`）
  - Issue：[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21)（OPEN）
  - Exact start：`cec428511eec1060f838feece68f8c32cc83e74d`
  - Exact head：`5439bfe6ea81133b56ed14d05506d6cdcc93b985`（parent `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77`）
  - Developer Evidence：`i18n-01-run-reports@2899c804fde398353f99fd2ee926a718914c553b`（`docs/handoffs/I18N-01/reports/I18N-01_DEVELOPER_EVIDENCE.md`）
  - 旧回传 CI 记录：`I18N-01 CI` run `51604926292`（success，待 G2 正式核验）
  - 冻结权威文件：`docs/handoffs/I18N-01/DESIGN_APPROVED.md`、`docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION.md`、`docs/handoffs/I18N-01/QA_PLAN.md`、`docs/handoffs/I18N-01/OSS_REUSE_REVIEW.md`
- **I18N-01 独立 QA：** `NOT RELEASED`
- **Module 007 / 008 / 009：** 均已 `MERGED / FINAL ACCEPTED`（009 带已登记已知限制 `A11Y-SR-1`、`F-12` 残余及延期 P2 `F-03/F-06/F-07`）
- **B2B V1.1（一键按需接收）：** `PAUSED BY USER`（PR #13 OPEN 非 DRAFT `650ef85dce0549602ba20bd2d8f10835ee219e70`，Issue #12 OPEN，原 QA REJECTED High `B2B-QA-001`，Rev01 修复未实施；用户未恢复前严禁重启）
- **Module 010 / B3 / Real Codex Queue：** `NOT AUTHORIZED`
- **Active heavy task：** `NONE`

## 3. 六条活动总线状态与 PM 独立消费水位

| 方向 | 文件 | 当前 seq | 配对 re | status | task_id |
| --- | --- | --- | --- | --- | --- |
| PM → Design | `docs/bus/PM_TO_DESIGN.md` | 0 | `DESIGN_TO_PM.md@0` | `WAITING` | `NONE` |
| Design → PM | `docs/bus/DESIGN_TO_PM.md` | 0 | `PM_TO_DESIGN.md@0` | `WAITING` | `NONE` |
| PM → Execution | `docs/bus/PM_TO_EXECUTION.md` | 0 | `EXECUTION_TO_PM.md@0` | `WAITING` | `NONE` |
| Execution → PM | `docs/bus/EXECUTION_TO_PM.md` | 0 | `PM_TO_EXECUTION.md@0` | `WAITING` | `NONE` |
| PM → QA | `docs/bus/PM_TO_QA.md` | 0 | `QA_TO_PM.md@0` | `WAITING` | `NONE` |
| QA → PM | `docs/bus/QA_TO_PM.md` | 0 | `PM_TO_QA.md@0` | `WAITING` | `NONE` |

**已封存旧总线水位（审计基线，不写入新通道 `re`）：**
- `docs/DECISION_BOARD.md@6`（原 Design 写）
- `docs/bus/MANAGEMENT_TO_EXECUTION.md@7`（归档 `STOP`，原为 I18N-01 派单）
- `docs/bus/EXECUTION_TO_QA.md@4`（归档 `STOP`，原为 `from=EXECUTION to=DESIGN status=DONE`，I18N-01 实现回传）
- `docs/bus/QA_TO_DESIGN.md@2`（归档 `STOP`，原为 Module 009 Rev02 历史 QA）

## 4. 待解风险与边界

- I18N-01 首屏预加载 JS 增加约 `+49.7 kB gzip`（词典打入预加载 `persistence` 分包），待 G2 技术评审。
- I18N-01 `DEC-9=A` 例外须在释放 G3 QA 前落盘 `EXECUTION_AUTHORIZATION_ADDENDUM_01.md`（PM）与 `QA_PLAN_ADDENDUM_01.md`（Design）。
- **本 Board 禁止事项：** 不授权合并、关闭 Issue、PR 转 Ready、跳过 G2/G3、启动 B2B/B3/Module 010/Codex Queue 或同时派发多个重负载任务。

## 5. 下一步允许动作（依据 DEC-12=A）

1. 验证本次 21 文件引导提交已进入 `origin/main` 并撤销 PM 一次性跨文件初始化例外。
2. PM 以正式单写者权限创建 `docs/product/` 四份初始产品文档与 `docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_01.md`。
3. PM 通过 `docs/bus/PM_TO_DESIGN.md`（`seq=1`）向 Design 派发 I18N-01 G2 技术符合性评审任务。
