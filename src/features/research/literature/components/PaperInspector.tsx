import { formatDateTime, t, td, tm } from '../../../../i18n'
import { useEffect, useState } from 'react'
import { BookOpenCheck, Clock3, ExternalLink, FilePlus2, FileText, Link2Off, MonitorDown, NotebookPen, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Priority, ResearchTask } from '../../types'
import type { LiteraturePaper, ReadingStatus } from '../types'
import { GlobalResourceService, type WorkspaceResource } from '../../../../services/globalResourceService'
import { safeExternalUrl } from '../../../../services/safeExternalUrl'
import { InspectorShell } from '../../../../components/InspectorShell'

type EditableStatus = Exclude<ReadingStatus,'not-tracked'>

export function PaperInspector({paper,projectId,onClose,onUpdate,onCreateTask,onCreateExperiment,onStartTimer,onUnlink}:{
  paper:LiteraturePaper; projectId?:string; onClose:()=>void;
  onUpdate:(values:{readingStatus?:EditableStatus;priority?:Priority;note?:string})=>Promise<void>;
  onCreateTask:()=>Promise<void>; onCreateExperiment?:()=>Promise<void>; onStartTimer:(label:string)=>void; onUnlink:()=>Promise<void>;
}) {
  const state=projectId?paper.projectStates[projectId]:undefined
  const [note,setNote]=useState(state?.note??'')
  const [noteOpen,setNoteOpen]=useState(false)
  const [saving,setSaving]=useState(false)
  const [taskCreated,setTaskCreated]=useState(false)
  const [confirmUnlink,setConfirmUnlink]=useState(false)
  const [canonicalResources,setCanonicalResources]=useState<Record<string,WorkspaceResource>>({})
  const [mutationError,setMutationError]=useState('')
  useEffect(()=>{setNote(state?.note??'');setNoteOpen(false);setTaskCreated(false);setConfirmUnlink(false)},[paper.stableId,state?.note])
  useEffect(()=>{let active=true;GlobalResourceService.list(paper.resources.map(resource=>resource.id)).then(items=>{if(active)setCanonicalResources(Object.fromEntries(items.map(item=>[item.id,item])))}).catch(error=>{if(active)setMutationError(error instanceof Error?error.message:'Unable to load resource capabilities')});return()=>{active=false}},[paper.stableId,paper.resources])
  const save=async(values:{readingStatus?:EditableStatus;priority?:Priority;note?:string})=>{setSaving(true);setMutationError('');try{await onUpdate(values)}catch(error){setMutationError(error instanceof Error?error.message:'Unable to save Workspace state')}finally{setSaving(false)}}
  const isAvailable=(id:string)=>['available-here','available-managed','available-provider'].includes(canonicalResources[id]?.byteAvailability)
  const markdown=paper.resources.find(resource=>resource.kind==='markdown'&&isAvailable(resource.id))
  const pdf=paper.resources.find(resource=>resource.kind==='pdf')
  const sourceUrl=safeExternalUrl(paper.url)
  return <InspectorShell className="paper-inspector" label="Paper inspector" title={paper.title||t('Untitled record')} eyebrow={`${td(paper.source)} · ${td(paper.syncState)}`} onClose={onClose}>
    <section className="inspector-section"><h3>{t('Bibliographic metadata')}</h3><dl className="paper-metadata"><dt>{t('Authors')}</dt><dd>{paper.authors.length?paper.authors.join(', '):t('Unavailable')}</dd><dt>{t('Year')}</dt><dd>{paper.year??t('Unavailable')}</dd><dt>{t('Publication')}</dt><dd>{paper.publication??t('Unavailable')}</dd><dt>{t('DOI')}</dt><dd>{paper.doi??t('Unavailable')}</dd><dt>{t('arXiv')}</dt><dd>{paper.arxiv??t('Unavailable')}</dd></dl>{sourceUrl?<a className="inline-link" href={sourceUrl} target="_blank" rel="noreferrer">{t('Open source URL')} <ExternalLink size={14}/></a>:paper.url?<span className="muted">{t('Source URL unavailable')}</span>:null}<p className="readonly-note">{t('Zotero bibliographic fields are read-only.')}</p></section>
    <section className="inspector-section"><h3>{t('Project reading state')}</h3>{projectId?<div className="inspector-fields"><label className="field"><span>{t('Reading status')}</span><select aria-label={t('Project reading status')} value={state?.readingStatus??'to-read'} onChange={e=>save({readingStatus:e.target.value as EditableStatus})}><option value="to-read">{t('To Read')}</option><option value="reading">{t('Reading')}</option><option value="read">{t('Read')}</option><option value="on-hold">{t('On Hold')}</option></select></label><label className="field"><span>{t('Priority')}</span><select aria-label={t('Project paper priority')} value={state?.priority??'medium'} onChange={e=>save({priority:e.target.value as Priority})}><option value="high">{t('High')}</option><option value="medium">{t('Medium')}</option><option value="low">{t('Low')}</option></select></label></div>:<div className="empty-state compact"><h3>{t('Not tracked')}</h3><p>{t('Open this paper from a project to manage project-specific reading state.')}</p></div>}{saving&&<span className="save-state">{t('Saving Workspace state…')}</span>}</section>
    <section className="inspector-section"><h3>{t('Primary actions')}</h3><div className="paper-actions">
      <button className="secondary-button" disabled title={t('Zotero is not connected')}><BookOpenCheck/> {t('Zotero unavailable')}</button>
      <button className="secondary-button" disabled={!pdf||!isAvailable(pdf.id)||!canonicalResources[pdf.id]?.url} title={canonicalResources[pdf?.id??'']?.byteAvailability==='another-device'?t('Available on another device'):t('No authorized browser-openable PDF')}><MonitorDown/> {canonicalResources[pdf?.id??'']?.byteAvailability==='another-device'?t('PDF on another device'):!pdf?t('PDF missing'):t('Open PDF')}</button>
      <button className="secondary-button" disabled={!markdown} onClick={()=>setNoteOpen(true)}><NotebookPen/> {markdown?t('Open note'):t('No note')}</button>
      <button className="secondary-button" disabled={!projectId||taskCreated} onClick={async()=>{setMutationError('');try{await onCreateTask();setTaskCreated(true)}catch(error){setMutationError(error instanceof Error?error.message:'Unable to create task')}}}><Plus/> {taskCreated?t('Task created'):t('Create task')}</button>
      <button className="secondary-button" disabled={!projectId||!onCreateExperiment} onClick={()=>void onCreateExperiment?.()}><FilePlus2/> {t('Create experiment')}</button>
      <button className="primary-button" onClick={()=>onStartTimer(`Reading · ${paper.title}`)}><Clock3/> {t('Start timer')}</button>
    </div>{mutationError&&<p className="capability-message error" role="alert">{tm(mutationError)}</p>}</section>
    <section className="inspector-section" id="paper-note"><h3>{t('Related notes')}</h3>{projectId?<><textarea className="paper-note" aria-label={t('Project research note')} value={note} onChange={e=>setNote(e.target.value)} onBlur={()=>{if(note!==state?.note)save({note})}} placeholder={t('Add a note for this project…')}/>{noteOpen&&markdown&&<div className="resource-callout"><FileText/><span><strong>{markdown.label}</strong><small>{t('Workspace preview · source file unchanged')}</small></span></div>}</>:<p className="muted">{t('Project notes require project context.')}</p>}</section>
    <section className="inspector-section"><h3>{t('Related tasks')}</h3>{paper.relatedTasks.length?<div className="related-list">{paper.relatedTasks.map((task:ResearchTask)=><div key={task.id}><FilePlus2/><span><strong>{task.title}</strong><small>{td(task.status)} · {t('shared Task model')}</small></span></div>)}</div>:<p className="muted">{t('No related tasks.')}</p>}</section>
    <section className="inspector-section"><h3>{t('Related projects')}</h3><div className="related-list">{paper.relatedProjects.map(project=><div key={project.id}><BookOpenCheck/><span><strong>{project.name}</strong><small>{paper.projectStates[project.id]?.readingStatus?td(paper.projectStates[project.id]!.readingStatus):t('Not tracked')} · {t('independent state')}</small></span></div>)}</div>{projectId&&state&&(confirmUnlink?<div className="unlink-confirm"><p>{t('Remove only this project link? The Zotero item, notes and tasks remain.')}</p><button className="secondary-button" onClick={()=>setConfirmUnlink(false)}>{t('Cancel')}</button><button className="danger-button" onClick={onUnlink}>{t('Remove link')}</button></div>:<button className="text-button danger-text" onClick={()=>setConfirmUnlink(true)}><Link2Off/> {t('Remove from this project')}</button>)}</section>
    <section className="inspector-section"><h3>{t('Resources')}</h3>{paper.resources.length?<div className="related-list">{paper.resources.map(resource=><Link key={resource.id} to={`/research/projects/${projectId??'adaptive-agents'}/files?resourceId=${encodeURIComponent(resource.id)}`}><FileText/><span><strong>{resource.label}</strong><small>{td(resource.kind)} · {canonicalResources[resource.id]?td(canonicalResources[resource.id]!.byteAvailability):t('checking capability')}{resource.device?` · ${resource.device}`:''} · {t('canonical Resource')}</small></span><ExternalLink/></Link>)}</div>:<p className="muted">{t('No attachments indexed.')}</p>}</section>
    <section className="inspector-section sync-info"><h3>{t('Sync information')}</h3><dl><dt>{t('Stable ID')}</dt><dd>{paper.libraryId} + {paper.itemKey}</dd><dt>{t('Source')}</dt><dd>{td(paper.source)}</dd><dt>{t('Sync state')}</dt><dd>{td(paper.syncState)}</dd><dt>{t('Updated')}</dt><dd>{paper.updatedAt?formatDateTime(paper.updatedAt):t('Unknown')}</dd><dt>{t('PDF')}</dt><dd>{td(paper.pdfAvailability)}</dd></dl></section>
  </InspectorShell>
}
