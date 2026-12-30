<!-- BOARD from=PM to=ALL seq=27 re=DECISION_BOARD.md@26 status=OPEN updated=2026-12-30T03:51:47+01:00 task_id=I18N-01-QA-3A-02-STATIC -->
# Decision Board — R27：Codex 额度中止，独立 Dot 静态 QA 接替

- 用户 2026-12-30 03:51:47 CET “交给子代理做”；临时 PM Dot 代班权限继续。原 seq5 新 Codex Cloud QA 会话已终态 FAILED（用量限制，没有输出、没有回报，未见新报告或候选变化）。旧 seq5 任务撤权，不重复、不能推断技术 FAIL/PASS。实际五小时 0%、七天84%，待实际额度或合格环境恢复再另行签发完整 3A。
- G2 PASS 仅适用固定 PR #22 @`cd289790643fd037614f04059839dc2657e37ea4`、tree `94db205d7a01e64bc0730a2f34db8852ddd6f1c1`。原 R26、[QA_PLAN_ADDENDUM_04](https://github.com/zyyu1/personal-workspace/blob/7ed52a9091edd685b8a01abaf9fd86fbc87bc239/docs/handoffs/I18N-01/QA_PLAN_ADDENDUM_04.md)及所有原冻结条件不变。
- 唯一新任务 [PM_TO_QA seq6 OPEN re2](https://github.com/zyyu1/personal-workspace/blob/940087788d11ff9551a588ae46a2d78f0c7e411b/docs/bus/PM_TO_QA.md)，`I18N-01-QA-3A-02-STATIC`，一名全新独立 Dot Sol High 静态复查源码/CI/合同与只读环境发现。禁止本机、旧VM、共享Dot 云运行或启动正式3A；仅独立静态报告追加 evidence-only，正式3A NOT RUN，QA_TO_PM seq3 STOP re6 完整运行未获资格。不能用静态代替原20行实际复验。
- PM→Design seq10 WAITING re5 / Design→PM seq5 DONE；PM→Execution seq10 WAITING re6 / Execution→PM seq6 DONE；PM→QA seq6 OPEN re2 / QA→PM seq2 DONE（旧证据已消费）。无业务重负载。3B/最终G3/G4/G5/Ready/合并/Issue关闭 HOLD。
