type Part=(text:string)=>string

const domains:Record<string,string>={
  experiments:'实验',literature:'文献',planning:'项目计划',resources:'资料','resume-contexts':'继续记录',
  'study-courses':'课程学习',submissions:'投稿',tasks:'任务','time-entries':'计时记录','timer-sessions':'计时器',
}
const store=(name:string)=>`“${domains[name]??name}”数据`
const storeActions:Record<string,string>={read:'读取',initialize:'初始化',save:'保存'}

/**
 * Service messages with variable parts, from specific to general. Exact messages live in the dictionaries.
 * `part` translates a field name or the reason inside the message.
 */
export const patterns:ReadonlyArray<readonly [RegExp,(match:RegExpExecArray,part:Part)=>string]>=[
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
  [/^Unable to (read|initialize|save) ([a-z-]+): (.+)$/s,(m,part)=>`无法${storeActions[m[1]]}${store(m[2])}：${part(m[3])}`],
  [/^Unable to back up ([a-z-]+) before (?:schema migration|seed merge): (.+)$/s,(m,part)=>`更新${store(m[1])}前无法备份：${part(m[2])}`],
  [/^Unable to commit ([a-z-]+) migration: (.+)$/s,(m,part)=>`无法保存${store(m[1])}的更新：${part(m[2])}`],
  [/^Unable to (?:migrate ([a-z-]+) schema|merge ([a-z-]+) seed)$/,m=>`无法更新${store(m[1]??m[2])}`],
  [/^([a-z-]+) data uses unsupported (?:schema|seed) version (.+)$/,m=>`${store(m[1])}来自更新的版本（${m[2]}），当前版本无法读取`],
  [/^ZIP preflight failed: (.+)$/s,(m,part)=>`ZIP 预检未通过：${part(m[1])}`],
  [/The user aborted a request\.$/,()=>'已取消选择。'],
  [/^(.+) cannot be negative$/,(m,part)=>`${part(m[1])}不能为负数`],
  [/^(.+) must be a positive number$/,(m,part)=>`${part(m[1])}必须是正数`],
  [/^(.+) is invalid$/,(m,part)=>`${part(m[1])}无效`],
]
