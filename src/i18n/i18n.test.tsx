import { ContinueResearch } from '../features/research/components/ContinueResearch'
import { AddResourceDialog } from '../features/research/resources/components/AddResourceDialog'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../App'
import { describeExamDate } from '../features/study/services/examDates'
import { deadlineDisplay } from '../features/research/submissions/services/deadlineTime'
import type { DeadlineEvent } from '../features/research/submissions/types'
import { GlobalTaskService } from '../services/globalTaskService'
import { dateFormatter, fallbacks, formatDate, getLocale, setLocale, STORAGE_KEY, syncLocale, t, tm } from '.'
import { en } from './locales/en'
import { zhCN } from './locales/zh-CN'

const PROJECT='/research/projects/adaptive-agents'
const COURSE='/study/courses/offering-system-theory-ws26'
const overview=`${PROJECT}/overview`
const renderAt=(route:string)=>render(<MemoryRouter initialEntries={[route]}><App/></MemoryRouter>)
const settled=async()=>{await new Promise(resolve=>setTimeout(resolve,60));await waitFor(()=>expect(document.querySelector('.route-loading,.loading-page,.library-state[role="status"]')).toBeNull(),{timeout:4000});await new Promise(resolve=>setTimeout(resolve,250))}

/** Start the way a first-time visitor does: nothing stored. */
const firstVisit=()=>{window.localStorage.clear();syncLocale()}

beforeEach(()=>{firstVisit();fallbacks.clear()})
afterEach(()=>{cleanup();window.localStorage.setItem(STORAGE_KEY,'en');syncLocale()})

describe('default language and switching',()=>{
  it('shows Simplified Chinese on a first visit',async()=>{
    renderAt(overview)
    expect(await screen.findByText('继续研究')).toBeInTheDocument()
    expect(getLocale()).toBe('zh-CN')
    expect(document.documentElement.lang).toBe('zh-CN')
    expect(screen.getByRole('button',{name:'中文'})).toHaveAttribute('aria-pressed','true')
  })

  it('switches text and document language immediately and keeps focus',async()=>{
    renderAt(overview)
    await screen.findByText('继续研究')
    const english=screen.getByRole('button',{name:'English'})
    english.focus();fireEvent.click(english)
    expect(screen.getByText('Continue research')).toBeInTheDocument()
    expect(screen.queryByText('继续研究')).toBeNull()
    expect(document.documentElement.lang).toBe('en')
    expect(document.activeElement).toBe(english)
  })

  it('persists the choice across a remount',async()=>{
    renderAt(overview)
    fireEvent.click(await screen.findByRole('button',{name:'English'}))
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en')
    cleanup();syncLocale();renderAt(overview)
    expect(await screen.findByText('Continue research')).toBeInTheDocument()
  })

  it('treats an invalid stored value as Chinese',async()=>{
    window.localStorage.setItem(STORAGE_KEY,'fr');syncLocale();renderAt(overview)
    expect(await screen.findByText('继续研究')).toBeInTheDocument()
  })
})

describe('dates and exam truthfulness',()=>{
  const event=(patch:Partial<DeadlineEvent>)=>({datePrecision:'exact',originalLocalDatetime:'2027-03-28T03:30',originalTimezone:'Europe/Berlin',utcInstant:'2027-03-28T01:30:00Z',...patch}) as DeadlineEvent

  it('formats dates in the active locale',()=>{
    const value='2027-02-14T12:00:00Z'
    setLocale('zh-CN')
    expect(formatDate(value,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})).toBe('2027年2月14日')
    setLocale('en')
    expect(formatDate(value,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})).toBe('February 14, 2027')
  })

  it('never adds a time to unknown or date-only exam dates',()=>{
    setLocale('zh-CN')
    expect(describeExamDate({datePrecision:'unknown'})).toEqual({label:'日期未知',detail:'尚无确认日期'})
    expect(describeExamDate({datePrecision:'date-only',localDate:'2027-02-14'})).toEqual({label:'2027-02-14',detail:'日期已知，时间未知'})
  })

  it('keeps the same instant across the daylight-saving change in both languages',()=>{
    const options:Intl.DateTimeFormatOptions={timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}
    for(const locale of ['zh-CN','en'] as const){
      setLocale(locale)
      expect(dateFormatter(options).format(new Date('2027-03-28T01:30:00Z'))).toContain('03:30')
      expect(deadlineDisplay(event({})).original).toBe('2027-03-28 03:30 · Europe/Berlin')
    }
    setLocale('zh-CN')
    expect(deadlineDisplay(event({datePrecision:'date-only',utcInstant:undefined})).reason).toBe('仅有日期 · 时间和时区未知')
    expect(deadlineDisplay(event({datePrecision:'date-only',utcInstant:undefined})).precise).toBe(false)
  })

  it('localises stored error messages without losing their values',()=>{
    setLocale('zh-CN')
    expect(tm('Unknown IANA timezone: Mars/Base')).toBe('未知的 IANA 时区：Mars/Base')
    expect(tm('Something unexpected')).toBe('操作未完成：Something unexpected')
    setLocale('en')
    expect(tm('Something unexpected')).toBe('Something unexpected')
  })
})

