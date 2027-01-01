import { formatStoredSize, t, td, tm, type NoticeKey } from '../../../../i18n'
import { useLayoutEffect, useRef, useState } from 'react'
import { AlertTriangle, Check, Clipboard, ExternalLink, Eye, FileSearch, Link2, Link2Off, MonitorOff, ShieldAlert, UploadCloud } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlobalResourceService, type ResourceLink, type WorkspaceResource } from '../../../../services/globalResourceService'
import { InspectorShell } from '../../../../components/InspectorShell'
// Link labels this app wrote itself are stored in English and localised only on screen.
const linkLabel=(link:ResourceLink)=>{
  const value=link.label??link.entityId
  return value==='Current research project'||value==='Global Resources'||(link.entityType==='target'&&value==='Submission target')?td(value):value
}
// The same holds for these location sources and tags. Product names and other tags are shown as recorded.
const appProviders=['Browser file permission','External URL','Browser folder snapshot','ZIP index snapshot']
const appTags=['external link','user-selected','course-material']
const appLabel=(known:string[],value:string)=>known.includes(value)?td(value):value

const byteLabel:Record<WorkspaceResource['byteAvailability'],string>={'available-here':'Available here','available-managed':'Available as managed','available-provider':'Available via provider','another-device':'On another device',missing:'Missing','permission-required':'Permission required',unknown:'Unknown'}
type ResourceMessage = { kind: 'copied'; link: string } | { kind: 'notice'; key: NoticeKey } | { kind: 'raw' | 'copy-error'; text: string }

