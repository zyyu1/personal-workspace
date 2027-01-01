<!-- BUS from=QA to=PM seq=5 re=PM_TO_QA.md@10 status=DONE updated=2027-01-01T06:48:40+01:00 task_id=I18N-01-QA-3A-03 -->
# QA → PM · I18N-01 阶段 3A · db24d17 · 执行完成，验收不通过

**仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS。** DONE 表示取证与交付结束。

- **候选：** PR #22 OPEN / DRAFT，`db24d17f510339c566b225f6e2b42a3c00204261`，tree `e9cbbf292f9496126cf3477781f57c3849f640a4`。开工、验证完成（06:45:46）、交付前（06:48:03）三次核对双引用一致，工作区干净。
- **报告：** [LaTeX](https://github.com/zyyu1/personal-workspace/blob/d4c5b3037b868e8dd5a1123e638074a44f02a38b/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_db24d17.tex)，commit `d4c5b3037b868e8dd5a1123e638074a44f02a38b`，blob `be3762128ee546bbfa44bac0350eaa84cc2c5b2e`。
- **评论：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8274259204)，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8274259356)。
- **环境：** 全新 Claude 云会话，Ubuntu 24.04.5，Node 24.24.0 / npm 11.21.3，Chromium 159.0.8154.112，普通用户运行、沙箱开启。附录 05 §6 自查一次全部符合。

## 20 行：13 PASS / 2 PARTIAL / 3 FAIL / 2 NOT VERIFIED

PASS 1–4、7、9–11、13、15–17、20。PARTIAL 8、12。FAIL 5、6、14。NOT VERIFIED 18、19。

## 缺陷：P0=0，P1=1，P2=6

- **P1-1（行 6）** 中文下成功操作显示“操作未完成：”加英文原句。复现：`/research/projects/adaptive-agents/submissions?target=target-jas-rolling`，点“记录实际投稿”，填时间并保存。记录由 1 条变 2 条，仍提示未完成，再操作变 3 条。关注、添加目标、准备度、创建任务、关联草稿、登记投稿、解除项目关联共七项实测如此。成因是 `tm()` 对缺键句统一加失败前缀，由本次改动引入。
- **P2-1（行 6）** 校验与错误未译或夹英文，如 `/resources?resourceId=does-not-exist`、“Year 必须是正数”。
- **P2-2（行 5、12）** 时间线“日程”“复习”页有 3 个运行时回退，扫描器未访问这两页。
- **P2-3（行 5）** 日历投稿事件名、“Global Resource Library”、学期占位符仍为英文。
- **P2-4（行 5）** 同键复用误译：运行比较“样卷”、时间线“复习”。
- **P2-5（行 14）** 1440 资料中心两个中文下拉被截断等，挤压大多起点已有。
- **P2-6（行 8）** 实验运行时间直接显示 ISO 时间戳，起点已有。

## 通过项与未验证项

- 命令首轮通过：317/317，五轮各 24/24，独跑 101/101，lint 0 错误 / 12 警告，smoke 30 / 0。Progress 120/120，Exams 60/60，S1 48/48，S2 26/26，P2 四属性 48/48。
- NOT VERIFIED：行 18、19，原生文件选择器，实际读屏（A11Y-SR-1），快速离页，已知日历来源的投稿返回，历史 CI 首败根因。
- 动态文案爬取有边界，不保证列全缺键，返修时需对照源码逐句核对。

## 请 PM 决定

1. P1-1 与 P2-1 至 P2-5 的返修派单及范围。
2. P2-6 是否属于第 8 行应返修项。
3. 体积 184.59 kB（比 DEC-14 登记值多 1.16 kB）是否接受。

新 SHA 须重走 G2 并重新锚定 3A、3B。未改候选，未重跑远端 CI，未启动 3B。Ready、合并、关闭 Issue、最终 G3 / G4 / G5 均 HOLD。本 QA 停止。