describe('user data is never translated',()=>{
  afterEach(async()=>{await GlobalTaskService.reset()})
  it('shows a task title exactly as typed, even when it is a UI word',async()=>{
    await GlobalTaskService.create({projectId:'adaptive-agents',title:'Review',stage:'Experiments',taskType:'general'})
    renderAt('/tasks')
    expect((await screen.findAllByText('Review')).length).toBeGreaterThan(0)
    expect((await GlobalTaskService.list()).some(task=>task.title==='Review')).toBe(true)
  })
})

/* ---- coverage scanner ---- */
// Demo records live as literals in the service layer; they are data, so the scanner ignores them.
const sources=import.meta.glob(['../services/*.ts','../features/**/services/*.ts','!../**/*.test.ts'],{query:'?raw',import:'default',eager:true}) as Record<string,string>
const uiWords=new Set(Object.keys(en).filter(key=>(zhCN as Record<string,string>)[key]!==key))
const demoData=Object.values(sources).flatMap(source=>Array.from(source.matchAll(/'((?:[^'\\\n]|\\.){2,})'|"((?:[^"\\\n]|\\.){2,})"/g),match=>(match[1]??match[2]).replace(/\\(.)/g,'$1')))
// Demo literals that are spelled like a UI word and are stored data where they appear.
const dataSpelledLikeUi=['Method design','Literature review','Experiments','Paper writing','Robotics','Evaluation','Demo data','Abstract registration (Demo)','outline','false','Artifacts','Source']
// Names, units and formats that stay as they are in Chinese text.
const keep=['Personal Workspace','Research','English','Zotero','GitHub','MLflow','DVC','Aim','Markdown','Typora','PDF','DOI','arXiv','IANA','HTTP','HTTPS','HTML','SHA','MIME','CFP','ECTS','KGU','Testat','Klausur','Europe/Berlin','America/Los_Angeles','Winter','AoE','UTC','GMT','KB','MB','GB','ZIP','URL','ID','Hash','Module','TimeEntry','Git','GPU','track','Track','Demo','Workspace','https','evaluation','robotics','AI','RWTHonline','WS','Windows']
const masks=[...new Set([...demoData.filter(value=>!uiWords.has(value)&&/[A-Za-z]{2}/.test(value)),...dataSpelledLikeUi,...keep])].sort((a,b)=>b.length-a.length)

function visibleStrings(){
  const found:string[]=[]
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())found.push(walker.currentNode.textContent??'')
  for(const element of document.body.querySelectorAll('[aria-label],[title],[placeholder],[alt]'))for(const name of ['aria-label','title','placeholder','alt']){const value=element.getAttribute(name);if(value)found.push(value)}
  return found
}
function untranslated(text:string){
  let rest=text
  for(const mask of masks)if(rest.includes(mask))rest=rest.split(mask).join(' ')
  // identifiers, file names and MIME types (contain a digit, dot, slash, dash or underscore)
  rest=rest.replace(/\S*[0-9_./-]\S*/g,' ')
  return rest.match(/[A-Za-z]{2,}/g)
}

const routes=[
  '/research/venues/venue-atlas/opportunities/opp-atlas-main', '/research/submissions/submission-atlas-draft',
  ...['overview','literature','tasks','experiments','experiments/exp-evaluation','experiments/exp-evaluation/runs','experiments/exp-evaluation/runs/run-baseline','experiments/exp-evaluation/results','experiments/exp-evaluation/artifacts','experiments/exp-evaluation/notes','experiments/exp-evaluation/compare?runs=run-baseline,run-reflection','files','timeline','submissions'].map(path=>`${PROJECT}/${path}`),
  '/research/projects/empty-project/overview','/research/literature','/research/venues','/resources','/calendar','/tasks',
  '/study/courses',...['overview','materials','progress','exercises','exams'].map(section=>`${COURSE}/${section}`),
]

