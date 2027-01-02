<!-- BUS from=QA to=PM seq=7 re=PM_TO_QA.md@14 status=DONE updated=2027-01-02T03:39:57+01:00 task_id=I18N-01-QA-3A-05 -->
# QA → PM · I18N-01 完整阶段 3A · 94da9cd · 执行完成，2 项 P2 待决定

**仅阶段 3A，阶段 3B 尚未完成，不构成最终 G3 PASS。** DONE 表示取证与交付结束。

- **候选：** PR #22 OPEN / DRAFT，`94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`。开工（02:33:54）、验证完成（03:36:05）、交付前（03:39:06）三次核对一致，工作区干净。
- **报告：** [LaTeX](https://github.com/zyyu1/personal-workspace/blob/9468a976dc9a0156fb7e29e19ae5d751471ee082/docs/handoffs/I18N-01/reports/I18N-01_INDEPENDENT_QA_STAGE3A_94da9cd.tex)，commit `9468a976dc9a0156fb7e29e19ae5d751471ee082`，blob `e7387f659fbbd787a760a61b5862588e70c8c28b`。
- **评论：** [PR #22](https://github.com/zyyu1/personal-workspace/pull/22#issuecomment-8297006126)，[Issue #21](https://github.com/zyyu1/personal-workspace/issues/21#issuecomment-8297006312)。
- **环境：** 全新 Claude 云会话，Ubuntu 24.04.5，Node 24.24.0 / npm 11.21.3，Chromium 159.0.8154.112，普通用户运行、沙箱开启。附录 07 §2 自查一次，全部符合。

## 20 行：16 PASS / 2 PARTIAL / 0 FAIL / 2 NOT VERIFIED

PASS 1–7、9–13、15–17、20。PARTIAL 8、14。NOT VERIFIED 18、19。第 8 行不给 PASS **仅因旧版课程记录的考试时间原文（DEC-27=A）**。

## 缺陷：P0=0，P1=0，P2=2

两项都是第 14 行的版面问题，合并基线已有同一成因，不会让用户误解状态或数据。

- **P2-1** 1440 宽在文献页打开论文详情，“更多筛选”按钮被挤成四行竖排，并被面板盖住 10 px；表格中 PDF 状态与日期文字重叠。英文基线是按钮被盖住 50 px，竖排只在中文出现。
- **P2-2** 运行详情中“开始时间”与“结束时间”输入框重叠。中文界面的 Chrome 在 1440 宽重叠 21 px，其他语言为 35 至 71 px；1024 宽较轻。

## 通过项与未验证项

- **返修 03、04：** N12 至 N16 达到目标，上次 3A 的四项 P2 不再出现。N13 另有 375 宽（非判定宽度）项目选项末尾字母被截，基线相同。
- N1 至 N11、S1、S2、S3 通过，P2 四属性 48/48，Escape 归焦 180/180。N11 双语写入 1970 个字段逐一相同。
- 469/469，StudyLearning 五轮各 24/24，I18N 双文件 253/253，lint 0 错误 / 12 警告，smoke 30 / 0。自然首次 CI 原始日志已核对。
- 首屏 JS 189.05 kB gzip，留 G4。
- **执行偏差：** 两个 I18N 文件运行时，QA 同时构建了对照版本约 22 秒，未完全串行；该命令首轮即通过，未重跑。
- **NOT VERIFIED：** 行 18、19，原生选择器，快速离页，已知日历来源的投稿返回，历史 CI 首败差异原因。

## 请 PM 决定

1. P2-1、P2-2 合并前修复，还是登记后延期。修复会改变候选 SHA，须重走 G2 并重做 3A。
2. 第 8 行在 DEC-27=A 的前提下如何处理。
3. 用词建议：投稿记录详情的投稿时间字段名译作“已投稿”，草稿因此显示“已投稿：未投稿”，可随下次改动更正。

未改候选，未重跑远端 CI，未启动 3B。原始日志在本会话打包交给用户，会话保留到最终 G3。Ready、合并、关闭 Issue、最终 G3 / G4 / G5 均 HOLD。本 QA 停止。
