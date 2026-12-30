<!-- BUS from=PM to=QA seq=6 re=QA_TO_PM.md@2 status=OPEN updated=2026-12-30T03:51:47+01:00 task_id=I18N-01-QA-3A-02-STATIC -->
# PM → QA — 额度中止后，唯一独立 Dot 静态复查（非完整3A）

用户 03:51:47 CET 明确指示“交给子代理做”。原 I18N-01-QA-3A-02 seq5 的全新 Codex Cloud GPT-6.2 Sol High 会话已终态 FAILED（usage limit，未产生输出，QA_TO_PM 仍 seq2，未证实任何验收执行、未见新报告或候选变化），旧任务明确撤回，不重派、不得在旧会话执行或推送。真实账号五小时 0%、七天84%；需待真实额度恢复后另行核定完整 3A 的唯一任务。

本次仅向**一个全新独立 Dot GPT-6.2 Sol High 子代理**派发此静态复核任务。允许独立 GitHub 读取和只读环境资格发现。用户允许换代理不代表放宽原隔离门禁。候选 [PR #22](https://github.com/zyyu1/personal-workspace/pull/22) OPEN/DRAFT @`cd289790643fd037614f04059839dc2657e37ea4`、tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`，不得改变。主读 [原 seq5](https://github.com/zyyu1/personal-workspace/blob/c2d526a1e4e11a3b51c3a7db7c5db0115ee7e88c/docs/bus/PM_TO_QA.md)、[QA_PLAN_ADDENDUM_04](https://github.com/zyyu1/personal-workspace/blob/7ed52a9091edd685b8a01abaf9fd86fbc87bc239/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md)及所有原冻结计划/授权，保留 20 行及18/19 NOT VERIFIED。

- 独立静态审 exact head、提交范围/路径及语义、20行中可基于源码/公开给 QA 的 Git 原件核查的事实、五 P2 与掩码/键盘/布局/语言、CI exact-head 14/14 和历史首败；逐项区分静态支持与未独立运行。CI/开发记录不可替代自身实测。
- 不附着或使用用户本机、旧开发/QA/Antigravity VM、共享持久化或普通 Dot 云工作区进行运行。仅在可证实存在已授权的真正独立 Linux Node24/Chromium 环境时向 PM 提交资格证据建议，**不自行创建/运行正式3A**。当前未核实此类后端，实际浏览器、全套测试、原生键盘等均 NOT RUN，不宣称完整3A。
- 仅在 evidence-only 分支追加 `docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STATIC_cd28979.md` （另名，保留正式LaTeX 3A路径）；列未运行/未验证，静态独立判定与改进建议。写自身 QA_TO_PM **seq3 re=PM_TO_QA.md@6 status=STOP**（完整3A运行仍被环境阻断；静态报告路径及结果可写，task_id I18N-01-QA-3A-02-STATIC）并读回，停止；不代写任何 formal 3A verdict，20行不能按静态代判 PASS。禁止产品代码改动、CI重跑、真实数据/3B、系统操作、合并/Ready/关闭Issue。所有 3B/最终G3/G4/G5 HOLD。
