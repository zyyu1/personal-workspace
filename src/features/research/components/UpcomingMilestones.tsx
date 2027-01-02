import { t, td } from '../../../i18n'
import { CalendarClock, ShieldCheck, ShieldQuestion } from 'lucide-react'
import type { ProjectMilestone } from '../types'
import { SectionCard } from './SectionCard'
import { deadlineTitle } from '../submissions/services/deadlineTime'
export function UpcomingMilestones({ milestones }: { milestones: ProjectMilestone[] }) {
  return <SectionCard title={t('Upcoming milestones')} eyebrow={t('Deadlines & checkpoints')}>
    {milestones.length ? <div className="milestone-list">{milestones.map(m => <div className="milestone-row" key={m.id}><span className="milestone-icon"><CalendarClock size={17}/></span><div><strong>{m.kind === 'submission' ? deadlineTitle(m.title) : m.title}</strong><small>{m.date ?? t('Date not verified')}{m.timezone ? ` · ${m.timezone}` : ''} · {td(m.kind)}</small></div><span className={`verification ${m.verification}`}>{m.verification === 'verified' ? <ShieldCheck size={14}/> : <ShieldQuestion size={14}/>} {td(m.verification)}</span></div>)}</div> : <div className="empty-state compact"><h3>{t('No upcoming milestones')}</h3><p>{t('Add internal checkpoints or a source-verified venue deadline.')}</p></div>}
  </SectionCard>
}
