import { t, dateFormatter } from '../../../../i18n'
import type { DeadlineEvent, TemporalStatus } from '../types'

export function temporalStatus(deadline:DeadlineEvent,now=new Date()):TemporalStatus{return deadline.utcInstant?(new Date(deadline.utcInstant)>now?'upcoming':'passed'):'unknown'}
export function deadlineDisplay(deadline:DeadlineEvent,timeZone='Europe/Berlin'){
 const original=deadline.datePrecision==='rolling'?t('Rolling submission'):deadline.datePrecision==='tba'?t('TBA'):deadline.originalLocalDatetime?`${deadline.originalLocalDatetime.replace('T',' ')}${deadline.originalTimezone?` · ${deadline.originalTimezone}`:''}`:t('Unknown')
 if(deadline.datePrecision!=='exact'||!deadline.utcInstant)return{original,local:t('No exact local conversion'),precise:false,reason:deadline.datePrecision==='date-only'?t('Date only · time and zone unknown'):deadline.datePrecision==='zone-unknown'?t('Timezone unknown'):deadline.datePrecision==='time-unknown'?t('Time unknown'):t('No fixed deadline')}
 const local=dateFormatter({timeZone,year:'numeric',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit',timeZoneName:'short'},'en-GB').format(new Date(deadline.utcInstant))
 return{original,local,precise:true,reason:deadline.originalTimezone==='AoE'?t('Official AoE interpreted as UTC−12'):''}
}
