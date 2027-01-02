import { formatDate, t } from '../../../i18n'
import { BarChart3 } from 'lucide-react'
import { SectionCard } from './SectionCard'
import type { TimeEntry } from '../types'
import { formatDurationSeconds, timeEntrySeconds } from '../../../utils/timeDuration'
export function TimeInvestment({ entries }: { entries: TimeEntry[] }) {
  const total = entries.reduce((sum, entry) => sum + timeEntrySeconds(entry), 0)
  const max = Math.max(...entries.map(timeEntrySeconds), 1)
  return <SectionCard title={t('Time investment')} eyebrow={t('Actual time entries')} action={<button className="icon-button" aria-label={t('Open time tracking')} disabled title={t('Time Tracking module is outside this increment')}><BarChart3/></button>}>
    {entries.length ? <><div className="time-total"><strong>{formatDurationSeconds(total)}</strong><span>{t('This week')}</span></div><div className="time-bars" aria-label={t('Recent time distribution')}>{entries.map(e => <div key={e.id} className="time-column"><span className="bar" style={{height:`${Math.max(18,(timeEntrySeconds(e)/max)*100)}%`}} title={formatDurationSeconds(timeEntrySeconds(e),{includeSeconds:true})}/><small>{formatDate(e.date+'T12:00:00',{weekday:'short'})}</small></div>)}</div></> : <div className="empty-state compact"><h3>{t('No tracked time')}</h3><p>{t('Start the global timer or add a TimeEntry to build this view.')}</p></div>}
  </SectionCard>
}
