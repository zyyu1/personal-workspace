# I18N-01 S3 CI 差异只读诊断 02 · DONE

任务 I18N-01-S3-CI-DIAG-02，PM seq19 re10，Board R39。固定候选 c768c927e55f297127a693133c137a417d110b97，tree c8c5aae0f275dedd719c8303c62294e78c7caf46。双引用及干净新克隆一致。PR #22 OPEN/DRAFT，Issue #21 OPEN。原自然 CI 首轮 311/312 失败保留。
[Board R39](https://github.com/zyyu1/personal-workspace/blob/30e5d9c73a10c2e4e082b55fb6fc098a6fadcdba/docs/DECISION_BOARD.md) · [派单 seq19](https://github.com/zyyu1/personal-workspace/blob/56c3ef71812dbb73943b0e772dd9cac64be37d1a/docs/bus/PM_TO_EXECUTION.md) · [临时运行时授权 01](https://github.com/zyyu1/personal-workspace/blob/d820eb5cf7617e35a6d7983f47533ee78b75d4c9/docs/handoffs/I18N-01/DIAGNOSTIC_RUNTIME_AUTHORIZATION_01.md)

## 精确运行时和命令

原独立实例 a6c375498c648191919d1ce6d2625e77，Debian 13、Linux 6.18.64 x86_64、2 个可用 CPU。有效时区 UTC，CI、TZ 环境变量均未设。Node 官方 HTTPS 下载 Linux x64 归档及 `SHASUMS256.txt.asc`。用 Node 官方 release-keys 活跃密钥环核签，`VALIDSIG` 与 Node 官方文档和发布密钥列表的 Antoine du Hamel 完整指纹一致。独立临时 GPG 库没有个人信任记录，发布者身份按官方密钥环和公开完整指纹核对。

- 签名指纹 `5BE8A3F6C8A5C01D106C0AD820B1A390B168D356`，签名时间 2026-12-09 08:17:26 UTC。
- 归档实际 SHA-256 `e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17`，与签名清单一致。
- 解压后仅局部 PATH 实测 Node 24.24.0 / npm 11.21.3。原锁 SHA-256 `f58f01ec425997d02d91bc41715ec1f780d791df292a6e2175f5108df8241f9d`，原样 npm ci 安装 227 包。诊断后移除本次临时运行时，默认 Node 24.22.3 / npm 11.19.1 复核一致。
[官方归档](https://nodejs.org/en/download/archive/v24.24.0) · [官方发布密钥](https://github.com/nodejs/node#release-keys)

| 命令 | 退出码 | 结果 | Vitest 耗时 |
| --- | ---: | --- | ---: |
| `npx --no-install vitest run src/i18n/i18n.test.tsx -t 'has no untranslated UI text or fallback on /research/projects/adaptive-agents/overview$' --maxWorkers=1 --reporter=verbose` | 0 | 1/1，63 个跳过 | 8.23 s |
| `npx --no-install vitest run src/i18n/i18n.test.tsx --maxWorkers=1 --reporter=verbose` | 0 | 64/64 | 30.71 s |

各执行一次。Vitest 5.1.1，jsdom。实际存储适配器类型未采到。此前 DEV 日志及归档散列已核对，原 DEV 312/312 与原 CI 311/312 分列。[原始 CI 作业](https://github.com/zyyu1/personal-workspace/actions/runs/52801456906/job/163439717048)

## 实际 DOM 及事件顺序

仓外 Node Inspector 用编译后实际定位的恒假条件日志点，捕获 test render 调用、QuickResources list 回调、就绪等待后与 languageLeaks 入口。MutationObserver 记录首次看到 DOM 的回调，时间表示观测点。每次运行使用该工作进程的同一单调时钟，以本次 render 调用为零点。两个工作进程的原始时间基数不同。

| 观测点 | 单例 ms | 文件顺序 ms | 入口 DOM |
| --- | ---: | ---: | --- |
| render 调用 | 0.000 | 0.000 | context、资源卡尚未出现 |
| 首次观察加入 context 和资源卡 | 807.732 | 368.112 | context 已有，卡片为空态，0 链接 |
| 资源列表回调 | 818.357 | 369.554 | 已返回 9 个 ID，DOM 仍为 0 链接 |
| context 等待后 | 819.733 | 370.124 | context 已有，卡片为空态，0 链接 |
| languageLeaks 入口 | 940.151 | 372.341 | zh-CN，context 已有，卡片为空态，0 链接 |
| cleanup 返回后 | 2093.164 | 996.443 | context、资源卡已移除 |

两次返回的前四个 ID 顺序相同，为 resource-eval-config、resource-run-report、resource-run-log、resource-external-metrics。扫描开始时这四项均没有链接节点。观测期内未收到有链接的提交回调，未获得实际 DOM 上的两条去重前命中。cleanup 进入日志点在转换后未匹配，已取得同一次 teardown 中 cleanup 返回后采样。两次均零暂停事件。只读日志点与 MutationObserver 可能改变调度，未量化其影响。

## 独立合成快照与判定边界

仓外从固定提交抽取原扫描器和固定数据声明，按原前四条种子构造快照。context 已提交、资源为空的快照，无两条标题。四条链接完整时，前两条 yaml、csv 被文件格式规则过滤。后两条在同一原数据位置和原夹具值下，最近控件为各自资源链接 `a[href]`，控件字段配对与 isDataField 均为 false。返回以下去重前词片段。

| 原值 | href 参数 resourceId | 去重前词片段 |
| --- | --- | --- |
| pilot-run.log | resource-run-log | pilot, run, log |
| MLflow metrics snapshot | resource-external-metrics | metrics, snapshot |

将同名标题放入普通按钮，原数据位置不匹配，两条仍报。此对照证明固定扫描器可在指定完整结构产生原 CI 的两条命中。本次真实运行已证列表回调完成后、资源链接提交前可进入扫描。真实测试中的晚扫与历史 CI 同时刻 DOM、原 DEV 的历史时序及 CI/DEV 差异的唯一根因仍为 NOT VERIFIED。未重现历史红灯，原首败继续有效。候选与门禁保持原状。

新 G2、独立 QA、3A／3B、最终 G3／G4／G5、Ready、合并、关闭 Issue 继续 HOLD。18／19、快速离页、已知日历来源投稿返回 NOT VERIFIED，保留 A11Y-SR-1。原始时间、DOM 快照、签名及哈希存于仓外 pw-r8-evidence。

| 原始证据 | SHA-256 |
| --- | --- |
| overview.log | ed324a5a8ab8dcc78e436751da8997d45425793a66e4dbfabc2024327989df9a |
| overview.trace.jsonl | 7fdfb89b174e66b3aec2cd5691d51ce4dbb11f0fb9e049f6412060bf5b0887e9 |
| i18n-file.log | 18c1cf6b10f117aa2f701a3b737bb4b9c0238061d89c5a9a147e685bf2520ede |
| i18n-file.trace.jsonl | 7d065cc1877367d1f019e2c64a900a96e6fa91a8e0b0b0d72cb815617d8520d7 |
| synthetic.jsonl | 6cda18aed3b1216c1caeb1338a3d65bf6e0a6a56d6517c182268fd42c7b4cdd1 |
| npm-ci.log | ba5d25b66948c734cf47585b95e680abd6a801f9bd1acd5cbda02a06acb63178 |
| runtime/gpg-status.log | dbc14a94ece0db578773e3122fdb776bb194bc59d224eb6b6c10c33cd73d08d8 |
| runtime/sha256-verified.log | b541caaf457ec1321fe5e58c56da8b81d803655a6b131fc7db41835cc31a288c |
| runtime/valid-fingerprint.txt | 4e993987be6f3d31133b27febeb4ef29ff1896d5146d0bd8bfff3cbb9a07f7c9 |
| runtime-cleanup.log | 7eed39af7586bb6552a53749fb30cea668eddf11b6fd1b232c57af550b8821f8 |
