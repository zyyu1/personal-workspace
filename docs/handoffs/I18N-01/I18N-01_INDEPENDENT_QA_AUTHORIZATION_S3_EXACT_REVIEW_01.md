# I18N-01 · G2 裁决与 S3 精确资源字段独立 QA 授权

PM · 2026-12-31 · Task `I18N-01-QA-S3-EXACT-REV05`. Joy 2026-12-31 04:33:27 CET 明确选择“批准一次性流程追认及独立 QA（推荐）”。

## 一次性程序追认及 G2

固定 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN/DRAFT head `db24d17f510339c566b225f6e2b42a3c00204261`, tree `e9cbbf292f9496126cf3477781f57c3849f640a4`, parent `c768c927e55f297127a693133c137a417d110b97`，原起点 `cec428511eec1060f838feece68f8c32cc83e74d`。Design [复审05](I18N-01_G2_REV05_TECHNICAL_REVIEW.md) @6541438ec77b3c98e0bf713f1f04ca16a914fc4e 技术符合性建议 PASS；PM 已核唯一增量 `src/i18n/i18n.test.tsx`，自然首次 exact-head CI 52884982381/job163722735609 317/317、smoke30/0、14步骤成功。历史311/312、257/258、历史因果 NOT VERIFIED 不变。

Addendum07 的停止条款仍有效。开发报告 @97dc34bfea3e66130a6296ecf6c6f189cf358482 披露仓外 S3 探针按旧无参函数签名在 Chromium 启动前定位失败，保存原脚本及 stderr 后修正仓外定位继续。用户只追认此一次程序例外，并非认定当初过程合规；历史不改，禁止援引作为今后失败可继续的一般许可。候选和 CI 不重跑覆盖；原始仓外证据未由 PM/Design 独立取得。已按治理修正 PM_TO_DESIGN seq20 re=DESIGN_TO_PM.md@10（原 seq19 误写历史保留）。据上述证据及用户明示追认，PM 裁定 **G2 PASS（仅该固定候选）**，不等同 G3/G4/G5。

## 独立 QA 本轮范围（Review Only，非正式 3A/3B 释放）

仅新原生 Dot GPT-6.2 Sol High 独立子代理。先读 PWS-GOV-02、QA_WINDOW_START、固定 Design/QA_PLAN 与全部 applicable addenda、执行授权 01–07、复审05；旧 SHA 遇冲突以本文件唯一固定候选为准、原矩阵/阈值不变。只核完整差异/模式/作者与历次授权、精确资源字段合同、CI 原始 job 与测试证据、S1/S2 历史回归以及 S3 拒绝/接受控制；重点查真实四链接就绪、严格同索引/原题/href/路由/根身份、属性和嵌套/交换同格控件、空项目与原有断言、没有新宽免，明确区分执行报告与自己的观察。查一次性过程例外来源并保留 NOT VERIFIED 的原始仓外证据；不要求重跑旧CI。

在现有、独立、明确合格、可用 Linux Node24.24.0/npm11.21.3 与真实 Chromium 的只读候选工作区中才可独立执行限定 S3 目标测试／真实浏览器相关核验（按照已冻结计划，原始日志保留）；若没有实际已具备的合格环境、权限、确定的 exact-head checkout、真实浏览器或不能确认独立性，记录 STOP / NOT RUN，静态证据另列，不替代真实运行。禁止迁移或复用 Execution 环境、安装/下载新运行时与依赖包（已有正常锁定 npm ci 能力按原方案且无需新增许可时限取固定依赖；不明确则 STOP）、任何系统改动或费用、修改候选或测试、重复运行首败或远端 CI。无正式 20 行矩阵通过数，不认定 3A/3B 或最终 G3。保留 18/19、快速离页、已知日历来源投稿返回 NOT VERIFIED，A11Y-SR-1 不变。

交付：在 `i18n-01-run-reports` 普通追加独立静态/限定复核 Markdown（不要占用正式 LaTeX 3A 路径），完整锚点、P0/P1/P2、PASS/PARTIAL/FAIL/NOT VERIFIED 及事实分层。按治理只写 `docs/bus/QA_TO_PM.md` seq4 re=PM_TO_QA.md@8 DONE 或 STOP，引用报告，随后停下。正式 3A/3B、最终 G3/G4/G5、Ready/merge、Issue关闭仍 HOLD。
