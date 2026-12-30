# I18N-01 S3 单文件补修开发证据 · STOP

任务 I18N-01-3A-S3-REWORK-03，DEC-16=A，PM seq15。父提交 48d20bafe211f1d6f9aa6f909e1b2a94ba31fd24，父 tree 3c009f845913d4669406296f3237eae007c4440f。候选 c768c927e55f297127a693133c137a417d110b97，tree c8c5aae0f275dedd719c8303c62294e78c7caf46，作者 yu ziyi。PR #22 OPEN/DRAFT，Issue #21 OPEN。新候选首轮自然 CI 失败，本轮 STOP。

[Board R35](https://github.com/zyyu1/personal-workspace/blob/e71923dfc7af63beb2f431673285806235277e12/docs/DECISION_BOARD.md) · [Addendum 05](https://github.com/zyyu1/personal-workspace/blob/555a83adde3d7daea4b346a6c3a05e94721c0475/docs/handoffs/I18N-01/EXECUTION_AUTHORIZATION_ADDENDUM_05.md) · [Design G2 Rev04 §2](https://github.com/zyyu1/personal-workspace/blob/e50efd4bfacaaa0a955f458af3dc542e503bec90/docs/handoffs/I18N-01/I18N-01_G2_REV04_TECHNICAL_REVIEW.md#L19) · [候选](https://github.com/zyyu1/personal-workspace/commit/c768c927e55f297127a693133c137a417d110b97)

## 环境与范围

复用原独立 Cloud Execution 实例 a6c375498c648191919d1ce6d2625e77。新干净 clone，Linux 6.18.64 x86_64，Node 24.22.3，npm 11.19.1，仓外 Playwright Core 1.66.1 与 Chromium 156.0.8078.79。重新核对双引用、父及 tree。BrowserRouter 本地回环生产构建使用隔离配置与合成数据，Chromium 预检记录可信 Tab、Escape。父版、候选均独立构建。

仅 `src/i18n/i18n.test.tsx` 一文件，100644 普通增量。此前各段 61 / 5 / 12 / 5 路径，本次 1，累计净差 62。原 57 项扫描文件测试全部保留，新增 7 项，最终 64/64。保留原 28 条路由正例、独立错误路径、原九词、字段和值规则、模板、属性分支和阈值。其他四个上轮文件及所有业务代码、冻结文件、既有烟测脚本均保持原 blob。

## 两项静态反例复现与修补

| 真 Chromium 隔离合成对照 | 父 48d20ba | 本轮候选 |
| --- | --- | --- |
| 普通容器中同名 run-summary-row strong 的 Source | 可见文字被豁免 | 原数据位置不成立，Source 逐节点报出 |
| 真实结构内混合 small 的 UI Source 与合法数值单位 ratio | 两个片段均被豁免 | Source 报出，ratio 仍豁免 |

可见数据需同时通过旧 dataNodes 位置、原 fixture 值与狭义字段结构。运行摘要 strong 仍按名称核验。small 只认可其末位单位文本节点及紧邻的原数字和空格，状态、来源、无指标提示仍逐片段扫描。真实 Chromium 两语采集 Structured reflection、ratio、percent 与当前状态／来源节点，保留真实数据和值。实际 Atlas official-req Artifacts 和任务阶段 Experiments 继续豁免，Embodied manual-req Source 继续报，归入人工分类。本轮结论限于扫描覆盖。

同一文献 td 中并置真实字段结构、同名直接／嵌套控件、普通 span、title、aria-label、placeholder、alt，与格外裸按钮逐条检查。对 Source、Artifacts、Experiments、Read_Now 实际交换两个同名节点后再次按节点和属性比对去重前结果。前三个词的字段豁免随结构移动，Read_Now 在两处均报。

## 本轮开发验证

| 命令 | 结果 | 经过秒数 |
| --- | --- | ---: |
| npm ci | 227 包 | 19.684 |
| npm run typecheck | 通过 | 20.935 |
| npm run lint | 0 errors，12 既有 warnings | 9.101 |
| npm run build | 通过 | 26.503 |
| npm test -- --run | 14 文件，312/312 | 162.664 |
| git diff --check | 通过 | 0.013 |
| git diff --cached --check | 通过 | 0.005 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 10.475 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 11.245 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 9.594 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 10.371 |
| npx vitest run src/features/study/StudyLearning.test.tsx | 24/24 | 9.365 |

S1/S2 真实双语 Chromium 16/16，含六个预期直达回退。三尺寸双语原开发回归 72/72，Progress 120/120，009 新建与卡片归焦 60/60，375 px 时间线双语通过，原 009 smoke 30 项零失败。旧烟测输出的 GitHub 标签来自原脚本，本地运行环境是上述 Codex Cloud。入口及四个直接 modulepreload JS 去重 gzip 184.59 → 184.59 kB。两个独立生产构建的完整 dist SHA-256 清单一致。

两条复现均在修改授权文件前记录。首轮仓外探针少计一个分隔片段，两个漏报已输出，脚本自己的长度断言随之失败。后续生产数据探针从投稿记录路由查询机会快照失败，保留超时并改为实际机会深链复采。两处修订均限仓外探针。历史 257/258 首败、原 S3 诊断首次采集超时与上一轮探针 hash 遗漏继续保留。

[历史首败](https://github.com/zyyu1/personal-workspace/actions/runs/52572429917/job/162667741261) · [上一轮开发证据](https://github.com/zyyu1/personal-workspace/blob/7c8ed9f6e7b4b4dfad5452b4c4793b18eb896b01/docs/handoffs/I18N-01/reports/I18N-01_S1S2S3_REWORK_DEVELOPER_EVIDENCE.md)

## 新 exact HEAD 自然 CI

I18N-01 CI，pull_request，attempt 1，run 52801456906，job 163439717048。原始 checkout 与 Tested HEAD 均为 c768c927e55f297127a693133c137a417d110b97。全量 311/312，原 009 smoke 30/30。测试步失败，Post Setup Node 跳过。

保留首败。旧的中文项目概览覆盖用例 /research/projects/adaptive-agents/overview 在 src/i18n/i18n.test.tsx:366 报出两条原始命中。

~~~text
strong: pilot-run.log -> pilot,run,log
strong: MLflow metrics snapshot -> metrics,snapshot
~~~

本地全量及聚焦用例通过。两种运行结果分列，失败根因未验证。候选停留在上述提交，CI 首轮原始日志保留。

[CI](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906) · [原始作业](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048)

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
| 9 | Test | failure |
| 10 | Diff check against PR base | success |
| 11 | Browser smoke (cloud Chrome, 1440/1024/390) | success |
| 21 | Post Setup Node | skipped |
| 22 | Post Checkout exact PR head | success |
| 23 | Complete job | success |

新 G2 继续 HOLD，18/19、快速离页、已知日历来路的投稿返回仍为 NOT VERIFIED，保留 A11Y-SR-1。正式 3A／3B、最终 G3／G4／G5、Ready、合并、关闭 Issue 继续 HOLD。原始证据和探针保存在仓外独享目录 pw-r6-evidence。

| 原始证据 | SHA-256 |
| --- | --- |
| environment.log | 1922f314ace219c83fde4587afe8dcc4ec39f0937e2a7b8505cbe9a6c88c6914 |
| npm-ci.log | 76eccdb369660d710a5152e9912b9449674248fbda01f0294668e12dcf88cfa6 |
| i18n-first.log | 8f258f2709ff06b057a769d6e0d1de3b61b0bc465e11be73d3f4daeab9a57c41 |
| typecheck.log | 09e54c2cc934c578b91725c0d800b07592be1eb46aa87bf8fc58e63e608a56f4 |
| lint.log | 9c1d21d5f65767bc4424480f8aa1b2e59949f9ba209d5b98c7311c439931a8cb |
| build.log | a57f7174f42f4cf61cc935b694736c5e6f0537a086088ed7e291c86422b70be9 |
| npm-test.log | 09cf480a016475341aad838925124b353bbd616490eb113a7b23b93584445bb0 |
| diff-scope.log | 6c6c66f9bdd05acf16886393e6cb8c36f85443e44a91bb7b36bf04f8d340c1f1 |
| gzip.json | 128445961f23dee396d131d97da8c7963c017e7a6f85ec86bda3b8c0fb9330dd |
| base-dist.sha256 | 4b482053ea2e24a25e7205aae0e6e93ad0057cd39bd4b0d1dc0bf8fa8aeabf2b |
| candidate-dist.sha256 | 4b482053ea2e24a25e7205aae0e6e93ad0057cd39bd4b0d1dc0bf8fa8aeabf2b |
| s3-probe-first.jsonl | eef849fb5cbe05fa154ac4157e95ffcb643e1edf98067dcfd27948865290cdd6 |
| s3-probe-first.stderr | e36dc224525d8da66a93a2010d57b76105b5d4c9e226b055a5139915d0de6666 |
| s3-before-wrong-route.stderr | 20cd3af9cea89d3fc65cb2fdfb6805fc2fdbca3013456bdfb31ad4083e2144c3 |
| s3-before.jsonl | a9672f3e7b980dedbc85c2e2ac1cdbe0e27a77dd5b97d6295b25655cd6fe18d7 |
| s3-after.jsonl | cad206db1a373009b01ea5a4aa0e5ac8af769b70cc0b7f123a0d63352be47e86 |
| browser-final.jsonl | 1a6db55377a8b359a53956c7f4316c0c5058eb27d2683dc2a13a0e67c362887d |
| interactions-final.jsonl | 1ede7fafc5b4c9f246b388659d4199478da0dab0b4deca9bdbfd1448fd70a350 |
| regression-browser.jsonl | 894a3c583676b1fb52c2a69769fb71dc2a0bab8759fa8accf8b6a9acb29f065c |
| progress-regression-1440x900.jsonl | 4fa96f091e9c04d2d192cae92baead99d7f5881ca7ebdacec0f692d95c0d46ad |
| progress-regression-1024x768.jsonl | 1a8ff95b1b3150a3c30703fd2b981255da46811ddb42b2068b598d55b872e9e2 |
| progress-regression-390x844.jsonl | 41816390729973800b289c11ace7765753cc397348d3459aceb9aaad6d5c2999 |
| timeline-375.jsonl | 2a2b1f424ab4e9dfc104bd765cae6b536e33a1e7ec573ce64800330409ce4635 |
| module-009-smoke.jsonl | 87751de8931dfa3e10e8857f36c9cd2efc41382791fedf4fd6b7d97e93189dfc |
| ci-run.json | 098fc27231d7057a288f1a424896c1a8b0c6f23f1d2c8e1fb4dd56461b7bf9cd |
| ci-jobs.json | 79eeb088a823797c91e826301a6139c5db208d32d79c63806f816158886304b8 |
| ci-job.log | b8fdedfac497a64f5f35ea60e7c10909fa5b273073f8b4436a6f5881ec5b2219 |