export function ResourceInspector({resource,projectId,onClose,onChanged}:{resource:WorkspaceResource;projectId?:string;onClose:()=>void;onChanged:(resource:WorkspaceResource)=>void}){
 const [preview,setPreview]=useState(''),[message,setMessage]=useState<ResourceMessage>(),[repair,setRepair]=useState(false),[confirmUnlink,setConfirmUnlink]=useState(false),repairInput=useRef<HTMLInputElement>(null)
 const canPreview=Boolean(resource.safePreviewText&&['available-here','available-managed'].includes(resource.byteAvailability)),canOpen=Boolean(resource.url&&resource.byteAvailability==='available-provider')
 const [messageResource, setMessageResource] = useState(resource.id)
 const selection = useRef<{id: string; request: number} | undefined>(undefined)
 const requestCount = useRef(0)

 // Reset the slot as part of rendering an ID change and update request ownership only on commit.
 if (messageResource !== resource.id) {
   setMessageResource(resource.id)
   setMessage(undefined)
 }
 const visibleMessage = messageResource === resource.id ? message : undefined
 useLayoutEffect(() => {
   selection.current = {id:resource.id, request:0}
   return () => { selection.current = undefined }
 }, [resource.id])

 const replaceMessage = (next: ResourceMessage) => {
   if (selection.current) selection.current.request = ++requestCount.current
   setMessage(next)
 }
 const setRawMessage = (text: string) => replaceMessage({kind:'raw', text})
 const setNotice = (key: NoticeKey) => replaceMessage({kind:'notice', key})
 const copySafe = async () => {
   const owner = selection.current
   if (!owner || owner.id !== resource.id) return
   const request = ++requestCount.current
   owner.request = request
   setMessage(previous => previous?.kind === 'raw' || previous?.kind === 'notice' ? previous : undefined)
   const link = 'workspace://resource/' + encodeURIComponent(resource.id)
   const failure = {kind:'copy-error', text:'Unable to copy the safe link.'} as const
   const complete = (result: ResourceMessage) => {
     if (selection.current === owner && owner.request === request) setMessage(result)
   }
   try {
     if (!navigator.clipboard) {
       complete(failure)
       return
     }
     await navigator.clipboard.writeText(link)
     complete({kind:'copied', link})
   } catch {
     complete(failure)
   }
 }
 const href=(link:ResourceLink)=>link.entityType==='paper'?`/research/projects/${projectId??'adaptive-agents'}/literature?paper=${encodeURIComponent(link.entityId)}`:link.entityType==='task'?`/research/projects/${projectId??'adaptive-agents'}/tasks?task=${encodeURIComponent(link.entityId)}`:link.entityType==='experiment'?`/research/projects/${projectId??'adaptive-agents'}/experiments/${encodeURIComponent(link.entityId)}`:link.entityType==='run'?`/research/projects/${projectId??'adaptive-agents'}/experiments/exp-evaluation/runs/${encodeURIComponent(link.entityId)}`:link.entityType==='project'?`/research/projects/${link.entityId}/files?resourceId=${encodeURIComponent(resource.id)}`:undefined
 return <InspectorShell className="resource-inspector" label="Resource inspector" title={resource.title} eyebrow={`${td(resource.sourceKind)} · ${td(resource.originKind)}`} onClose={onClose}><div className="status-pair inspector-status-pair"><span className={`availability ${resource.byteAvailability}`}>{td(byteLabel[resource.byteAvailability])}</span><span className={`sync ${resource.metadataSync}`}>{t('Metadata:')} {td(resource.metadataSync)}</span></div>
 <section className="inspector-section"><h3>{t('Actions')}</h3><div className="resource-actions"><button className="secondary-button" disabled={!canPreview} title={!canPreview?t('No authorized readable bytes on this device'):''} onClick={async()=>{try{setPreview((await GlobalResourceService.previewResource(resource.id)).content)}catch(e){setRawMessage((e as Error).message)}}}><Eye/> {t('Preview')}</button><button className="secondary-button" disabled={!canOpen} title={!canOpen?t('No authorized browser-openable source'):''} onClick={async()=>window.open(await GlobalResourceService.openOriginal(resource.id),'_blank','noopener,noreferrer')}><ExternalLink/> {t('Open original')}</button><button className="secondary-button" onClick={()=>void copySafe()}><Clipboard/> {t('Copy safe link')}</button><button className="secondary-button" onClick={()=>setNotice('Choose a relationship from the shared entity picker when the production relation service is connected.')}><Link2/> {t('Link to…')}</button><button className="secondary-button" disabled={!['missing','permission-required'].includes(resource.byteAvailability)} onClick={()=>setRepair(true)}><FileSearch/> {t('Locate / repair')}</button><button className="secondary-button" disabled title={t('Managed storage is not configured')}><UploadCloud/> {t('Make cross-device')}</button></div>{visibleMessage&&<p className="capability-message" role="status">{visibleMessage.kind === 'copied' ? t('Safe link copied: {link}', { link: visibleMessage.link }) : visibleMessage.kind === 'notice' ? t(visibleMessage.key) : tm(visibleMessage.text)}</p>}{preview&&<div className="safe-preview"><div><strong>{t('Read-only Demo preview')}</strong><button onClick={()=>setPreview('')}>{t('Close')}</button></div><pre>{preview}</pre><small>{t('No scripts, macros, HTML or external resources are executed.')}</small></div>}</section>
 <section className="inspector-section"><h3>{t('Metadata')}</h3><dl><dt>{t('Stable Resource ID')}</dt><dd className="mono">{resource.id}</dd><dt>{t('Kind / MIME')}</dt><dd>{td(resource.resourceKind)} · {resource.mimeType??t('Unknown')}</dd><dt>{t('Size')}</dt><dd>{resource.size?formatStoredSize(resource.size):t('Unknown')}</dd><dt>{t('Fingerprint')}</dt><dd>{resource.hash??resource.locations.find(l=>l.fingerprint)?.fingerprint??t('Not recorded')}</dd><dt>{t('Version')}</dt><dd>{resource.version??resource.locations.find(l=>l.sourceVersion)?.sourceVersion??t('Not recorded')}</dd><dt>{t('Tags')}</dt><dd>{resource.tags.map(tag=>appLabel(appTags,tag)).join(', ')||t('None')}</dd></dl></section>
 <section className="inspector-section"><h3>{t('Locations & ownership')}</h3>{resource.locations.map(item=><div className="location-row" key={item.id}><span><strong>{appLabel(appProviders,item.provider)}</strong><small>{item.deviceId?appLabel(['current-browser'],item.deviceId):t('Provider location')} · {td(byteLabel[item.byteAvailability])}</small></span><span className="private-locator"><ShieldAlert/> {t('Private locator hidden')}</span></div>)}<p className="helper">{t('Private paths and connector handles are not placed in links, URLs or client logs.')}</p></section>
 <section className="inspector-section"><h3>{t('Linked context')}</h3>{resource.links.length?<div className="resource-linked-list">{resource.links.map(item=>href(item)?<Link key={item.id} to={href(item)!}><span><strong>{linkLabel(item)}</strong><small>{td(item.entityType,'link')} · {td(item.relationRole)}</small></span><ExternalLink/></Link>:<div key={item.id}><span><strong>{linkLabel(item)}</strong><small>{td(item.entityType,'link')} · {td(item.relationRole)}</small></span></div>)}</div>:<p className="helper">{t('No linked context.')}</p>}{projectId&&resource.links.some(l=>l.entityType==='project'&&l.entityId===projectId)&&(confirmUnlink?<div className="unlink-confirm"><p>{t('Remove only this project relationship? Original bytes and all other links remain.')}</p><button className="secondary-button" onClick={()=>setConfirmUnlink(false)}>{t('Cancel')}</button><button className="danger-button" onClick={async()=>{const result=await GlobalResourceService.unlinkResource(resource.id,{type:'project',id:projectId});onChanged(result.resource);setConfirmUnlink(false);setNotice('Project link removed. Original source and other relationships were preserved.')}}>{t('Remove link only')}</button></div>:<button className="text-button danger-text" onClick={()=>setConfirmUnlink(true)}><Link2Off/> {t('Remove from this project')}</button>)}</section>
 <section className="inspector-section"><h3>{t('Sync & health')}</h3><div className="health-grid"><div><small>{t('Metadata / connector')}</small><strong>{td(resource.metadataSync)}</strong></div><div><small>{t('Bytes on this device')}</small><strong>{td(byteLabel[resource.byteAvailability])}</strong></div></div>{resource.metadataSync==='conflict'&&<p className="warning-callout"><AlertTriangle/> {t('Source metadata changed. No file was overwritten.')}</p>}{resource.byteAvailability==='another-device'&&<p className="warning-callout"><MonitorOff/> {t('Metadata is visible here, but bytes remain on another authorized device.')}</p>}</section>
 {repair&&<div className="repair-panel"><h3>{t('Repair missing location')}</h3><p>{t('Select a candidate explicitly. The Demo adapter updates only the opaque location after confirmation; Resource ID and links remain unchanged.')}</p><input ref={repairInput} aria-label={t('Select replacement file')} type="file"/><div><button className="secondary-button" onClick={()=>setRepair(false)}>{t('Cancel')}</button><button className="primary-button" onClick={async()=>{const file=repairInput.current?.files?.[0];if(!file){setNotice('Select a candidate file first.');return}const next=await GlobalResourceService.repairResourceLocation(resource.id,{name:file.name,size:file.size},true);onChanged(next);setRepair(false);setNotice('Demo location repaired for this session; re-authorization is still required.')}}><Check/> {t('Confirm repair')}</button></div></div>}
 </InspectorShell>
}
