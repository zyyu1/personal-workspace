import { t, td } from '../../../i18n'
import { Focus, MoreHorizontal, Pin } from 'lucide-react'
import type { ResearchProject, ResearchTask } from '../types'

export function ProjectHeader({ project, onFocus }: { project: ResearchProject; onFocus: (task?: ResearchTask) => void }) {
  return <>
    <div className="breadcrumbs">{t('Research')} <span>/</span> {t('Projects')} <span>/</span> {project.name}</div>
    <header className="project-header">
      <div className="project-title-block"><div className="project-kicker"><span className="status-pill">{td(project.status)}</span>{project.pinned && <span className="pinned"><Pin size={13}/> {t('Pinned')}</span>}</div><h1>{project.name}</h1><p>{project.summary}</p><div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
      <div className="project-actions"><button className="secondary-button" disabled title={t('Project Settings is outside this increment')}><MoreHorizontal size={17}/> {t('Settings')}</button><button className="primary-button" onClick={() => onFocus(project.tasks[0])} disabled={!project.tasks.length}><Focus size={17}/> {t('Focus')}</button></div>
    </header>
  </>
}
