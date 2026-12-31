# S3 快捷资源字段修复开发证据

I18N-01-S3-EXACT-RESOURCE-FIELD-01，PM seq23，Board R44，附录 06／07，原独立 Cloud Execution。候选 db24d17f510339c566b225f6e2b42a3c00204261，tree e9cbbf292f9496126cf3477781f57c3849f640a4，唯一父 c768c927e55f297127a693133c137a417d110b97，父 tree c8c5aae0f275dedd719c8303c62294e78c7caf46。作者 yu ziyi，普通追加一提交。PR #22 OPEN/DRAFT，Issue #21 OPEN。
[派单](https://github.com/zyyu1/personal-workspace/blob/d21928548d9c6e47dbeffeb5313fd695ae86ad47/docs/bus/PM_TO_EXECUTION.md) · [固定设计](https://github.com/zyyu1/personal-workspace/blob/bd4cf07291fbc8769c2615610c976f4bf5aab500/docs/handoffs/I18N-01/I18N-01_S3_EXACT_RESOURCE_FIELD_DESIGN.md) · [增量](https://github.com/zyyu1/personal-workspace/commit/db24d17f510339c566b225f6e2b42a3c00204261)

## 真实概览先红后绿

新克隆只修改 src/i18n/i18n.test.tsx，普通文件 100644。先加入四链接确定性就绪与全页观察，原分类逻辑保留。以下均为 App 经 MemoryRouter 的真实页面，时间采用各 Vitest 工作进程的 performance.now() 毫秒，不跨行比较。空列表和四链接时间为首次采样。

| 阶段 | 原始日志 | 零链接 | 四链接 | 扫描前复核 | 退出码 | 全页漏译条数 | fallback |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| red | red-single.log | 2860.104 | 3307.567 | 3347.474 | 1 | 2 | 0 |
| red | red-file.log | 5382.623 | 5696.377 | 5703.461 | 1 | 2 | 0 |
| green | green-single.log | 2616.791 | 3055.267 | 3137.375 | 0 | 0 | 0 |
| green | green-file.log | 5911.278 | 6237.163 | 6246.372 | 0 | 0 | 0 |

单例与文件顺序均使用 npx --no-install vitest run src/i18n/i18n.test.tsx --maxWorkers=1 --reporter=verbose，单例另加 -t 'has no untranslated UI text or fallback on /research/projects/adaptive-agents/overview$'。修前单例失败，文件 63/64，仅该用例失败。修后单例 1/1，文件 69/69。真实页面各次均按下表顺序出现四个强标题文本，各一次。原始 href 为 /research/projects/adaptive-agents/files?resourceId= 加本行 ID。

| 资源 ID | 原始标题 | 原分类去重前分词 | 修复后 |
| --- | --- | --- | --- |
| resource-eval-config | evaluation-config.yaml | 无 | 资格为真，无命中 |
| resource-run-report | baseline-results.csv | 无 | 资格为真，无命中 |
| resource-run-log | pilot-run.log | pilot,run,log | 资格为真，无命中 |
| resource-external-metrics | MLflow metrics snapshot | metrics,snapshot | 资格为真，无命中 |

原 4000 ms 就绪条件内联合检查 context 与唯一资源投影。就绪后重新获取当前根、列表和节点，完整页面逐片段扫描。仅原数据位置、原夹具值、当前根、正确路由、同索引精确 href 和标题、直接唯一文本与链接身份全部符合的标题可获资格。卡内失败分支仍走原词法检测。空项目检查零投影链接。保留属性模板、词表、阈值、原 64 项及 28+1 场景。

新增五项覆盖缺行、重复、重排、额外行、错项目与错误参数、别名编码、空 href、原文错配和空白、同名操作、控件伪装、嵌套和拆分节点、属性及交换、独立失败条件。原 CI 首轮 311/312、历史 257/258 及 seq12 STOP 均保留。历史 CI 与 DEV 时序差异因果仍为 NOT VERIFIED。
[原失败作业](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048)

## 开发验证

同一独立实例 a6c375498c648191919d1ce6d2625e77，Linux 6.18.64 x86_64。官方 Node 归档由 Node 发布密钥环校验，签名指纹 5BE8A3F6C8A5C01D106C0AD820B1A390B168D356，SHA-256 e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17 与官方签名清单、上次核验一致。仓外临时 Node 24.24.0，npm 11.21.3，既有仓外 Playwright Core 驱动 Chromium 156.0.8078.79。前序路径 61 / 5 / 12 / 5 / 1，本轮 1，全链净差 62。分段和累计 diff-check 通过。

| 命令 | 结果 | 耗时秒 |
| --- | --- | ---: |
| npm ci | 原锁 227 包 | 8.859 |
| npm run typecheck | 通过 | 11.681 |
| npm run lint | 0 errors，12 既有 warnings | 4.946 |
| npm run build | 通过 | 13.824 |
| npm test -- --run | 14 文件，317/317 | 120.737 |
| git diff --check | 通过 | 0.003 |
| git diff --cached --check | 通过 | 0.006 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 5.398 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 4.976 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 5.377 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 6.462 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 5.146 |

首屏入口和四个预加载 JS 按 Vite 分项 gzip 去重合计 184.59 → 184.59 kB。两次独立构建完整 dist 散列一致。S1/S2 双语 16/16 含六项预期直达回退。S3 仓外首个探针按旧无参函数签名查找，启动 Chromium 前定位失败，保留 s3-harness-preflight.stderr 和原脚本。更新仓外定位后，真实运行摘要、任务阶段、Atlas 官方及 Embodied 手工分类双语对照通过，手工 Source 保持命中。三尺寸双语 72/72、Progress 120/120、009 归焦 60/60，375px 时间线两语通过，原 009 smoke 30/30。本地 smoke 输出里的 GitHub 标签来自原脚本。

## 自然首轮 CI

run 52884982381，job 163722735609，pull_request attempt 1，checkout 与 Tested HEAD 均为 db24d17f510339c566b225f6e2b42a3c00204261，全套 317/317，原 smoke 30/30。
[CI](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381) · [作业日志](https://github.com/zyyu1/personal-workspace/actions/runs/52884982381/job/163722735609)

| 步骤 | 名称 | 结果 |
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

新 G2 与独立 QA 待另审，正式 3A／3B、最终 G3／G4／G5、Ready、合并、关闭 Issue HOLD。18／19、快速离页、已知日历来源投稿返回 NOT VERIFIED，保留 A11Y-SR-1。原始日志、探针、时序及修前和修后补丁保留在仓外 pw-r10-evidence。

| 原始证据 | SHA-256 |
| --- | --- |
| signature.log | 354483c47ffd7848b3918726f67d15d84e778a2b7ef0dba83072dc67481de137 |
| selected.txt | feb54c8f820f3945cd7ee8b0542988f691af5695bb60f73e55a3211dc8a26797 |
| archive-check.log | b541caaf457ec1321fe5e58c56da8b81d803655a6b131fc7db41835cc31a288c |
| npm-ci.log | d886f501db7e3004acb64b84a8a3bdcc385f48c8c644e0cacf7ddf71d563a2e4 |
| red.patch | 77ba73d15e3238470e66f2528609d760d4849f0b1f09bcdee4204c0cae8ded5c |
| red-single.log | 445abb8bf87ac7dbd6c0df43be4bdce97096745d3d3902dde8ef9bfef92eed6a |
| red-file.log | 29690db1faea2aebd3d756a721a8f0cb41a4e20f53e3cd1dcd6e0facd652890e |
| green-single.log | 7245859f68b30555f43990071fd088873345ea5a0584d9b74414723eebcd6b19 |
| green-file.log | c1370f0c587b9bd925c5d5fd453ad8c8e73575f1aacee1ffc799fc5afdd3961e |
| red-green.jsonl | 7fe7072e55f76477ad6a3b583043d29aec44558428a6d6d5b6d496a5eea513b8 |
| candidate.patch | d259730dc7b4b9bd681950bdc629eebc733b220e41062034172c213fdb43141c |
| typecheck.log | 759cdc91a36d86496c05d04a879c83a384282bb704a5059d7e07865e54759cd6 |
| lint.log | 97a4adbbecaa3b7b3a02269d6b8fb10a46f8283a77b46bb51b25e4ebd69796e2 |
| build.log | dd0b215198b42d568b16d9422d1bbe9d1e7fa267354314eef4c36044fed03f2f |
| npm-test.log | 2d1a4fef545665c5b93edd1191e7f8de1832909eda6cf781cbb964647aa63fb5 |
| diff-scope.log | 19af41c6aa8b87dde2e0cc728c77dc31509c51d43da30c7d0e5e1e0786a3844b |
| gzip.json | 128445961f23dee396d131d97da8c7963c017e7a6f85ec86bda3b8c0fb9330dd |
| s3-harness-preflight.stderr | 8e5f0df017febf0275caa542456bbc6cbb1c82afee821000fc2da31dd19636b8 |
| s3-after.jsonl | 8a89a36aa82851f93dcf504eb42ee0a5f0a668375dcb3032c6e63f91fa7e7464 |
| browser-final.jsonl | af370b4e18973d1fc9f14283dca2ad7e2a65e5c4b6da3c6c5b3e0fd66816d6e5 |
| interactions-final.jsonl | 8e9dc593c5efac8c6b0fe63614e0d69f482fce60c52639aaa065745108fa7cf9 |
| regression-browser.jsonl | 567dfd10c9978eedb3dea81136e6d2d202aa8b19f0274a51a9857b14a9ff82ea |
| progress-regression-1440x900.jsonl | 59583ea9df0e42c558b6234eec0899206eb137b613b0bba92aae730db5532b7c |
| progress-regression-1024x768.jsonl | 0d3ffb1054447e933efe3302c39a8aaced5e3de8a85b771f1bbf28d077c8f2cb |
| progress-regression-390x844.jsonl | 4d4146881f1c11126650df996a499c24fe154bc0ea1f490fe5f1e603d55c0be3 |
| timeline-375.jsonl | 2a2b1f424ab4e9dfc104bd765cae6b536e33a1e7ec573ce64800330409ce4635 |
| module-009-smoke.jsonl | 981adc4306ff0d8371e11bcb4c34ef3090d81d8bc8160168ca68dd6bed140ba5 |
| ci-run.json | 0f2669bf781fc3fa91e113331227e1eeca800ddfce446cce5c378b28296a69e0 |
| ci-jobs.json | 1483cdf6b7999ce4c45624a3b63daa11c0b74e0dbe92288f889b366d7e4d7c17 |
| ci-job.log | abc23057b9fe10cf82e544def132ed91c55a11322b62460743e1610916141fc2 |
