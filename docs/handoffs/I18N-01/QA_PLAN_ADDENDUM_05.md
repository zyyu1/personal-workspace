# I18N-01 · 独立 QA 计划附录 05 · 重锚至 db24d17

Design · 2027-01-01 · `I18N-01-QA-ADDENDUM-05` · 依据 [DEC-17=A](../../product/PRODUCT_DECISIONS.md) 与 [PM→Design seq21](https://github.com/zyyu1/personal-workspace/blob/7bc50f247496633eda3b56a8609a0254b1b93047/docs/bus/PM_TO_DESIGN.md)

**仅供 PM 审校，不派单。** 3A 须等用户批准并由 PM 以新的 `PM_TO_QA.md` 派发。3B 另派。最终 G3、G4、G5、Ready、合并和关闭 Issue #21 均 HOLD。

**与旧附录的关系。** 本文只替换[附录 04](QA_PLAN_ADDENDUM_04.md) 的候选、证据引用和报告名，并补入旧锚之后的复验。未写明替换的内容逐字沿用附录 04 §§1–6 及其引用的文件。[冻结设计 §5](DESIGN_APPROVED.md#5-acceptance-matrix-frozen-rows-for-g3) 的 20 行、判据和阈值没有改变。两文不一致时，候选锚点以本文为准，判据以冻结设计为准。

## 1. 固定候选

| 项目 | 值 |
| --- | --- |
| PR / Issue | [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN / DRAFT，`i18n-01` → `main`。[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21) |
| 唯一候选 | `db24d17f510339c566b225f6e2b42a3c00204261` |
| tree | `e9cbbf292f9496126cf3477781f57c3849f640a4` |
| 直接父 | `c768c927e55f297127a693133c137a417d110b97` |
| 起点 | `cec428511eec1060f838feece68f8c32cc83e74d` |
| 旧锚（作废） | `cd289790643fd037614f04059839dc2657e37ea4` |
| G2 | PASS，仅限本候选，见 [PM 裁决](I18N-01_INDEPENDENT_QA_AUTHORIZATION_S3_EXACT_REVIEW_01.md) |

提交链共 9 个，均为单父、作者 `yu ziyi`。自起点累计净差 62 个文件。

| 阶段 | 提交 | 改动文件数 |
| --- | --- | --- |
| 初版四个提交，累计 61 个文件 | `93f9e8958c5591c8cd8d96c744f299fb0db200dd` | 19 |
| | `8f7fddc4a645503c6887a73e820d41256ce3d7aa` | 12 |
| | `45af60d19cbe02ef3c61064f4dcbcda2cdb54f77` | 37 |
| | `5439bfe6ea81133b56ed14d05506d6cdcc93b985` | 1 |
| 首轮返工 | `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8` | 5 |
| 3A 五项 P2 返修（旧锚） | `cd289790643fd037614f04059839dc2657e37ea4` | 12 |
| S1–S3 返修 | `48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24` | 5 |
| S3 补修 | `c768c927e55f297127a693133c137a417d110b97` | 1 |
| S3 精确资源字段（候选） | `db24d17f510339c566b225f6e2b42a3c00204261` | 1 |

旧锚之后的净差只有 5 个文件（+770 / −36）：

- `src/components/GlobalCalendarPage.tsx`
- `src/features/research/submissions/components/VenueExplorer.tsx`
- `src/features/research/resources/components/ResourceInspector.tsx`
- `src/i18n/i18n.test.tsx`
- `src/i18n/stage3a-remediation.test.tsx`

授权核对在附录 04 §2 所列文件之外，加读执行附录 [04](EXECUTION_AUTHORIZATION_ADDENDUM_04.md)、[05](EXECUTION_AUTHORIZATION_ADDENDUM_05.md)、[06](EXECUTION_AUTHORIZATION_ADDENDUM_06.md)、[07](EXECUTION_AUTHORIZATION_ADDENDUM_07.md)。技术依据加读 [S1–S3 方案](I18N-01_S1S2S3_TECHNICAL_DESIGN.md)、[S3 精确字段契约](I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md)、[复审 04](I18N-01_G2_REV04_TECHNICAL_REVIEW.md) 和[复审 05](I18N-01_G2_REV05_TECHNICAL_REVIEW.md)。

## 2. CI、测试数与体积

QA 须独立读取原始日志，不得重跑远端 CI。历史失败全部保留，后来的成功不能抵消。

| 候选 | CI run / job | 结果 |
| --- | --- | --- |
| `5439bfe` | [51604926292 / 159502590909](https://github.com/zyyu1/personal-workspace/actions/runs/51604926292/job/159502590909) | 252/252 |
| `cd95f29` 第 1 次 | [52572429917 / 162667741261](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) | **失败 257/258**，`StudyLearning.test.tsx:200` 归焦 |
| `cd95f29` 第 2 次 | [52572429917 / 162678532026](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162678532026) | 258/258 |
| `cd28979` | [52663157818 / 162976258972](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972) | 284/284 |
| `48d20ba` | [52748905399 / 163260584839](https://github.com/zyyu1/personal-workspace/actions/runs/52748905399/job/163260584839) | 305/305 |
| `c768c92` | [52801456906 / 163439717048](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048) | **失败 311/312**，概览页两条资源标题命中 |
| **`db24d17`** | [**52884982381 / 163722735609**](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381/job/163722735609) | **317/317** |

当前候选的 CI 为自然 `pull_request` 触发、attempt 1。预期核对值：

- run、job、checkout 与 Tested HEAD 均为固定候选，14/14 步成功。另一个 `Module 009 CI` run 52884982366 为 skipped，不计为成功。
- Node 24.24.0，npm 11.21.3。lint 0 错误、12 警告。smoke 30 项、0 失败。
- 14 个测试文件共 317 项，其中 `i18n.test.tsx` 69 项、`stage3a-remediation.test.tsx` 32 项、`StudyLearning.test.tsx` 24 项。
- 两份词典各 1613 键，与旧锚同 blob。

| 候选 | 入口及预加载 JS，gzip |
| --- | --- |
| 基线 / 初版 / 首轮返工 | 133.66 / 183.34 / 183.43 kB |
| 旧锚 `cd28979` | 184.58 kB |
| **`db24d17`** | **184.59 kB**（122.89 + 55.82 + 3.96 + 1.32 + 0.60） |

184.59 kB 比 DEC-14 登记的 183.43 kB 多 1.16 kB，由 Vite 显示值相加，含舍入差。QA 按附录 04 第 16 行的方法实测字节，差异如实报告，不自行判定是否可接受。

开发证据为[精确字段报告](https://github.com/zyyu1/personal-workspace/blob/97dc34bfea3e66130a6296ecf6c6f189cf358482/docs/handoffs/I18N-01/reports/I18N-01_S3_EXACT_RESOURCE_FIELD_SEQ23_DEVELOPER_EVIDENCE.md)，仅供对照。[限定 QA 报告](https://github.com/zyyu1/personal-workspace/blob/163d010317019528d16e34246554b34f59015911/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_S3_EXACT_db24d17.md) 为静态 PASS、实际运行 NOT RUN。两者都不能抵扣 3A。

## 3. 3A 命令

三条差分检查替换为：

```sh
git diff --check cec428511eec1060f838feece68f8c32cc83e74d..db24d17f510339c566b225f6e2b42a3c00204261
git diff --check cd289790643fd037614f04059839dc2657e37ea4..db24d17f510339c566b225f6e2b42a3c00204261
git diff --check
```

`npm ci`、typecheck、lint、build、`npm test -- --run` 以及预定五轮 `StudyLearning.test.tsx` 照旧。另预定一次下列独跑，用来单独观察扫描时序和 S1/S2 回归。它不替代全套结果，也不得追加轮次：

```sh
npx vitest run src/i18n/i18n.test.tsx src/i18n/stage3a-remediation.test.tsx
```

## 4. 矩阵更新

20 行全部计入分母。下表只列引用值或取证内容有变化的行，其余行逐字沿用附录 04 §3。

| 行 | 更新 |
| --- | --- |
| 2、8、15 | 加入 §5 的 S1 |
| 3、6、10 | 加入 §5 的 S2 |
| 5、7、10、12 | 加入 §5 的 S3 与 P2 补验。第 12 行仍为各 1613 键 |
| 13 | 原 12 个测试文件的 blob 须与起点一致。i18n 套件由 52 项改为 69 项，返修套件由 16 项改为 32 项 |
| 16 | 对照值加入 184.59 kB |
| 17 | exact HEAD 改为固定候选 |
| 18 | **3A 必填 NOT VERIFIED** |
| 19 | **3A 必填 NOT VERIFIED**，保留 A11Y-SR-1 |

附录 04 §4 的 28 个路由、五项旧 P2、375 px 补测、120 轮 Progress 和 60 轮 Exams 均须在新候选上重做，旧结果不能沿用。

## 5. 旧锚之后的补充复验

以下均在真实 Chromium 中操作本次生产构建，标明合成夹具的除外。用真实键盘操作，中英文都要做。首次异常保留时序、DOM、活动元素和截图。

### S1 · 从日历打开投稿机会后返回

契约见 [S1–S3 方案 §3](I18N-01_S1S2S3_TECHNICAL_DESIGN.md)。

1. 在 `/calendar` 选 Adaptive Research Agents，切到一个**非当前月**，记录网址、月份、项目、来源和焦点。默认用 2027-02 的两个 Atlas 条目：`deadline-atlas-abstract` 与 `deadline-atlas-paper`。两者指向同一机会，用来检查返回时不会认错条目。若执行当天已是 2027 年 2 月，默认月份就是 2 月，无法证明月份被恢复。此时先记录 2 月结果，再用 2027-03 的 `deadline-atlas-supplementary` 补证。
2. 两个条目分别在“投稿截止日期”和“全部来源”两种筛选下打开，在详情内切换语言，再分别用单次 Escape 和关闭按钮退出。
3. 预期：网址、月份、项目和来源恢复，详情消失，焦点落在**同一条目**新挂载的“打开来源”按钮上，只归焦一次。
4. 返回后立即移动焦点、改月份或改筛选，页面不得再抢焦点。浏览器前进、后退和刷新不得重放旧的归焦。
5. 直接打开机会链接时，退出到 `/research/venues` 并聚焦标题。带 `?opportunity=` 的普通查询只删除该参数。
6. 条目缺失、查询失败和伪造来源用仓外合成夹具验证，预期聚焦日历标题或回到会议列表。结果与真实操作分开记录。

快速离页、已知日历来源的投稿返回当前均为 **NOT VERIFIED**。当前日历的投稿截止条目都指向机会页，S1 没有为投稿页增加返回逻辑。两项按实际观察记录，取不到证据就保持 NOT VERIFIED，不得由 S1 结果推定通过。

### S2 · 复制提示归属

契约见 [S1–S3 方案 §4](I18N-01_S1S2S3_TECHNICAL_DESIGN.md)。

1. 在资源列表打开 A（`resource-eval-config`），复制安全链接，保持面板打开并换选 B（`resource-run-log`）。B 中不得出现 A 的提示。
2. 用隔离的延迟夹具验证：A 未完成就换到 B 后成功或失败，B 先完成后 A 才返回，A→B→A，关闭面板后才完成，以及同一资源连续复制两次。只允许显示当前资源最近一次请求的结果。
3. 处理中和完成后都切换语言。提示译文更新，链接保持 `workspace://resource/` 加编码后的原 ID，语言按钮保持焦点。
4. 记录每次操作的 `writeText` 调用数，最多一次。剪贴板接口缺失时为零次，且只显示失败提示。

真实剪贴板写入与延迟夹具分别报告。本项只判定提示归属，不证明系统剪贴板的最终写入顺序。

### S3 · 中文扫描器

契约见 [S3 精确字段契约 §§2–5](I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md)。

1. 从全套和独跑日志中分别提取概览页记录。扫描前必须已有四条链接，顺序、ID、标题和原始 href 与契约 §2 一致，漏译与回退均为零。
2. 在真实页面独立核对这四条链接，并确认空项目概览没有资源链接且能正常完成。
3. 核对负例仍会报告：错 ID、错项目、标题互换、缺 href、错位、嵌套控件、拆分文本，以及四种属性。九个原词和运行摘要的片段边界不得放宽。
4. Embodied 的手工分类 Source 应继续命中。这是已知的数据分类，单列人工归类，不算按钮漏译。

历史 311/312 与后来通过的差异原因仍为 NOT VERIFIED，不得写成已查明。

### P2 · 换位后复查四属性

限定 QA 指出：现有测试在交换标题与同名操作的位置后，只重查了文字，没有重查属性。这是证据缺口，不是已确认的产品缺陷。补验方法：

1. 在**仓库外的一次性副本**中给 `i18n.test.tsx` 只追加观察，不改原有判断。保存补丁及其 SHA-256，候选 clone 保持干净。
2. 取 `pilot-run.log` 与 `MLflow metrics snapshot` 两个标题。给数据节点和同名操作节点都加上 `title`、`aria-label`、`placeholder`、`alt`。
3. 在交换前、交换后、换回后三个状态下，按节点重新采集属性，在去重前逐项断言。共 2 × 2 × 4 × 3 = 48 个观察点。
4. 预期：无论节点在哪个位置，四种属性都照常报告，分别为 `pilot,run,log` 和 `metrics,snapshot`。文字豁免只属于处在正确位置的节点。

任一属性漏报，计为扫描器覆盖缺陷并关联第 7、12 行，附最小复现。不得仅凭此项断言产品存在漏译。

## 6. 3A 环境入场条件

以下为开始 3A 的最低条件。任一项不符合或无法确认，就不得开始，回报 STOP，不得换用其他环境替代。

| 项目 | 最低条件 |
| --- | --- |
| 独立性 | 全新 QA 会话，独立 Linux。不共用 Execution 的会话、工作区、缓存产物或浏览器配置 |
| Node | `node --version` 为 24.x，npm 可用。CI 为 24.24.0 / 11.21.3，版本不同须在报告中写明并解释差异 |
| Chromium | 真实可执行文件存在，`--version` 退出码为 0，依赖库齐全，能以临时配置无头启动并响应 DevTools。只有启动器、没有程序本体不算合格 |
| 可写目录 | 候选仓库之外有可写且能保留到交付的目录，用于 clone、依赖、构建、浏览器配置和原始日志 |
| Git | 能读取本仓库的两个候选引用并检出固定候选 |
| 依赖安装 | 能按锁文件完成 `npm ci`。PM 派单须写明是否允许访问 npm registry |
| 端口与资源 | 回环端口可用，可用内存和磁盘已实测记录，期间没有其他重负载任务 |
| 交付 | 已确认报告分支、PR 与 Issue 评论、`QA_TO_PM.md` 的写入途径 |

[STOP-08](../PM_WINDOW_HANDOFF.md) 的三个原因须逐一排除：工作区只读、没有可核验的候选 checkout、Chromium 退出码 127。

### 只读预检清单

供 PM 核对 Dot 按 DEC-17 第③项回传的结果。**预检不是 QA 证据**，也不构成派单。3A 的 QA 须自行重新核验，并自建干净 clone。

```sh
export npm_config_cache="$DIR/npm-cache"
date -Is; uname -srm; cat /etc/os-release
nproc; free -h; df -h "$DIR"
command -v node npm git
node --version; npm --version; git --version
npm config get registry; npm ping
readlink -f "$CHROMIUM"; "$CHROMIUM" --version; echo "exit=$?"
ldd "$CHROMIUM_BIN" | grep 'not found'
ss -ltn
git ls-remote https://github.com/zyyu1/personal-workspace.git refs/pull/22/head refs/heads/i18n-01
```

- `$DIR` 是获准准备的可写目录，`$CHROMIUM_BIN` 是解析启动器后得到的真实程序文件。`ldd` 一行没有输出才算依赖齐全。
- 两个引用都须等于固定候选。
- 写入只限 `$DIR` 内的三类内容：npm 自身的缓存与日志；一个创建后即删除的测试文件；Chromium 的临时配置。Chromium 只打开 `about:blank`，确认 DevTools 响应后关闭。
- 逐项记录命令、原始输出、退出码和时间，结论只用“符合 / 不符合 / 无法确认”。
- 预检期间不得 clone 或构建候选，不得运行 `npm ci`、测试或 smoke，不得安装、下载、提权、改系统设置，也不得借用 Execution 环境。

## 7. 3B 与交付

3B 沿用附录 04 §5，候选改为本文固定 SHA。第 18 行走查时加做 §5 的 S1 往返与 S2 换选复制。第 19 行要求不变。

报告在 `i18n-01-run-reports` 以新文件普通追加，旧报告不得改动：

- 3A：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex`
- 3B：`docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3B_db24d17.tex`

3A 报告及两处评论须写明“仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS”。评论、总线回报、两段汇合以及进入 G4 的条件沿用附录 04 §6。

候选 SHA 一旦变化，本附录即失效，须重走 G2 并重新锚定。
