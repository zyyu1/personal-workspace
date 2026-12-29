import { t, td, tx } from '../i18n'
import { ExternalLink } from 'lucide-react'
import type { IntegrationState, LiteratureItem, ResearchTask } from '../features/research/types'
import { safeExternalUrl } from '../services/safeExternalUrl'
import { InspectorShell } from './InspectorShell'

export type InspectorItem = { kind: 'task'; data: ResearchTask } | { kind: 'paper'; data: LiteratureItem } | { kind: 'resource'; data: { title: string; state: IntegrationState | 'Available' | 'Unavailable' } }

export function Inspector({ item, onClose, onStartTimer }: { item: InspectorItem; onClose: () => void; onStartTimer: (task: ResearchTask) => void }) {
  const safeZoteroUrl=item.kind==='paper'?safeExternalUrl(item.data.zoteroUrl):undefined
  const title=item.data.title
  return <InspectorShell className="inspector" label="Context inspector" title={title} eyebrow={td(`${item.kind} inspector`)} onClose={onClose}>
    {item.kind === 'task' && <>
      <dl><dt>{t('Status')}</dt><dd>{td(item.data.status)}</dd><dt>{t('Research stage')}</dt><dd>{item.data.stage}</dd><dt>{t('Due date')}</dt><dd>{item.data.dueDate ?? t('No due date')}</dd><dt>{t('Priority')}</dt><dd>{item.data.priority ? td(item.data.priority) : t('Not set')}</dd></dl>
      <button className="primary-button full" onClick={() => onStartTimer(item.data)}>{t('Start focus timer')}</button>
      <p className="helper">{t('This task uses the shared Workspace Task model. Opening it here does not create a Research-only copy.')}</p>
    </>}
    {item.kind === 'paper' && <>
      <p>{item.data.authors} · {item.data.year}</p>
      <dl><dt>{t('Reading status')}</dt><dd>{td(item.data.readingStatus)}</dd><dt>Zotero</dt><dd>{tx(item.data.zoteroState)}</dd></dl>
      {safeZoteroUrl ? <a className="primary-button full" href={safeZoteroUrl} target="_blank" rel="noreferrer">{t('Open in Zotero')} <ExternalLink size={16}/></a> : <button className="primary-button full" disabled>{t('Zotero link unavailable')}</button>}
      <p className="helper">{t('Bibliographic metadata can remain visible while the source PDF is unavailable.')}</p>
    </>}
    {item.kind === 'resource' && <><dl><dt>{t('Availability')}</dt><dd>{td(item.data.state)}</dd></dl><button className="primary-button full" disabled>{t('Resource unavailable')}</button><p className="helper">{t('Connect the authorized device or integration before opening this resource.')}</p></>}
  </InspectorShell>
}
