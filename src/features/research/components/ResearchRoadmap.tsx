import { t } from '../../../i18n'
import { Check } from 'lucide-react'
import type { ProjectStage } from '../types'
import { SectionCard } from './SectionCard'
export function ResearchRoadmap({ stages }: { stages: ProjectStage[] }) {
  return <SectionCard title={t('Research roadmap')} eyebrow={t('Project-specific workflow')} action={<button className="text-button" disabled title={t('Timeline module is outside this increment')}>{t('Open timeline')}</button>}>
    {stages.length ? <div className="roadmap">{stages.map((stage,index) => <div className={`roadmap-step ${stage.state}`} key={stage.id}><span className="roadmap-index">{stage.state === 'complete' ? <Check size={14}/> : index+1}</span><div><strong>{stage.label}</strong><small>{stage.milestone}</small></div></div>)}</div> : <div className="empty-state compact"><h3>{t('Roadmap not configured')}</h3><p>{t('Choose stages that match this project instead of a fixed research template.')}</p></div>}
  </SectionCard>
}
