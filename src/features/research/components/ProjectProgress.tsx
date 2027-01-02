import { t } from '../../../i18n'
import { Check, Circle } from 'lucide-react'
import type { ProjectStage } from '../types'
import { SectionCard } from './SectionCard'
export function ProjectProgress({ stages, currentStage }: { stages: ProjectStage[]; currentStage: string }) {
  return <SectionCard title={t('Project progress')} eyebrow={t('Configured stages')}>
    {stages.length ? <><div className="current-stage"><span>{t('Current stage')}</span><strong>{currentStage}</strong></div><ol className="stage-list">{stages.map(stage => <li key={stage.id} className={stage.state}><span className="stage-marker">{stage.state === 'complete' ? <Check size={14}/> : <Circle size={11}/>}</span><div><strong>{stage.label}</strong><small>{stage.milestone}</small></div></li>)}</ol><p className="helper">{t('Progress follows configured research stages, not task completion counts.')}</p></> : <div className="empty-state compact"><h3>{t('No research stages configured')}</h3><p>{t('Add project-specific stages to track meaningful progress.')}</p></div>}
  </SectionCard>
}
