# I18N-01 阶段 3A 返修开发证据

- 任务单 `I18N-01-3A-REWORK-01R4`，[PM seq9](https://github.com/zyyu1/personal-workspace/blob/a424c6c5acef76faa35f4a85bc91e6cd8622d826/docs/bus/PM_TO_EXECUTION.md)。
- 唯一起点及直接父提交 `cd95f2922bb2ab75cf08b1a8a3ef95ff943894d8`；候选 `cd289790643fd037614f04059839dc2657e37ea4`；构建和浏览器对应 Git tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`。[PR #22](https://github.com/zyyu1/personal-workspace/pull/22)。
- 新独立 Codex Cloud Default Linux 实例 `a6c375498c648191919d1ce6d2625e77`，任务专用 overlay 工作区，空工作区起步独立 clone。Linux 6.18.64 x86_64，Node v24.22.3，npm 11.19.1，Chromium 156.0.8078.79 on Debian 13。无头 Chromium 由仓外 Playwright 使用独立浏览器配置驱动，UI 交互使用合成演示数据。首次分支及 PR 双引用均匹配固定旧 SHA。
- 历史 3A 报告用于确定缺陷。在本候选上执行开发者核验。3B／最终 G3／G4／G5 处于 HOLD。

## 五项返修

| P2 | 交付与复核 |
| --- | --- |
| 1 · 面板和向导语言、直达关闭 | sticky header 关闭按钮后提供内部双选项，原侧栏入口及 Tab 双向循环仍可用。三尺寸双语通过真实 Tab、Shift+Tab、Space、Enter 与单次 Escape。目录返回原节点。机会直达替换到会议期刊页，投稿按目标项目落到投稿页，映射缺失则落到会议期刊页，归焦到可见标题。运行详情保持原查询落点。 |
| 2 · 导入和复制提示 | 关联、完成、部分和失败的状态保存原始标题与计数，渲染时翻译。复制受理、拒绝及 API 缺失用独立夹具核对，两次语言切换不产生额外复制或导入。浏览器实测关联 evaluation-config.yaml 和 workspace://resource/resource-eval-config；覆盖既有五类错误的语言切换组件回归。 |
| 3 · 布局 | 时间线五个视图（路线图月、季度、项目，日程，复盘）三尺寸双语实测。390px 下根 scrollWidth/clientWidth 为 390/390，里程碑标题及日期控件在卡片内；桌面路线图保持局部滚动。1024px 两语快捷按钮 45×44 px，图标 18×18 px，按钮和图标在 78px 侧栏内，键盘聚焦显示完整提示。宽栏显示标题，移动栏保持既有策略。 |
| 4 · Progress Escape | 共享面板在 layout effect 更新提交后的引用，先注册监听再聚焦。只处理当前前景面板未消费的 Escape，卸载时解绑并验证原节点归焦。两组可重复合成测试分别在首次 focusin 和后置 layout effect 验证顺序。真实键盘数据见下表。 |
| 5 · 术语及覆盖 | 六处 Track 界面译值统一为“投稿方向”，保留 Main Track 等演示记录。示例为“评估, 机器人”，说明为“模块 008”。有效的 28 条路径各自等待目标内容，其中编号 8/10–12 验证 runs/results/artifacts/notes 查询入口。另有一条双语无效 /results 负例。英文扫描保留 DOM 定位、限定数据来源与节点、按格式识别技术 token。新增同名数据及带数字和标点的未译控件正反例。 |

## Progress 旧候选诊断

使用生产构建与真实 Chromium 键盘。事件时间轴保留 browser performance.now、触发和活动元素身份、连接状态、观察到 DOM 插入、focusin、可信 keydown、应用监听前后 defaultPrevented、URL / replaceState、卸载与重挂。仓外驱动的时间基准单列。原始探针记录的键盘捕获微任务可能早于冒泡阶段，归因使用应用监听进入／退出与 URL 变更事件。立即组由 DOM 首次可见触发一次 Escape，稳定组在观察到首次可见约 350 ms 后按一次。失败后观察 6000 ms，不发送补偿按键。

40 轮中 13 次立即 Escape 在应用监听注册前到达，监听未收到，未请求清除 URL。27 次收到监听的轮次均清除 unit、保留 r4=keep、卸载并归焦原节点，没有观察到已交付 Escape 后选择回写或重挂。证据定位在共享壳，LearningProgressView.tsx 未改。

| 语言 | 入口 | 时机 | 关闭及同节点归焦 | 可见→Escape ms | Escape→归焦 ms |
| --- | --- | --- | ---: | ---: | ---: |
| en | existing | immediate | 5/5 | 7.6–18.5 | 5.4–29.3 |
| en | existing | stable | 5/5 | 353.0–362.5 | 6.9–17.6 |
| en | new | immediate | 0/5 | 4.4–5.6 | 未回焦 |
| en | new | stable | 5/5 | 352.6–355.9 | 9.0–18.6 |
| zh-CN | existing | immediate | 2/5 | 3.8–21.3 | 11.6–12.9 |
| zh-CN | existing | stable | 5/5 | 355.6–360.1 | 7.9–11.7 |
| zh-CN | new | immediate | 0/5 | 4.2–4.6 | 未回焦 |
| zh-CN | new | stable | 5/5 | 353.8–357.1 | 9.8–50.3 |

## 候选浏览器复验

对同一候选树在三个视口各完成 40 轮，共 120 轮。每轮保持 URL 其他参数，确认原触发器为同一连接节点，并观测关闭后没有重挂。各视口 DPR 为 1。

| 宽度 px | 语言 | 入口 | 时机 | 关闭及同节点归焦 | 可见→Escape ms | Escape→归焦 ms |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1024 | en | existing | immediate | 5/5 | 3.5–12.2 | 3.9–12.1 |
| 1024 | en | existing | stable | 5/5 | 354.6–357.4 | 5.4–6.4 |
| 1024 | en | new | immediate | 5/5 | 2.9–6.4 | 5.8–12.1 |
| 1024 | en | new | stable | 5/5 | 353.7–359.4 | 6.5–9.8 |
| 1024 | zh-CN | existing | immediate | 5/5 | 3.5–21.1 | 4.9–22.8 |
| 1024 | zh-CN | existing | stable | 5/5 | 354.5–357.6 | 4.6–12.3 |
| 1024 | zh-CN | new | immediate | 5/5 | 3.0–7.6 | 6.0–7.3 |
| 1024 | zh-CN | new | stable | 5/5 | 353.2–354.8 | 6.9–13.4 |
| 1440 | en | existing | immediate | 5/5 | 4.6–18.4 | 4.4–23.0 |
| 1440 | en | existing | stable | 5/5 | 353.0–392.6 | 5.1–13.8 |
| 1440 | en | new | immediate | 5/5 | 3.3–15.0 | 5.5–13.2 |
| 1440 | en | new | stable | 5/5 | 354.0–356.5 | 5.7–9.9 |
| 1440 | zh-CN | existing | immediate | 5/5 | 4.2–15.3 | 4.2–14.6 |
| 1440 | zh-CN | existing | stable | 5/5 | 352.9–357.5 | 4.8–9.1 |
| 1440 | zh-CN | new | immediate | 5/5 | 3.8–9.7 | 4.9–6.6 |
| 1440 | zh-CN | new | stable | 5/5 | 353.4–355.0 | 5.4–9.9 |
| 390 | en | existing | immediate | 5/5 | 4.3–7.2 | 4.6–6.5 |
| 390 | en | existing | stable | 5/5 | 352.6–382.8 | 5.3–7.1 |
| 390 | en | new | immediate | 5/5 | 2.9–7.6 | 6.2–14.7 |
| 390 | en | new | stable | 5/5 | 353.0–354.7 | 6.5–16.2 |
| 390 | zh-CN | existing | immediate | 5/5 | 3.7–14.2 | 4.8–10.0 |
| 390 | zh-CN | existing | stable | 5/5 | 355.8–364.8 | 3.6–8.7 |
| 390 | zh-CN | new | immediate | 5/5 | 3.9–7.4 | 5.3–12.4 |
| 390 | zh-CN | new | stable | 5/5 | 352.8–358.4 | 5.2–7.6 |

另完成 72 组浏览器检查，覆盖 1440×900、1024×768、390×844 双语。008 实测首次新建与卡片重新打开。009 每种尺寸和语言各做 5 次创建和 5 次已有卡片打开，共 60 次 Escape，全部回到原连接节点。仓库现有 009 smoke 在独立 Chromium 中执行，30 项检查、0 项失败。脚本本地摘要自带 GitHub runner 标签，实际本地执行环境为上述 Codex Cloud 容器。

## Node 24 本地验证

| 命令 | 结果 | 耗时（秒） |
| --- | --- | ---: |
| npm ci | 227 个包，退出 0 | 7.897 |
| `npm run typecheck` | 通过 | 10.035 |
| `npm run lint` | 0 errors，12 既有 warnings | 3.899 |
| `npm run build` | 通过 | 10.497 |
| `npm test -- --run` | 14 文件，284/284 | 65.355 |
| `git diff --check` | 通过 | 0.005 |
| `git diff --cached --check` | 通过 | 0.009 |
| `npx vitest run src/features/study/StudyLearning.test.tsx` | 24/24 | 2.955 |
| `npx vitest run src/features/study/StudyLearning.test.tsx` | 24/24 | 2.808 |
| `npx vitest run src/features/study/StudyLearning.test.tsx` | 24/24 | 2.980 |
| `npx vitest run src/features/study/StudyLearning.test.tsx` | 24/24 | 3.056 |
| `npx vitest run src/features/study/StudyLearning.test.tsx` | 24/24 | 3.126 |

首屏 JS 按同口径汇总构建器在入口与四个 modulepreload JS 上报告的 gzip 值。历史参考值为 133.66 kB。本任务在固定旧 SHA 实测 183.43 kB，当前 184.58 kB，增加 1.15 kB。字典本轮各 1,613 键，对等、非空、参数集合一致；同步加载。

## 自然 CI

`I18N-01 CI` 由一次 `pull_request` 自然触发，attempt 1，实际 checkout 和 Tested HEAD 均为 `cd289790643fd037614f04059839dc2657e37ea4`。[运行](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818) · [步骤及日志](https://github.com/zyyu1/personal-workspace/actions/runs/52663157818/job/162976258972)。

| 步骤序号 | 名称 | 结果 |
| ---: | --- | --- |
| 1 | Set up job | success |
| 2 | Checkout exact PR head | success |
| 3 | Setup Node | success |
| 4 | Record tested SHA | success |
| 5 | Install (npm ci, committed lockfile) | success |
| 6 | Typecheck | success |
| 7 | Lint | success |
| 8 | Build | success |
| 9 | Test | success |
| 10 | Diff check against PR base | success |
| 11 | Browser smoke (cloud Chrome, 1440/1024/390) | success |
| 21 | Post Setup Node | success |
| 22 | Post Checkout exact PR head | success |
| 23 | Complete job | success |

## 文件范围与原始证据

只修改授权的 12 个路径，详见[候选提交](https://github.com/zyyu1/personal-workspace/commit/cd289790643fd037614f04059839dc2657e37ea4)。原始 12 套用例、workflow、依赖与 lockfile、浏览器 smoke、持久化、冻结文件和 LearningProgressView.tsx 均未改。冻结 QA 计划路径 `docs/handoffs/I18N-01/QA_PLAN.md` 及附录 01–03。Windows Chrome Guest、原生选择器及读屏留在独立门禁。

原始输出和探针保存在任务专用的仓外证据目录。关键文件完整性摘要如下。新增 CI 输出另由上述运行及作业链接提供。

| 文件 | SHA-256 |
| --- | --- |
| `npm-ci.log` | `668372b8e546b66347588c076cf5746d9773540470a81709a0532caaba0a4969` |
| `typecheck.log` | `909c2f316d51b0df59330ac63d5aef5944fa46b9e3d24b20f17ab9e93ef88956` |
| `lint.log` | `939753208b342e77531ed3482a772b9363e6f9e9b80ef778b7cdc5651810d28d` |
| `build.log` | `ad9b30863cc649ff7a391fdc8c190a4aaf72144a279587d50719d6b7b29c616f` |
| `npm-test.log` | `942fd37b2d23ddbcf9319e93801b32fbc50a2c73a3ce764068a4734351392d32` |
| `diff-check.log` | `0197378abaeefb32f1a07ce30449983d98dc294a7c9d6c93f139b4dab336c0b3` |
| `study-learning-1.log` | `1f936bd7370e77d04f9062fe5df82fd6859f079e954ddc0a330fa10bc2826c82` |
| `study-learning-2.log` | `25fc6a5d3e2758441821e0147f9e5728c841038e172daee2eca0c3b89b4e4e1f` |
| `study-learning-3.log` | `53274abb6470f3a8e5ea82cfeaeae538a62594d2652f0909606cfad09edf2144` |
| `study-learning-4.log` | `6dad9ccb915b9810deb3fdc19c9ae0e41f7d1422521497b1597da9f7f3d94f0f` |
| `study-learning-5.log` | `b1cd3af7d588ffa322fc03a2d5157605859a4582f9b6c8529017cf011f60cfba` |
| `progress-baseline.jsonl` | `ab1baaac0af5e25780eab37693e052d88a4e324aa48309e7d6cb0798e128373b` |
| `progress-final-1440x900.jsonl` | `83e275710ba8c819b12134fa834880ed12439d1ff46c92c39ff5dfbe8cd8e415` |
| `progress-final-1024x768.jsonl` | `6be3a4769cb8365c1241d85b9eb7addd583c6d207c4e3a2bacc9ac46436df996` |
| `progress-final-390x844.jsonl` | `14bd47c5da76672d6d7d054d3dd56c3e2f950b6f7813a1415ec9dad66869d17c` |
| `remediation-browser-final.jsonl` | `960601c473fdedd3369c5c758d8fa5837f1dc234d6e88c16ac2d65c14db1c55b` |
| `module-009-smoke.jsonl` | `d2031bb3df4024becfc5017f2a4c99e7eccee266f92ac01228ac418a9f3033f0` |
