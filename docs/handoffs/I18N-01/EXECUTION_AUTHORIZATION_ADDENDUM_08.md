# I18N-01 执行授权附录 08 · 阶段 3A 第二轮返修

PM · 2027-01-01 · Task `I18N-01-3A-REWORK-02` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据：** `DEC-20=A`、`DEC-22=A`，用户 2027-01-01 17:34:20 CET 原话“批准 DEC20–22 全部按推荐”。技术依据为[返修方案 02](https://github.com/zyyu1/personal-workspace/blob/45774672e08a96608951cbf594c0038746c1bc19/docs/handoffs/I18N-01/I18N-01_STAGE3A_REMEDIATION_02_DESIGN.md) @45774672e08a96608951cbf594c0038746c1bc19（下称“方案”）。

## 1. 执行者与起点

- 一个全新的 Claude 云执行窗口（Opus 5.6 High），独立会话、全新克隆、独立工作区。不使用旧执行现场，不读取或改动 QA 会话。
- 起点为 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` @`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。开工和推送前各核对一次。

## 2. 授权范围

完整实施方案 §2 至 §5：P1-1、P2-1 至 P2-6，以及已清点的同类缺键（35 句文案、句式与内层原因、38 个枚举）。

**精确白名单为方案 §6.1 的 21 个已有文件，不新增文件。** 其中三个曾在附录 03 的禁改范围内，本授权仅按下列用途放行，均为 P2-3 所必需：

| 文件 | 仅允许 |
| --- | --- |
| `src/features/research/submissions/services/deadlineTime.ts` | 新增只用于显示的 `deadlineTitle`。原有两个函数和时区计算逐字不动 |
| `src/features/study/components/CourseWorkspace.tsx` | 第 47 行资料来源标签的显示 |
| `src/features/study/components/CourseResourceInspector.tsx` | 第 14 行资料来源标签的显示 |

此前各附录与本附录冲突时，仅就本轮以本附录为准；其余禁止项继续有效。

## 3. 不变项

- [冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值。
- 原 12 个测试文件及全部已有断言。原 317 项测试保留并通过，包括 `Something unexpected` 一条。
- 方案 §6.3 的全部禁止项：依赖、锁文件、workflow、smoke、构建配置、持久化、schema、迁移、种子和已存数据。

## 4. 已知但不在本次范围

方案 §7 的 O-1 至 O-4 **不做**，界面上仍会见到这些英文，按已知限制处理。它们单独出现不触发 STOP，也不得为此增加扫描豁免；若新增用例必须因它们失败才能运行，则停止并回报。O-1、O-2 是否追加见[待决文档](../../product/I18N-01_REWORK02_O1_O2_DECISION.md)，用户决定并由 PM 改派之前不得实施。

## 5. 执行要求

1. **先红后绿：** 先写回归测试，在起点源码上运行并保留首次失败，再写实现。R1 至 R15 每项给出旧代码失败、新代码通过的证据，R15 按方案用真实 Chromium 对新旧构建测量。
2. **环境：** 使用自带 Node 24（`/opt/node24`）和 Chromium（`/opt/pw-browsers/chromium`）。浏览器以普通用户运行，**不得关闭沙箱**，不得照抄 CI 的 `--no-sandbox`。`npm ci` 仅访问 `registry.npmjs.org`，不装其他软件。
3. **提交：** 按方案 §6.2 作三个普通提交，每个都能独立通过 typecheck，作者 `yu ziyi`。全部完成且本地检查通过后**只推送一次**。不 amend、不 rebase、不强推。
4. **本地全量检查：** typecheck、lint（0 错误）、build、全部测试、`git diff --check`、原样 browser smoke。如实报告首屏 JS 体积。
5. **CI：** 只用推送触发的自然首次运行，核对 exact head。失败则保留记录并停止，不重跑取绿。

## 6. STOP

出现方案 §6.4 任一条件即保留现场，写 `status=STOP` 回 PM。不自行扩大白名单、豁免清单或范围。推送前 STOP 的，不推送候选。

## 7. 交付

1. 在 `i18n-01-run-reports` 新增 `docs/handoffs/I18N-01/reports/I18N-01_3A_REWORK_02_DEVELOPER_EVIDENCE.tex`，不覆盖旧报告。内容含提交与文件清单、R1 至 R15 先红后绿、全量检查、体积、CI run / job / attempt、偏差和未验证项。
2. PR #22 一条开发证据评论，写明“开发自测，不代表 G2 或独立 QA 结论”。
3. 在 `main` 只写 `docs/bus/EXECUTION_TO_PM.md`：seq=14，re=PM_TO_EXECUTION.md@25，同一 task_id，DONE 或 STOP。随后停止。

## 8. 未释放

G2 裁决、QA 重锚、新 3A、3B、最终 G3 / G4 / G5、Ready、合并、关闭 Issue #21、B2B、Module 010、B3。Execution 不评 20 行，不启动 QA。
