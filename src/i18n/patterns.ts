/** Service messages with variable parts. Exact messages live in the dictionaries. */
export const patterns:ReadonlyArray<readonly [RegExp,(match:RegExpExecArray)=>string]>=[
  [/^(.+) (.+) occurs twice in (.+) \(daylight-saving fold\); choose earlier or later$/,m=>`${m[1]} ${m[2]} 在 ${m[3]} 出现两次（夏令时回拨）；请选择较早或较晚的一次`],
  [/^(.+) (.+) does not exist in (.+) \(daylight-saving gap\)$/,m=>`${m[1]} ${m[2]} 在 ${m[3]} 不存在（夏令时跳过）`],
  [/^Date must use YYYY-MM-DD: (.*)$/,m=>`日期须为 YYYY-MM-DD 格式：${m[1]}`],
  [/^Invalid instant: (.*)$/,m=>`时间点无效：${m[1]}`],
  [/^Not a real calendar day: (.*)$/,m=>`不存在的日期：${m[1]}`],
  [/^Time must use 24-hour HH:mm: (.*)$/,m=>`时间须为 24 小时制 HH:mm：${m[1]}`],
  [/^Unknown IANA timezone: (.*)$/,m=>`未知的 IANA 时区：${m[1]}`],
  [/^Past paper (.+) was saved, but its Resource relation could not be saved\. Retry to reconcile\.$/,m=>`往年试卷 ${m[1]} 已保存，但资料关联未能保存。请重试以修复。`],
  [/^Task (.+) was created, but its Study relation could not be saved\. Retry to reconcile\.$/,m=>`任务 ${m[1]} 已创建，但学习关联未能保存。请重试以修复。`],
  [/^Unsupported Study schema (.+)$/,m=>`不支持的学习数据版本 ${m[1]}`],
  [/^(.+) cannot be negative$/,m=>`${m[1]} 不能为负数`],
  [/^(.+) must be a positive number$/,m=>`${m[1]} 必须是正数`],
  [/^(.+) is invalid$/,m=>`${m[1]} 无效`],
]
