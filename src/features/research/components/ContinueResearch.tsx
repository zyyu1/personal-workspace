import { t, td } from '../../../i18n'
import { BookOpenText, CheckCircle2, ExternalLink, FileText, Folder, GitBranch, Play } from 'lucide-react'
import type { ContinueContext } from '../types'
import type { InspectorItem } from '../../../components/Inspector'
import { SectionCard } from './SectionCard'

export function ContinueResearch({ context, onInspect, onResume }: { context: ContinueContext; onInspect: (item: InspectorItem) => void; onResume: () => void }) {
  const { note, paper, repository, localFolder } = context
  const resources = [
    {
      id: 'note', icon: FileText, disabled: !note, label: note?.title ?? t('No recent note'),
      state: note?.available ? 'Available' : 'Device offline',
      onClick: () => note && onInspect({ kind: 'resource', data: { title: note.title, state: note.available ? 'Available' : 'Unavailable' } }),
    },
    {
      id: 'paper', icon: BookOpenText, disabled: !paper, label: paper?.title ?? t('No recent paper'),
      state: paper?.zoteroState ?? 'Not linked',
      onClick: () => paper && onInspect({ kind: 'paper', data: paper }),
    },
    {
      id: 'repository', icon: GitBranch, disabled: !repository, label: repository?.label ?? t('No repository'),
      state: repository?.state ?? 'Not connected',
      onClick: () => repository && onInspect({ kind: 'resource', data: { title: repository.label, state: repository.state } }),
    },
    {
      id: 'folder', icon: Folder, disabled: !localFolder, label: localFolder?.label ?? t('No local folder'),
      state: localFolder?.available ? 'Available' : 'Device offline',
      onClick: () => localFolder && onInspect({ kind: 'resource', data: { title: localFolder.label, state: localFolder.available ? 'Available' : 'Unavailable' } }),
    },
  ]
  return <SectionCard className="continue-card" eyebrow={t('Return to context')} title={t('Continue research')} action={<button className="primary-button" onClick={onResume} disabled={!context.lastTask}><Play size={16}/> {t('Resume')}</button>}>
    {context.lastTask ? <div className="resume-focus"><div className="resume-icon"><CheckCircle2/></div><div><span className="eyebrow">{t('Last active task')}</span><button className="text-button resume-title" onClick={() => onInspect({kind:'task', data:context.lastTask!})}>{context.lastTask.title}</button><p>{context.nextAction}</p></div></div> : <div className="empty-state"><h3>{t('No resumable context yet')}</h3><p>{context.nextAction}</p></div>}
    <div className="context-grid">{resources.map(({id,disabled,icon:Icon,label,state,onClick}) => <button className="context-item" key={id} onClick={onClick} disabled={disabled}><span className="context-icon"><Icon size={18}/></span><span><strong>{label}</strong><small>{td(state)}</small></span>{state === 'Available' || state === 'connected' ? <ExternalLink size={15}/> : <span className="state-indicator"/>}</button>)}</div>
    <p className="context-note">{t('Resume restores this Workspace context only and never starts the timer. It does not recreate an editor cursor or external application runtime.')}</p>
  </SectionCard>
}
