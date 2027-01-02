import { formatStoredSize, t, td, tm } from '../../../i18n'
import { useState } from 'react'
import { BookCheck, Clock3, ExternalLink, ListPlus } from 'lucide-react'
import { InspectorShell } from '../../../components/InspectorShell'
import type { CourseMaterialEntry, CourseMaterialSource } from '../types'
import type { WorkspaceResource } from '../../../services/globalResourceService'

export function CourseResourceInspector({resource,entry,source,onClose,onMark,onCreateTask,onStartTimer,onOpen}:{resource:WorkspaceResource;entry?:CourseMaterialEntry;source?:CourseMaterialSource;onClose:()=>void;onMark:(state:'studied'|'reviewed')=>void;onCreateTask:()=>void;onStartTimer:()=>void;onOpen:()=>Promise<void>}){
  const canOpen=resource.byteAvailability==='available-provider'&&Boolean(resource.url)
  const [opening,setOpening]=useState(false),[openError,setOpenError]=useState('')
  const open=async()=>{setOpening(true);setOpenError('');try{await onOpen()}catch(reason){setOpenError(reason instanceof Error?reason.message:'Unable to open the original')}finally{setOpening(false)}}
  return <InspectorShell title={resource.title} eyebrow={t('Course resource')} label="Course resource inspector" onClose={onClose}>
    <div className="study-inspector-status"><span className="tag">{t('Metadata: {value}',{value:td(resource.metadataSync)})}</span><span className="tag">{t('Bytes: {value}',{value:td(resource.byteAvailability)})}</span></div>
    <dl className="study-inspector-facts"><div><dt>{t('Source')}</dt><dd>{source?(source.kind==='manual'&&source.label==='Global Resource Library'?td(source.label):source.label):td(resource.originKind)}</dd></div><div><dt>{t('Relative path')}</dt><dd>{entry?.relativePath??t('Existing global resource')}</dd></div><div><dt>{t('Classification')}</dt><dd>{td(entry?.classification??resource.resourceKind)}</dd></div><div><dt>{t('Size')}</dt><dd>{resource.size?formatStoredSize(resource.size):t('Unknown')}</dd></div></dl>
    <div className="inspector-actions"><button className="primary-button" disabled={!canOpen||opening} onClick={()=>void open()} title={canOpen?t('Open verified provider URL'):t('Re-select the source on this device before opening')}><ExternalLink size={15}/>{opening?t('Opening…'):t('Open original')}</button><button className="secondary-button" onClick={onCreateTask}><ListPlus size={15}/>{t('Create study task')}</button><button className="secondary-button" onClick={onStartTimer}><Clock3 size={15}/>{t('Start timer')}</button></div>{openError&&<p className="field-error" role="alert">{tm(openError)}</p>}
    <section className="inspector-section"><span className="eyebrow">{t('Learning progress')}</span><div className="inspector-actions"><button className="secondary-button" onClick={()=>onMark('studied')}><BookCheck size={15}/>{t('Mark studied')}</button><button className="secondary-button" onClick={()=>onMark('reviewed')}>{t('Mark reviewed')}</button></div><p className="helper">{t('Manual progress only. Opening a file never marks it learned.')}</p></section>
    <section className="inspector-section"><span className="eyebrow">{t('Device capability')}</span><p>{canOpen?t('A verified browser provider URL is available.'):t('The index is preserved, but this browser has no persistent byte permission. Re-select the folder or ZIP to access content.')}</p><button className="secondary-button" disabled>{t('Make available on other devices · Managed storage unavailable')}</button></section>
  </InspectorShell>
}
