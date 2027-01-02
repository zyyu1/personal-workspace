import { t, td } from '../../../i18n'
import { BookOpen, PlugZap } from 'lucide-react'
import type { LiteratureItem } from '../types'
import { SectionCard } from './SectionCard'
export function RecentLiterature({ items, onOpen }: { items: LiteratureItem[]; onOpen: (paper: LiteratureItem) => void }) {
  return <SectionCard title={t('Recent literature')} eyebrow={t('Workspace reading state')} action={<span className="integration-badge"><PlugZap size={14}/> {t('Zotero disconnected')}</span>}>
    {items.length ? <div className="paper-list">{items.slice(0,4).map(item => <button className="paper-row" key={item.id} onClick={() => onOpen(item)}><span className="paper-icon"><BookOpen size={17}/></span><span className="paper-main"><strong>{item.title}</strong><small>{item.authors} · {item.year}</small></span><span className={`reading-status ${item.readingStatus}`}>{td(item.readingStatus)}</span></button>)}</div> : <div className="empty-state compact"><h3>{t('No literature linked')}</h3><p>{t('Connect Zotero or add a literature reference to see recent reading here.')}</p></div>}
  </SectionCard>
}