describe('Chinese coverage',()=>{
  it('keeps both dictionaries in step with no empty entry',()=>{
    expect(Object.keys(zhCN).sort()).toEqual(Object.keys(en).sort())
    for(const table of [en,zhCN])for(const value of Object.values(table))expect(value.trim()).not.toBe('')
    for(const key of Object.keys(en) as Array<keyof typeof en>){
      const params=(text:string)=>[...new Set(text.match(/\{\w+\}/g)??[])].sort()
      // {count} may be dropped or repeated by a translation, but no other placeholder can appear or vanish.
      expect(params(zhCN[key]),key).toEqual(params(en[key]))
    }
    expect(t('Retry')).toBe('重试')
  })

  it.each(routes)('has no untranslated UI text or fallback on %s',async route=>{
    renderAt(route);await settled()
    if(route.includes('/opportunities/')) expect(await screen.findByRole('complementary',{name:'投稿机会详情面板'})).toBeInTheDocument()
    if(route.startsWith('/research/submissions/')) expect(await screen.findByRole('complementary',{name:'投稿详情面板'})).toBeInTheDocument()
    expect(within(document.body).getByRole('group',{name:'语言'})).toBeInTheDocument()
    const leftovers=visibleStrings().filter(text=>untranslated(text)).map(text=>`${text} -> ${untranslated(text)!.join(',')}`)
    expect([...new Set(leftovers)]).toEqual([])
    expect([...fallbacks]).toEqual([])
  },15000)
})

function switchLanguage(name: '中文' | 'English') {
  const button = screen.getByRole('button', { name })
  button.focus()
  fireEvent.click(button)
  expect(button).toHaveFocus()
}

describe('research context across locales', () => {
  it('keeps all four missing resources disabled in both directions', async () => {
    renderAt('/research/projects/empty-project/overview')
    await screen.findByText('继续研究')
    const check = () => {
      const buttons = document.querySelectorAll('.context-grid button')
      expect(buttons).toHaveLength(4)
      buttons.forEach(button => expect(button).toBeDisabled())
    }
    check()
    switchLanguage('English')
    check()
    switchLanguage('中文')
    check()
  })

  it('opens a real note whose title starts with No ', () => {
    const title = 'No shortcuts'
    let opened = ''
    render(<ContinueResearch context={{ nextAction: '', note: { title, available: true } }}
      onInspect={item => { opened = item.data.title }} onResume={() => {}} />)
    const note = screen.getByRole('button', { name: /No shortcuts/ })
    expect(note).toBeEnabled()
    fireEvent.click(note)
    expect(opened).toBe(title)
  })

  it('updates the open folder inspector while preserving title and switcher focus', async () => {
    renderAt(overview)
    const title = 'Research / Adaptive Agents'
    const trigger = await screen.findByRole('button', { name: /Research \/ Adaptive Agents/ })
    trigger.focus()
    fireEvent.click(trigger)
    const panel = screen.getByRole('complementary', { name: '详情面板' })
    const check = (status: string) => {
      expect(within(panel).getByRole('heading', { name: title })).toBeInTheDocument()
      expect(panel.querySelector('dd')).toHaveTextContent(status)
    }
    check('不可用')
    switchLanguage('English')
    check('Unavailable')
    switchLanguage('中文')
    check('不可用')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(panel).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

it('scans the Chinese add resource dialog and unsupported protocol error', async () => {
  render(<AddResourceDialog onClose={() => {}} onAdded={() => {}} />)
  const dialog = within(screen.getByRole('dialog', { name: '添加资料' }))
  const scan = () => {
    expect(visibleStrings().filter(text => untranslated(text))).toEqual([])
    expect([...fallbacks]).toEqual([])
  }
  scan()
  fireEvent.click(dialog.getByText('添加外部链接'))
  fireEvent.change(dialog.getByLabelText('外部资料网址'), { target: { value: 'ftp://example.org' } })
  fireEvent.click(dialog.getByText('登记链接'))
  expect(await dialog.findByText('仅支持 HTTP 或 HTTPS 链接')).toBeInTheDocument()
  scan()
})
