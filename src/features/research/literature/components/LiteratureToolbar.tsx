import { t, td } from '../../../../i18n'
import { Filter, Search, X } from 'lucide-react'
import type { LiteratureFilters, ReadingStatus } from '../types'

const statuses: Array<{value:ReadingStatus|'all';label:string}> = [
  {value:'all',label:'All reading states'},{value:'to-read',label:'To Read'},{value:'reading',label:'Reading'},
  {value:'read',label:'Read'},{value:'on-hold',label:'On Hold'},{value:'not-tracked',label:'Not tracked'},
]

export function LiteratureToolbar({filters,onChange,onClear,availableYears,tags}:{filters:LiteratureFilters;onChange:(value:LiteratureFilters)=>void;onClear:()=>void;availableYears:number[];tags:string[]}) {
  const active = [filters.readingStatus!=='all',filters.year!=='all',filters.priority!=='all',filters.pdfAvailability!=='all',filters.tag!=='all'].filter(Boolean).length
  return <div className="literature-toolbar">
    <label className="literature-search"><Search size={17}/><input aria-label={t('Search papers')} placeholder={t('Search title, author, DOI…')} value={filters.query} onChange={e=>onChange({...filters,query:e.target.value})}/>{filters.query&&<button aria-label={t('Clear search')} onClick={()=>onChange({...filters,query:''})}><X size={15}/></button>}</label>
    <label className="compact-select"><span className="sr-only">{t('Reading status')}</span><select aria-label={t('Reading status')} value={filters.readingStatus} onChange={e=>onChange({...filters,readingStatus:e.target.value as LiteratureFilters['readingStatus']})}>{statuses.map(s=><option key={s.value} value={s.value}>{td(s.label)}</option>)}</select></label>
    <label className="compact-select"><span className="sr-only">{t('Publication year')}</span><select aria-label={t('Publication year')} value={filters.year} onChange={e=>onChange({...filters,year:e.target.value})}><option value="all">{t('All years')}</option>{availableYears.map(y=><option key={y}>{y}</option>)}</select></label>
    <details className="more-filters"><summary><Filter size={16}/> {t('More filters')}{active>2&&<b>{active-2}</b>}</summary><div className="filter-popover">
      <label className="field"><span>{t('Priority')}</span><select value={filters.priority} onChange={e=>onChange({...filters,priority:e.target.value as LiteratureFilters['priority']})}><option value="all">{t('All priorities')}</option><option value="high">{t('High')}</option><option value="medium">{t('Medium')}</option><option value="low">{t('Low')}</option></select></label>
      <label className="field"><span>{t('PDF availability')}</span><select value={filters.pdfAvailability} onChange={e=>onChange({...filters,pdfAvailability:e.target.value as LiteratureFilters['pdfAvailability']})}><option value="all">{t('Any availability')}</option><option value="available">{t('Available here')}</option><option value="windows-only">{t('Windows only')}</option><option value="missing">{t('Missing')}</option></select></label>
      <label className="field"><span>{t('Project tag')}</span><select value={filters.tag} onChange={e=>onChange({...filters,tag:e.target.value})}><option value="all">{t('All tags')}</option>{tags.map(tag=><option key={tag}>{tag}</option>)}</select></label>
    </div></details>
    {(filters.query||active>0)&&<button className="text-button clear-filters" onClick={onClear}>{t('Clear')}</button>}
  </div>
}
