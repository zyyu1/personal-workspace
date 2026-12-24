import { t, td, tx } from '../../../i18n'
import { BookOpenText, CheckCircle2, ExternalLink, FileText, Folder, GitBranch, Play } from 'lucide-react'
import type { ContinueContext } from '../types'
import type { InspectorItem } from '../../../components/Inspector'
import { SectionCard } from './SectionCard'

export function ContinueResearch({ context, onInspect, onResume }: { context: ContinueContext; onInspect: (item: InspectorItem) => void; onResume: () => void }) {
  const resources = [
    { icon: FileText, label: context.note?.title ?? t('No recent note'), state: context.note?.available ? t('Available') : t('Device offline'), onClick: () => context.note && onInspect({kind:'resource', data:{title:context.note.title, state:context.note.available ? t('Available') : t('Unavailable')}}) },
    { icon: BookOpenText, label: context.paper?.title ?? t('No recent paper'), state: td(context.paper?.zoteroState) ?? t('Not linked'), onClick: () => context.paper && onInspect({kind:'paper', data:context.paper}) },
    { icon: GitBranch, label: context.repository?.label ?? t('No repository'), state: td(context.repository?.state) ?? t('Not connected'), onClick: () => onInspect({kind:'resource', data:{title:context.repository?.label ?? t('GitHub repository'), state:td(context.repository?.state) ?? t('Not connected')}}) },
    { icon: Folder, label: context.localFolder?.label ?? t('No local folder'), state: context.localFolder?.available ? t('Available') : t('Device offline'), onClick: () => onInspect({kind:'resource', data:{title:context.localFolder?.label ?? t('Local folder'), state:context.localFolder?.available ? t('Available') : t('Unavailable')}}) },
  ]
  return <SectionCard className="continue-card" eyebrow={t('Return to context')} title={t('Continue research')} action={<button className="primary-button" onClick={onResume} disabled={!context.lastTask}><Play size={16}/> {t('Resume')}</button>}>
    {context.lastTask ? <div className="resume-focus"><div className="resume-icon"><CheckCircle2/></div><div><span className="eyebrow">{t('Last active task')}</span><button className="text-button resume-title" onClick={() => onInspect({kind:'task', data:context.lastTask!})}>{context.lastTask.title}</button><p>{context.nextAction}</p></div></div> : <div className="empty-state"><h3>{t('No resumable context yet')}</h3><p>{context.nextAction}</p></div>}
    <div className="context-grid">{resources.map(({icon:Icon,label,state,onClick}) => <button className="context-item" key={label} onClick={onClick} disabled={label.startsWith('No ')}><span className="context-icon"><Icon size={18}/></span><span><strong>{label}</strong><small>{tx(state)}</small></span>{state === t('Available') || state === 'connected' ? <ExternalLink size={15}/> : <span className="state-indicator"/>}</button>)}</div>
    <p className="context-note">{t('Resume restores this Workspace context only and never starts the timer. It does not recreate an editor cursor or external application runtime.')}</p>
  </SectionCard>
}
