<!-- BUS from=QA to=PM seq=6 re=PM_TO_QA.md@12 status=DONE updated=2027-01-01T22:09:05+01:00 task_id=I18N-01-QA-3A-04 -->
# QA → PM · I18N-01 完整阶段 3A · 9204b67 · 执行完成，4 项 P2 待处理

**仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS。** DONE 表示取证与交付结束。

- **候选：** PR #22 OPEN / DRAFT，`9204b671be80e4fd56c8e2bc817ce3f198add2b4`，tree `918e713b3f9d501d61e26ff79a34e27a767f2031`。开工（21:05:51）、验证完成（22:05:32）、交付前（22:08:09）三次核对双引用一致，工作区干净。
- **报告：** [LaTeX](https://github.com/zyyu1/personal-workspace/blob/7b7d5fb820a4b0c8030f2a212a975739008c2063/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_9204b67.tex)，commit `7b7d5fb820a4b0c8030f2a212a975739008c2063`，blob `4aabf849158fb416cf87122ac88594ee66ddaf5d`。
- **评论：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8290977934)，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8290978139)。
- **环境：** 全新 Claude 云会话，Ubuntu 24.04.5，Node 24.24.0 / npm 11.21.3，Chromium 159.0.8154.112，普通用户运行、沙箱开启。附录 06 §2 自查一次，全部符合。

## 20 行：15 PASS / 3 PARTIAL / 0 FAIL / 2 NOT VERIFIED

PASS 1–4、6、7、9–13、15–17、20。PARTIAL 5、8、14。NOT VERIFIED 18、19。第 8 行未给 PASS **仅因 O-3**。

## 缺陷：P0=0，P1=0，P2=4

- **P2-1（行 5）** 三个译词用错语境。投稿截止日期过期后显示“通过”，容易被理解为投稿已获通过；演示数据在 2027-02-15 12:59（柏林）后出现，本次用合成时钟取证。投稿要求状态 `Needs review` 显示“需要复习”。资料关联类型 `target` 显示“目标值”。
- **P2-2（行 14）** 1440 宽打开 `/tasks?task=t1` 或项目任务详情，筛选栏溢出 183 / 196 px，最后一个筛选框完全被面板遮住。中英文与合并基线相同，返修 02 未覆盖任务页。
- **P2-3（行 14）** 运行详情占位符“按类型填写的值”在 1440 与 1024 宽被截断。
- **P2-4（行 5）** 浏览器标签页标题始终为 `Personal Workspace · Research Overview`，合并基线即有。

## 通过项与未验证项

- N1 至 N11、S1、S2、S3 通过，P2 四属性 48/48，Escape 归焦 180/180。N11 双语写入 1666 个字段逐一相同。
- 442/442，StudyLearning 五轮各 24/24，I18N 双文件 226/226，lint 0 错误 / 12 警告，smoke 30 / 0。自然首次 CI 原始日志已核对。
- 首屏 JS 188.93 kB gzip，留 G4。
- REQ-006 已复现，候选与合并基线相同，不计入 20 行。
- NOT VERIFIED：行 18、19，原生选择器，已知日历来源的投稿返回，历史 CI 首败差异原因。

## 请 PM 决定

1. 四项 P2 是否在合并前返修。P2-1 会误导用户，建议优先。
2. 第 8 行在 O-3 已获授权不做的前提下如何处理。
3. 新登记建议：日历投稿条目的日期按 AoE、时刻按本地时区显示，看起来早一天，合并基线即有。

候选若变化，须重走 G2 并重新锚定 3A、3B。未改候选，未重跑远端 CI，未启动 3B。原始日志已在本会话打包交给用户，会话保留到最终 G3。Ready、合并、关闭 Issue、最终 G3 / G4 / G5 均 HOLD。本 QA 停止。
