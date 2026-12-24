import { formatDate, t, td } from '../../../../i18n'
import { useEffect, useState } from 'react'
import { Beaker, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExperimentRepository } from '../services/experimentRepository'
import type { ResearchExperiment } from '../types'

export function RecentExperiment({projectId}:{projectId:string}){const [experiment,setExperiment]=useState<ResearchExperiment>();useEffect(()=>{ExperimentRepository.snapshot(projectId).then(snapshot=>setExperiment([...snapshot.experiments].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))[0]))},[projectId]);return <section className="card recent-experiment-card"><div className="card-title"><div><span className="eyebrow">{t('Recent experiment · Demo')}</span><h2>{t('Experiment activity')}</h2></div><Beaker/></div>{experiment?<Link to={`/research/projects/${projectId}/experiments/${experiment.id}`} className="experiment-link-row"><span><strong>{experiment.title}</strong><small>{td(experiment.status)} · {experiment.stageLabel??t('Stage not recorded')} · {t('updated {date}',{date:formatDate(experiment.updatedAt)})}</small></span><ExternalLink/></Link>:<div className="empty-state compact"><h3>{t('No experiments')}</h3><p>{t('Create an experiment from the Experiments tab.')}</p></div>}</section>}
