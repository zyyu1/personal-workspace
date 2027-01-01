import { t, td, tm, tx, formatDate, formatTime } from '../i18n'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, ExternalLink } from 'lucide-react'
import { useLocation, useNavigate, useNavigationType, type Location } from 'react-router-dom'
import { GlobalCalendarService, type CalendarItem } from '../services/globalCalendarService'
import { StudyCourseService } from '../features/study/services/studyCourseService'
import { deadlineTitle } from '../features/research/submissions/services/deadlineTime'

const monthValue=(date:Date)=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`
const shiftMonth=(value:string,delta:number)=>{const [year,month]=value.split('-').map(Number),date=new Date(year,month-1+delta,1);return monthValue(date)}
const sourceLabel=(item:CalendarItem)=>item.sourceType.split('-').map(word=>word[0].toUpperCase()+word.slice(1)).join(' ')

type CalendarSource = CalendarItem['sourceType'] | 'all'
const researchProject = 'adaptive-agents'
const opportunityPath = /^\/research\/venues\/([a-z0-9-]+)\/opportunities\/([a-z0-9-]+)$/

type CalendarTransfer = {
  id: string
  source: Pick<Location, 'pathname' | 'key' | 'search' | 'hash'>
  month: string
  projectId: string
  filter: CalendarSource
  itemId: string
  target: string
  binding?: { key: string }
  returning?: boolean
}

// The source and destination are lazy routes in the same tab. History state carries only a proof
// identifier, while the state needed by the previous entry stays here for the lifetime of the visit.
let transfer: CalendarTransfer | undefined

export function bindCalendarOpportunity(location: Location, action: string, opportunityId?: string) {
  const entry = transfer
  if (!entry || entry.returning || action !== 'PUSH' || location.state?.calendarOpportunity !== entry.id ||
      location.pathname !== entry.target || opportunityPath.exec(entry.target)?.[2] !== opportunityId ||
      location.search || location.hash || (entry.binding && entry.binding.key !== location.key)) return
  const binding = { key: location.key }
  entry.binding = binding
  return {
    requestReturn() {
      if (transfer !== entry || entry.binding !== binding) return
      if (entry.returning) return 'pending'
      entry.returning = true
      return 'return'
    },
    release() {
      // A synchronous StrictMode setup may bind this same entry again.
      queueMicrotask(() => {
        if (transfer === entry && entry.binding === binding && !entry.returning) transfer = undefined
      })
    },
  }
}

function returningToCalendar(location: Location, action: string) {
  const entry = transfer
  const source = entry?.source
  return entry?.returning && action === 'POP' && source?.pathname === '/calendar' &&
    location.pathname === source.pathname && location.key === source.key &&
    location.search === source.search && location.hash === source.hash ? entry : undefined
}

export function GlobalCalendarPage(){
  const navigate = useNavigate()
  const location = useLocation()
  const action = useNavigationType()
  const [restored] = useState(() => returningToCalendar(location, action))
  const [month, setMonth] = useState(() => restored?.month ?? monthValue(new Date()))
  const [source, setSource] = useState<CalendarSource>(restored?.filter ?? 'all')
  const [selectedProject, setProjectId] = useState(restored?.projectId ?? researchProject)
  const [studyProjects, setStudyProjects] = useState<Array<{id:string;label:string}>>()
  const [result, setResult] = useState<{projectId: string; source: CalendarSource; items?: CalendarItem[]; error?: string}>()
  const pending = useRef(restored)
  const heading = useRef<HTMLHeadingElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const projectMissing = studyProjects !== undefined && selectedProject !== researchProject &&
    !studyProjects.some(project => project.id === selectedProject)
  const projectId = projectMissing ? researchProject : selectedProject
  const readyToQuery = selectedProject === researchProject || studyProjects !== undefined

  useEffect(() => {
    let current = true
    void StudyCourseService.listOfferings().then(rows => {
      if (current) setStudyProjects(rows.map(row => ({id:row.offering.id,label:row.course.title + ' · ' + row.offering.term})))
    }).catch(() => { if (current) setStudyProjects([]) })
    return () => { current = false }
  }, [])

  useEffect(() => {
    if (!readyToQuery) return
    let current = true
    void GlobalCalendarService.query({projectId,sourceType:source}).then(items => {
      if (current) setResult({projectId,source,items})
    }).catch(reason => {
      if (current) setResult({projectId,source,error:reason instanceof Error ? reason.message : 'Calendar query failed'})
    })
    return () => { current = false }
  }, [projectId,source,readyToQuery])

  const settled = result?.projectId === projectId && result.source === source ? result : undefined
  const items = settled?.items
  const error = settled?.error
  const visible = useMemo(() => items?.filter(item => item.date.startsWith(month)) ?? [], [items,month])

  useLayoutEffect(() => {
    if (transfer?.source.key === location.key) transfer = undefined
    if (!pending.current || settled) return
    const cancel = () => { pending.current = undefined }
    document.addEventListener('focusin', cancel, {once:true})
    return () => document.removeEventListener('focusin', cancel)
  }, [location.key,settled])

  useLayoutEffect(() => {
    const entry = pending.current
    if (!entry) return
    if (location.key !== entry.source.key || location.search !== entry.source.search || location.hash !== entry.source.hash ||
        month !== entry.month || source !== entry.filter || selectedProject !== entry.projectId) {
      pending.current = undefined
      return
    }
    if (!settled) return
    pending.current = undefined
    if (document.activeElement !== document.body ||
        document.querySelector('.inspector-shell, .modal-backdrop, [aria-modal="true"]')) return
    const button = opener.current
    const available = !projectMissing && button?.isConnected && !button.disabled &&
      (button.checkVisibility?.({ visibilityProperty:true }) ?? true)
    if (available) button.focus()
    else heading.current?.focus()
  }, [location.key, location.search, location.hash, month, source, selectedProject, projectMissing, settled])

  const open = (item: CalendarItem) => {
    pending.current = undefined
    transfer = undefined
    if (location.pathname === '/calendar' && item.sourceType === 'submission-deadline' &&
        item.projectId === projectId && opportunityPath.test(item.route)) {
      const { pathname, key, search, hash } = location
      transfer = {id:crypto.randomUUID(), source:{pathname,key,search,hash}, month, projectId,
        filter:source, itemId:item.id, target:item.route}
      navigate(item.route, {state:{calendarOpportunity:transfer.id}})
    } else navigate(item.route)
  }
  return <div className="calendar-page"><header className="global-library-header"><div><span className="eyebrow">{t('Shared query view')}</span><h1 ref={heading} tabIndex={-1}>{t('Global calendar')}</h1><p>{t('Deadlines, fixed events, planned sessions and day-only tasks retain their canonical ownership.')}</p></div><span className="tag">{t('Local device')}</span></header>
    <div className="calendar-toolbar"><div className="calendar-month"><button aria-label={t('Previous month')} onClick={()=>{pending.current=undefined;setMonth(value=>shiftMonth(value,-1))}}><ChevronLeft/></button><strong>{formatDate(`${month}-02T12:00:00`,{month:'long',year:'numeric'})}</strong><button aria-label={t('Next month')} onClick={()=>{pending.current=undefined;setMonth(value=>shiftMonth(value,1))}}><ChevronRight/></button></div><label>{t('Project')}<select aria-label={t('Calendar project')} value={projectId} onChange={event=>{pending.current=undefined;setProjectId(event.target.value)}}><option value="adaptive-agents">Adaptive Research Agents</option>{studyProjects?.map(row=><option value={row.id} key={row.id}>{row.label}</option>)}</select></label><label>{t('Source')}<select aria-label={t('Calendar source')} value={source} onChange={event=>{pending.current=undefined;setSource(event.target.value as typeof source)}}><option value="all">{t('All sources')}</option><option value="planned-session">{t('Planned sessions')}</option><option value="daily-task-assignment">{t('Daily tasks')}</option><option value="task-due-date">{t('Task deadlines')}</option><option value="fixed-event">{t('Fixed events')}</option><option value="submission-deadline">{t('Submission deadlines')}</option><option value="assessment-deadline">{t('Assessment deadlines')}</option><option value="exam-milestone">{t('Exam registration & milestones')}</option></select></label></div>
    {error?<div className="library-state error"><h2>{t('Calendar unavailable')}</h2><p>{tm(error)}</p></div>:!items?<div className="planning-loading" aria-label={t('Loading global calendar')}><span/><span/><span/></div>:visible.length?<div className="calendar-agenda">{visible.map(item=><article className={`calendar-item ${item.kind}`} key={item.id}><div className="calendar-date"><strong>{formatDate(`${item.date}T12:00:00`,{day:'2-digit'})}</strong><span>{formatDate(`${item.date}T12:00:00`,{weekday:'short'})}</span></div><div><span className="eyebrow">{td(sourceLabel(item))}</span><h3>{item.sourceType==='exam-milestone'?item.title.split(' · ').map((part,index)=>index?part:tx(part)).join(' · '):item.sourceType==='submission-deadline'?deadlineTitle(item.title):item.title}</h3><p>{item.start&&item.end?<><Clock3/> {formatTime(item.start,{hour:'2-digit',minute:'2-digit'})}–{formatTime(item.end,{hour:'2-digit',minute:'2-digit'})}</>:item.kind==='daily-task-assignment'?t('Day assignment · no time inferred'):item.precision!=='exact'?t('Date shown without invented time'):t('Fixed time')}</p>{(item.sourceType==='submission-deadline'||item.sourceType==='assessment-deadline'||item.sourceType==='exam-milestone')&&<small>{item.originalLocal?t('Original: {value} · ',{value:item.originalLocal}):''}{item.timezone??t('Timezone missing')} · {item.verification?td(item.verification):t('Unverified')} · {td(item.precision??'')}{item.start?t(' · times shown in your local zone'):''}</small>}{item.reviewNeeded&&<p className="calendar-review-warning" role="note"><strong>{item.verification==='user-confirmed'?t('Previously confirmed'):t('Previously verified')} · {t('Reconfirmation needed')}</strong> {t('A newer tentative exam date exists')}{item.pendingProposal?` (${item.pendingProposal.split(' · ').map(part=>tx(part)).join(' · ')})`:''}{t('. Check both dates in Exams.')}</p>}</div><button className="secondary-button" data-calendar-item={item.id} ref={item.id===restored?.itemId ? opener : undefined} onClick={()=>open(item)}>{t('Open original')} <ExternalLink/></button></article>)}</div>:<div className="empty-state"><CalendarDays/><h2>{t('No items in this month')}</h2><p>{t('Change the month or source filter. No calendar records are fabricated.')}</p></div>}
  </div>
}
