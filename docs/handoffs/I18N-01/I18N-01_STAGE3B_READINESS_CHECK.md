# I18N-01 · 阶段 3B 准备：Windows 只读检查

PM · 2027-01-02 · Task `I18N-01-3B-ENV` · [PWS-GOV-02](../../governance/PWS_FILE_BUS_WORKFLOW.md)

**依据 `DEC-33=A`：** 用户 2027-01-02 04:25:27 CET 原话“批准 DEC31–33 全部按推荐”。

**这不是 3B，也不是 QA 派单。** 只回答“这台电脑能不能做 3B、还缺什么”。结果不算 QA 证据，不改变第 18、19 行的 NOT VERIFIED。正式 3B 须由 PM 另写安排，再由用户单独批准。

## 1. 执行者与时机

- 由 Dot 在用户的 Windows 电脑上执行一次。不新开 Design、Execution 或 QA 窗口。
- 电脑目前离线。等它自然恢复后再做，不远程唤醒，不反复尝试。
- 仍离线时只回报“离线，未检查”。

## 2. 只允许的操作

运行 §4 的查询命令并读取输出。命令可逐条执行，某条失败就记“无法读取”和错误文字，不换成其他写入或提权的办法。

## 3. 不允许

- 安装、更新、卸载任何东西；修改设置、注册表、策略、环境变量或电源状态；申请管理员权限。
- 启动 Chrome、讲述人、NVDA、预览服务或 WSL；结束任何进程；执行 `wsl` 命令。
- 克隆、`npm ci`、构建、测试，或打开候选页面。
- 读取个人文件、下载目录、浏览器资料、历史、账户或凭据。不进入用户原有的项目工作目录。
- 在电脑或仓库中写文件。回报直接写在消息里。

## 4. 检查项与命令（PowerShell，均为查询）

**A. 系统与资源**

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption,Version,BuildNumber,OSArchitecture,TotalVisibleMemorySize,FreePhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors
Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | Select-Object DeviceID,Size,FreeSpace
Get-CimInstance Win32_VideoController | Select-Object Name,CurrentHorizontalResolution,CurrentVerticalResolution
(Get-ItemProperty 'HKCU:\Control Panel\Desktop\WindowMetrics').AppliedDPI
Get-UICulture; Get-Culture; Get-TimeZone
Get-Process -Name vmmem,vmmemWSL -ErrorAction SilentlyContinue | Select-Object Name,WorkingSet64
```

**B. Chrome 与访客模式**（不启动 Chrome）

```powershell
"$env:ProgramFiles\Google\Chrome\Application\chrome.exe","${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe","$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe" | Where-Object { Test-Path $_ } | ForEach-Object { (Get-Item $_).VersionInfo.ProductVersion }
'HKLM:\SOFTWARE\Policies\Google\Chrome','HKCU:\SOFTWARE\Policies\Google\Chrome' | ForEach-Object { Get-ItemProperty $_ -ErrorAction SilentlyContinue | Select-Object BrowserGuestModeEnabled,BrowserGuestModeEnforced }
```

没有输出策略值，或 `BrowserGuestModeEnabled` 为 1，表示没有策略禁止访客模式。为 0 表示被禁止。

**C. 构建环境**

```powershell
Get-Command node,npm,git -All -ErrorAction SilentlyContinue | Select-Object Name,Version,Source
node --version
npm --version
git --version
Get-NetTCPConnection -State Listen -LocalPort 4173,5173 -ErrorAction SilentlyContinue | Select-Object LocalAddress,LocalPort
Test-NetConnection registry.npmjs.org -Port 443 | Select-Object TcpTestSucceeded
Test-NetConnection github.com -Port 443 | Select-Object TcpTestSucceeded
```

**D. 读屏能力**（不启动读屏）

```powershell
Test-Path "$env:windir\System32\Narrator.exe"
Test-Path "$env:ProgramFiles\NVDA\nvda.exe"
Test-Path "${env:ProgramFiles(x86)}\NVDA\nvda.exe"
Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Speech_OneCore\Voices\Tokens' -ErrorAction SilentlyContinue | Select-Object PSChildName
Get-CimInstance Win32_SoundDevice | Select-Object Name,Status
```

语音列表用于确认有没有中文和英文语音。没有中文语音时，无法判断切换语言后的播报是否正确。

**E. Dot 自身能力**（只按已知情况说明，不做试验）

- 在这台电脑上能否打开并操作 Chrome 访客窗口、设定窗口尺寸、截图。
- 能否操作 Windows 原生的文件和文件夹选择器。
- 能否听到或取得读屏的实际播报。属性和截图不算。

## 5. 怎样算具备条件

| 项目 | 3B 需要 | 不满足时 |
| --- | --- | --- |
| Chrome | 已安装，访客模式未被策略禁止 | 3B 不能开始，呈用户决定 |
| 屏幕 | 按当前缩放，网页区域能否达到 1440 × 900 | 记录实际可用尺寸，由 PM 在 3B 安排中处理 |
| Node | 24.x，npm 与 Git 可用，能访问 `registry.npmjs.org` 和 GitHub | 不安装。PM 评估改用 3A 的 `dist`（附录 07 §9 允许，须逐文件与清单一致） |
| 端口 | 4173 空闲 | 记录占用，不结束进程 |
| 资源 | 可用内存与磁盘如实记录 | 不预设结论，由 PM 判断。曾因资源不足发生 STOP-01、STOP-03 |
| 读屏 | 有讲述人或 NVDA、中英文语音和音频设备，并有人能听到播报 | 第 19 行保持 NOT VERIFIED，不阻止第 18 行 |

Dot 只报事实，不判定“3B 通过”或“可以开始”。

## 6. 回报

在消息中按 A 至 E 列出，不写文件，不写总线：

1. 检查的起止时间（CET），电脑是否在线。
2. 每项的实际输出，或“无法读取”与原因。
3. 是否有任何超出 §2 的操作。
4. 隐去用户名、计算机名、序列号和含用户名的路径。

PM 收到后只把判断 3B 条件所需的结论写入仓库，不公开硬件细节。

## 7. 之后

PM 据此写出 3B 安排：环境与构建方式、哪些步骤由窗口操作（`[HOST-AGENT]`）、哪些需要用户动手或聆听（`[HOST-OPERATOR]`）、预计时间。**由用户确定时间并单独批准后，才发布正式 QA 单。**

固定候选 `94da9cda913b1f66941adf2464fd6c12a5009c50`，tree `d772ab606095ce7c361d2c4922b9da2baabaef1c`。3B 的内容以 [QA 附录 07 §9](QA_PLAN_ADDENDUM_07.md) 为准。

3B、最终 G3 / G4 / G5、候选变更、Ready、合并、关闭 Issue #21、REQ-006 至 REQ-008、B2B、Module 010、B3 均 HOLD。
