import { ContinueResearch } from '../features/research/components/ContinueResearch'
import { AddResourceDialog } from '../features/research/resources/components/AddResourceDialog'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ts from 'typescript'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { ExperimentRepository } from '../features/research/experiments/services/experimentRepository'
import { PlanningService } from '../features/research/planning/services/planningService'
import { SubmissionService } from '../features/research/submissions/services/submissionService'
import { StudyCourseService } from '../features/study/services/studyCourseService'
import { StudyExamService } from '../features/study/services/studyExamService'
import { describeExamDate } from '../features/study/services/examDates'
import { deadlineDisplay } from '../features/research/submissions/services/deadlineTime'
import type { DeadlineEvent } from '../features/research/submissions/types'
import { GlobalTaskService } from '../services/globalTaskService'
import { dateFormatter, fallbacks, formatDate, getLocale, setLocale, STORAGE_KEY, syncLocale, t, td, tm } from '.'
import { en } from './locales/en'
import { zhCN } from './locales/zh-CN'
import { patterns } from './patterns'

const PROJECT='/research/projects/adaptive-agents'
const COURSE='/study/courses/offering-system-theory-ws26'
const overview=`${PROJECT}/overview`
const renderAt=(route:string)=>render(<MemoryRouter initialEntries={[route]}><App/></MemoryRouter>)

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
// Read only the fixture declarations. Service implementation strings are never data exemptions.
const fixtureDeclarations: Record<string, readonly string[]> = {
  '../features/research/services/researchProjectService.ts': ['projectMetadata', 'emptyProject'],
  '../features/research/experiments/services/experimentRepository.ts': ['initialExperiments', 'initialRuns'],
  '../features/research/literature/services/literatureService.ts': ['initialPapers', 'snapshot'],
  '../features/research/planning/services/planningService.ts': ['initialStages', 'initialMilestones', 'events'],
  '../features/research/submissions/services/submissionService.ts': [
    'venues', 'editions', 'tracks', 'evidence', 'deadlines', 'requirementSnapshots', 'opportunities', 'outputs',
    'seedTargets', 'seedSubmissions',
  ],
  '../features/study/services/studyCourseService.ts': ['initial', 'sections'],
  '../services/globalResourceService.ts': ['initialResources'],
  '../services/globalTaskService.ts': ['seedTasks'],
}
const sources = import.meta.glob(['../services/*.ts', '../features/**/services/*.ts', '!../**/*.test.ts'],
  { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const fixtureData = new Set(Object.entries(fixtureDeclarations).flatMap(([path, declarations]) => {
  const blocks = sources[path].split(/\n(?=(?:export )?(?:const|type|function|interface) )/)
  return blocks.filter(block => declarations.some(name => block.startsWith(`const ${name}:`) ||
    block.startsWith(`const ${name}=`))).flatMap(block => Array.from(
      block.matchAll(/'((?:[^'\\\n]|\\.){2,})'|"((?:[^"\\\n]|\\.){2,})"/g),
      match => match[1] ?? match[2],
    ))
}))
const fixtureIds = new Set([...fixtureData].filter(text => /^[a-z][a-z0-9]*(?:[-_:][a-z0-9]+)+$/.test(text)))
const technicalTerms = [
  'Personal Workspace', 'Zotero', 'GitHub', 'MLflow', 'DVC', 'Aim', 'Markdown', 'Typora', 'PDF', 'DOI', 'arXiv',
  'IANA', 'HTTP', 'HTTPS', 'HTML', 'SHA', 'MIME', 'CFP', 'ECTS', 'KGU', 'Testat', 'Klausur', 'AoE', 'UTC', 'GMT',
  'KB', 'MB', 'GB', 'ZIP', 'URL', 'ID', 'Hash', 'TimeEntry', 'Git', 'GPU', 'AI', 'RWTHonline', 'WS', 'Windows',
]
const properTerms = new RegExp(`\\b(?:${technicalTerms.join('|')})\\b`, 'g')
const dataNodes = [
  '.project-header :is(h1,p,.tag)', '.breadcrumbs', '.context-grid button strong',
  '.overview-grid :is(strong,small,.resume-title,.continue-card p)',
  '.course-card :is(h2,h3,p,.course-code)', '.study-library .course-term h2', '.course-header :is(h1,p)',
  '.exam-card strong', '.study-module-toolbar h2', '.course-exam-summary h2', '.study-overview-grid h2', '.learning-unit-row strong',
  '.literature-main :is(td,.paper-card,.collection-picker option,.literature-toolbar option)',
  '.literature-layout .collection-nav button span',
  '.experiment-cards :is(h3,strong,small,p,.tag)', '.experiment-table td', '.experiment-detail-header :is(h2,p,.tag)',
  '.experiment-panel :is(strong,p,li,dd,small,a)', '.experiment-detail .eyebrow', '.experiment-toolbar option',
  '.runs-page :is(strong,small,td)', '.observation :is(strong,p)', '.artifact-library :is(strong,small)',
  '.run-inspector :is(h2,h3,dd,strong,textarea,.observation, label span, .kv-row span, .metric-record span)',
  '.compare-table td', '.compare-cards :is(strong,small,span)', '.metric-bar :is(span,strong)',
  '.venue-table td', '.venue-card-main :is(h3,p,.eyebrow)',
  '.submission-inspector :is(h2,dd,.inspector-subtitle,.fit-row span,.deadline-detail small,.official-req,.requirement-row strong,.evidence-row small,.revision-history span,.status-event small,option)',
  '.target-card :is(strong,small,h4), .submission-history-row h4', '.output-group :is(h3,p)',
  '.task-table td', '.task-mobile-card :is(strong,small)', '.task-card :is(strong,small), .backlog-card strong', '.task-toolbar select option',
  '.resource-table td', '.resource-card :is(strong,small)', '.library-summary h2',
  '.timeline-module :is(.deadline-detail strong,.stage-dates input)', 'dd.mono',
  '.calendar-page :is(option,.calendar-item strong)',
  '.calendar-item h3', '.agenda-item.fixed > span > strong', '.agenda-item > span > strong', '.review-table td:first-child',
  '.schedule-backlog > button > :is(strong,small)',
].join(',')
const attributeNames = ['aria-label', 'title', 'placeholder', 'alt']
type Fragment = { text: string; element: Element; node?: Node; attribute?: string }

function visibleStrings(): Fragment[] {
  const found: Fragment[] = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    const { parentElement, textContent } = node
    if (parentElement && textContent?.trim() && !parentElement.closest('[hidden],script,style')) {
      found.push({ text: textContent, element: parentElement, node })
    }
  }
  for (const element of document.body.querySelectorAll('[aria-label],[title],[placeholder],[alt]')) {
    if (element.closest('[hidden]')) continue
    for (const attribute of attributeNames) {
      const text = element.getAttribute(attribute)
      if (text) found.push({ text, element, attribute })
    }
  }
  return found
}

/** "<venue> · <event>": the venue is demo data, the event name belongs to the app and must be translated. */
const deadlineTitles = '.milestone-row strong, .calendar-item h3, .agenda-item.fixed > span > strong'

function isFixtureValue(text: string, element: Element) {
  const value = text.replace(/^(?:·\s*)|(?:\s*·)$/g, '').trim()
  if (fixtureData.has(value)) return true
  const separator = value.lastIndexOf(' · ')
  if (separator >= 0 && element.matches(deadlineTitles)) {
    return fixtureData.has(value.slice(0, separator)) && !/[A-Za-z]/.test(value.slice(separator))
  }
  if (element.matches('.evidence-row small')) {
    const verifier = value.match(/^(.+) 于 [\d/]+ 核实$/)?.[1]
    if (verifier && fixtureData.has(verifier)) return true
  }
  if (element.matches('.metric-bar strong, .compare-cards span, .metric-record span')) {
    const unit = value.match(/^[\d.]+\s+(.+)$/)?.[1]
    if (unit && fixtureData.has(unit)) return true
  }
  if (element.matches('.status-event small') && fixtureData.has(value.split(' · ').at(-1) ?? '')) return true
  const composite = value.replace(/\s\+\d+$/, '').split(/ · |, /)
  if (composite.length > 1 && composite.every(part => fixtureData.has(part))) return true
  return element.closest('.run-inspector') !== null && /^(true|false)$/.test(value)
}

function isFixtureLabel(value: string, element: Element) {
  const templates: [string, RegExp][] = [
    ['.experiment-table button', /^归档 (.+)$/],
    ['.star-button', /^(?:取消关注|关注) (.+)$/],
    ['.runs-page input', /^选择(?:卡片)? (.+)$/],
    ['.task-table select', /^(?:任务状态：(.+)|(.+) 的状态)$/],
    ['.task-table a, .task-mobile-card a', /^打开所属项目：(.+)$/],
    ['.timeline-stage input, .timeline-stage select', /^(.+) 的(?:顺序|开始日期|结束日期|阶段状态)$/],
  ]
  return templates.some(([selector, template]) => {
    if (!element.matches(selector)) return false
    const name = value.match(template)?.slice(1).find(Boolean)
    return name !== undefined && fixtureData.has(name)
  })
}

const interactiveText = 'button,a[href],input,select,textarea,option,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]:not([tabindex^="-"]),[role~="button"],[role~="link"],[role~="menuitem"],[role~="tab"],[role~="option"],[role~="checkbox"],[role~="radio"],[role~="switch"],[role~="combobox"],[role~="slider"],[role~="spinbutton"],[role~="textbox"],[role~="treeitem"],[role~="menuitemcheckbox"],[role~="menuitemradio"]'

const displayDataFields = [
  '.venue-table tbody > tr > td:first-child > :is(strong,small)',
  '.literature-main .paper-table td > .paper-title-cell > :is(strong,small)',
  '.literature-main .paper-table td > .table-tags > span',
  '.planning-main .task-table tbody > tr > td:first-child > strong',
  '.experiment-table tbody > tr > td:first-child > :is(strong,small)',
  '.resource-table tbody > tr > td:first-child > span > strong',
].join(',')

// These controls display data as part of their label. Only the named field and its direct
// structure qualify. A nested interactive element becomes the nearest control and fails the pair.
const controlDataFields: [control: string, field: string][] = [
  ['button.learning-unit-row','.learning-unit-row > strong,.learning-unit-row > span > strong'],
  ['.literature-main button.paper-card','button.paper-card > :is(strong,p,small)'],
  ['.collection-nav button.collection-item','.collection-nav button.collection-item > span:nth-child(2)'],
  ['.literature-main .paper-table tbody > tr[tabindex="0"]',
    '.paper-table tbody > tr > td > .paper-title-cell > :is(strong,small),.paper-table tbody > tr > td > .table-tags > span'],
  ['.overview-grid button.resume-title','.overview-grid button.resume-title'],
  ['button.context-item','.context-grid button.context-item > span:nth-child(2) > strong'],
  ['button.action-row','.action-list button.action-row > .action-main > :is(strong,small)'],
  ['button.paper-row','.paper-list button.paper-row > .paper-main > :is(strong,small)'],
  ['button.global-task-title','.task-table button.global-task-title > strong'],
  ['button.task-mobile-card','.task-mobile-list button.task-mobile-card > :is(strong,small)'],
  ['.backlog-card button','.backlog-card > button > span > strong'],
  ['.experiment-cards > button','.experiment-cards > button > :is(strong,p,small)'],
  ['button.run-summary-row','button.run-summary-row > span > strong'],
  ['.run-cards > button','.runs-page .run-cards > button > strong'],
  ['a.experiment-link-row','a.experiment-link-row > span > strong'],
  ['.experiment-panel > dl > dd > a[href*="/literature?paper="]','.experiment-panel > dl > dd > a'],
  ['.manual-run-fields textarea','.run-inspector .manual-run-fields label > textarea'],
  ['button.venue-card-main','.venue-cards button.venue-card-main > :is(h3,p,.eyebrow)'],
  ['button.target-card','.target-grid button.target-card > :is(h4,p,.risk-note)'],
  ['button.resource-card','.resource-mobile-list button.resource-card > small,.resource-mobile-list button.resource-card > div:first-child > span > strong'],
  ['button.exam-card','.exam-card-grid button.exam-card > .exam-card-head > strong'],
  ['button.agenda-item','button.agenda-item > span > strong'],
  ['.schedule-backlog > button','.schedule-backlog > button > strong'],
]

function isRunSummaryUnit(node: Node | undefined) {
  if (!node || node !== node.parentNode?.lastChild) return false
  const separator = node.previousSibling
  const amount = separator?.previousSibling
  // The run summary renders its numeric measurement, separating space, and unit as
  // sibling text nodes. Status, source, and the no-metric fallback are UI fragments.
  return separator?.nodeType === Node.TEXT_NODE && separator.textContent === ' ' &&
    amount?.nodeType === Node.TEXT_NODE && /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(amount.textContent ?? '')
}

function isDataField(element: Element, node: Node | undefined) {
  if (!element.closest(dataNodes)) return false
  const control = element.closest(interactiveText)
  if (!control) return element.matches(dataNodes) || element.matches(displayDataFields)
  if (control === element && element.matches('option')) return element.matches(dataNodes)
  if (control.matches('button.run-summary-row') && element.matches('button.run-summary-row > span > small')) {
    return isRunSummaryUnit(node)
  }
  // "<stage> · due date unchanged": only the leading stage name is data.
  if (element.matches('.schedule-backlog > button > small')) return node === element.firstChild
  return controlDataFields.some(([owner, field]) => control.matches(owner) && element.matches(field))
}

type ScanContext = { route: string; container: Element }

function isResourceTitle({ text, element, node, attribute }: Fragment, context?: ScanContext) {
  if (attribute || !node || context?.route !== overview || !context.container.contains(element) ||
      !element.isConnected || node.nodeType !== Node.TEXT_NODE || node.parentElement !== element ||
      !element.closest(dataNodes) || !isFixtureValue(text, element)) return false

  const { ready, rows } = readProjection(context.container)
  if (!ready) return false
  const index = rows.findIndex(row => row.strong === element)
  if (index < 0) return false
  const { link } = rows[index]
  const [, title] = quickResources[index]
  const span = element.parentElement
  const disguised = '[role],[tabindex],[contenteditable]'
  return span?.parentElement === link && element.closest(interactiveText) === link &&
    ![link, span, element].some(part => part.matches(disguised)) &&
    element.firstChild === node && node.nodeValue === title && text === title &&
    element.textContent === title && fixtureData.has(title)
}

function untranslated(fragment: Fragment, context?: ScanContext) {
  const { text, element, node, attribute } = fragment
  const value = text.trim()
  if (element.matches('.language-switch button[lang="en"]') &&
      (value === 'English' || (attribute === 'aria-label' && /^English（(?:详情|导入)语言）$/.test(value)))) return null
  if (!attribute) {
    // A malformed resource link must not regain the generic overview strong exemption.
    if (element.closest('.quick-resources, .quick-resource-list')) {
      if (isResourceTitle(fragment, context)) return null
    } else if (isDataField(element, node) && isFixtureValue(value, element)) return null
  }
  if (attribute === 'aria-label' && isFixtureLabel(value, element)) return null
  if (attribute === 'placeholder' && value === 'https://…') return null
  const rest = value
    .replace(/\b(?:https?|workspace):\/\/[^\s，。）》]+/g, ' ')
    .replace(/\b(?:[A-Za-z]+\/[A-Za-z_]+)(?:\/[A-Za-z_]+)?\b/g, match => {
      try { Intl.DateTimeFormat('en', { timeZone: match }); return ' ' } catch { return match }
    })
    .replace(/\b[\w-]+(?:\.[\w-]+)*\.(?:md|pdf|json|ya?ml|csv|zip|txt|docx|html|py|png|jpe?g)\b/gi, ' ')
    .replace(/\b(?:application|text|image)\/[a-z\d.+-]+\b/gi, ' ')
    .replace(/\b[a-z\d]+(?:[-_:][a-z\d]+)+\b/gi, match => fixtureIds.has(match) ? ' ' : match)
    .replace(/\b[0-9a-f]{8,40}\b/gi, match => [...fixtureData].some(value => value.startsWith(match)) ? ' ' : match)
    .replace(properTerms, ' ')
  return rest.match(/[A-Za-z]{2,}/g)
}

function languageLeaks(results = visibleStrings().map(fragment => ({ fragment, words: untranslated(fragment) }))) {
  return [...new Set(results.flatMap(({fragment, words}) => {
    const { text, element, attribute } = fragment
    const location = element.className && typeof element.className === 'string'
      ? `${element.localName}.${element.className.trim().replace(/ +/g, '.')}` : element.localName
    return words ? [`${location}${attribute ? `[${attribute}]` : ''}: ${text.trim()} -> ${words.join(',')}`] : []
  }))]
}

const quickResources = [
  ['resource-eval-config', 'evaluation-config.yaml'],
  ['resource-run-report', 'baseline-results.csv'],
  ['resource-run-log', 'pilot-run.log'],
  ['resource-external-metrics', 'MLflow metrics snapshot'],
] as const

const resourceHref = (id: string) => `${PROJECT}/files?resourceId=${encodeURIComponent(id)}`
const resourceCard = '.overview-grid > section.card.quick-resources'

function readProjection(root: Element) {
  const cards = root.querySelectorAll(resourceCard)
  const lists = root.querySelectorAll(`${resourceCard} > div.quick-resource-list`)
  const links = Array.from(lists[0]?.children ?? [])
  const rows = links.map(link => {
    const spans = link.querySelectorAll(':scope > span')
    const span = spans[0]
    const strong = span?.firstElementChild
    const valid = link.matches('a[href]') && spans.length === 1 && span.children.length === 2 &&
      strong?.matches('strong') && strong.nextElementSibling?.matches('small') &&
      strong.childNodes.length === 1 && strong.firstChild?.nodeType === Node.TEXT_NODE
    return { link, strong, href: link.getAttribute('href'), title: strong?.textContent, valid }
  })
  const ready = root.isConnected && cards.length === 1 && lists.length === 1 &&
    rows.length === quickResources.length && quickResources.every(([id, title], index) => {
      const row = rows[index]
      return row.valid && row.href === resourceHref(id) && row.title === title
    })
  return { ready, rows }
}

function checkProjection(root: Element, phase: string) {
  const { ready, rows } = readProjection(root)
  const snapshot = {phase, time: performance.now(), rows: rows.map(({ href, title }) => ({ href, title })), fallbacks: [...fallbacks]}
  console.info('QuickResources', JSON.stringify(snapshot))
  expect(ready, JSON.stringify(snapshot)).toBe(true)
  return rows
}

function assertCoverage(leaks: string[], missing: string[]) {
  expect({ leaks, fallbacks: missing }).toEqual({ leaks: [], fallbacks: [] })
}

/** A stored UTC instant such as 2026-11-16T09:00:00Z shown as is. */
const rawInstant = /\d{2}:\d{2}(:\d{2}(\.\d+)?)?Z\b/
const EXPERIMENT = `${PROJECT}/experiments/exp-evaluation`
const routes: Array<[route: string, ready: string, tab?: string]> = [
  ['/research/venues/venue-atlas/opportunities/opp-atlas-main', '.submission-inspector'],
  ['/research/submissions/submission-atlas-draft', '.deep-link-stage .submission-inspector'],
  [overview, '.context-grid'],
  [`${PROJECT}/literature`, '.library-summary'],
  [`${PROJECT}/tasks`, '.task-toolbar'],
  [`${PROJECT}/experiments`, '.experiment-list-page'],
  [EXPERIMENT, '.experiment-detail'],
  [`${EXPERIMENT}?tab=runs`, '.runs-page tbody tr', '运行记录'],
  [`${EXPERIMENT}/runs/run-baseline`, '.inspector-shell'],
  [`${EXPERIMENT}?tab=results`, '.results-intro h3', '结果'],
  [`${EXPERIMENT}?tab=artifacts`, '.artifact-library article', '产物'],
  [`${EXPERIMENT}?tab=notes`, '.experiment-panel .observation', '备注'],
  [`${EXPERIMENT}/compare?runs=run-baseline,run-reflection`, '.experiment-detail .module-heading'],
  [`${PROJECT}/files`, '.resource-table'],
  [`${PROJECT}/timeline`, '.timeline-module'],
  [`${PROJECT}/submissions`, '.submission-layout'],
  ['/research/projects/empty-project/overview', '.context-grid'],
  ['/research/literature', '.library-summary'],
  ['/research/venues', '.venue-table'],
  ['/resources', '.resource-table'],
  ['/calendar', '.calendar-page :is(.calendar-agenda,.empty-state)'],
  ['/tasks', '.global-tasks-main'],
  ['/study/courses', '.study-library .course-card'],
  [`${COURSE}/overview`, '.study-overview-grid'],
  [`${COURSE}/materials`, '.materials-page'],
  [`${COURSE}/progress`, '.learning-unit-list,.study-progress-summary'],
  [`${COURSE}/exercises`, '.study-module-toolbar form'],
  [`${COURSE}/exams`, '.exam-create-form'],
] as const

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

  it.each(routes)('has no untranslated UI text or fallback on %s', async (route, selector, tab) => {
    const { container } = renderAt(route)
    await waitFor(() => {
      if (route === overview) checkProjection(container, 'wait')
      expect(container.querySelector(selector)).toBeInTheDocument()
    }, { timeout: 4000 })
    if (route.includes('/opportunities/')) expect(await screen.findByRole('complementary', { name: '投稿机会详情面板' })).toBeInTheDocument()
    if (route.startsWith('/research/submissions/')) expect(await screen.findByRole('complementary', { name: '投稿详情面板' })).toBeInTheDocument()
    if (typeof tab === 'string') {
      expect(within(document.querySelector<HTMLElement>('.experiment-subtabs')!).getByRole('button', { name: tab })).toHaveClass('active')
      expect(document.querySelector('.library-state.error')).toBeNull()
    }
    if (tab === '运行记录') expect(document.querySelector(selector)).toHaveTextContent('Baseline · no reflection')
    if (tab === '产物') expect(document.querySelector('.artifact-library')).toHaveTextContent('evaluation-config.yaml')
    if (tab === '结果') expect(screen.getByRole('heading', { name: '结果' })).toBeInTheDocument()
    if (tab === '备注') expect(screen.getByRole('heading', { name: '笔记与观察' })).toBeInTheDocument()
    if (route === '/research/venues') expect(screen.getByRole('columnheader', { name: '投稿方向' })).toBeInTheDocument()
    expect(within(document.body).getByRole('group', { name: '语言' })).toBeInTheDocument()
    expect(getLocale()).toBe('zh-CN')
    if (route === '/research/projects/empty-project/overview') {
      expect(container.querySelectorAll('.quick-resource-list a')).toHaveLength(0)
    }
    const rows = route === overview ? checkProjection(container, 'scan') : []
    const context = { route, container }
    const results = visibleStrings().map(fragment => ({ fragment, words: untranslated(fragment, context) }))
    const leaks = languageLeaks(results)
    const missing = [...fallbacks]
    expect(results.filter(({ fragment }) => rawInstant.test(fragment.text)).map(({ fragment }) => fragment.text)).toEqual([])
    if (route === overview) {
      const titles = rows.map(({ strong }) => {
        const matches = results.filter(({ fragment }) => fragment.node === strong?.firstChild)
        expect(matches).toHaveLength(1)
        const eligible = isResourceTitle(matches[0].fragment, context)
        expect(eligible).toBe(true)
        return { title: matches[0].fragment.text, eligible, words: matches[0].words }
      })
      console.info('Overview scan', JSON.stringify({time: performance.now(), titles, leaks, missing}))
    }
    assertCoverage(leaks, missing)
  }, 15000)

  it('reports the invalid experiment path in both languages', async () => {
    renderAt(EXPERIMENT + '/results')
    const error = await screen.findByRole('heading', { name: '实验页面不存在' })
    expect(document.querySelector('.results-intro')).toBeNull()
    switchLanguage('English')
    expect(error).toHaveTextContent('Experiment route not found')
    expect(document.querySelector('.results-intro')).toBeNull()
  })

  it.each(['Track', 'track', 'Source', 'Artifacts', 'Experiments', 'Research', 'Review-008', 'Review/008', 'Read_Now'])(
    'reports untranslated UI text and accepts the same literal in a marked user title: %s', label => {
      render(<><button title={label}>{label}</button><input placeholder={label}/><button className="learning-unit-row"><strong>{label}</strong></button></>)
      // The fixture is a user-supplied title at the same DOM site as real learning units.
      const alreadyFixture = fixtureData.has(label)
      fixtureData.add(label)
      const leaked = visibleStrings().filter(item => item.text === label && untranslated(item))
      if (!alreadyFixture) fixtureData.delete(label)
      expect(leaked.map(({ element, attribute }) => [element.localName, attribute])).toEqual([
        ['button', undefined], ['button', 'title'], ['input', 'placeholder'],
      ])
    },
  )
  it.each(['Source', 'Artifacts', 'Experiments', 'Read_Now'])('separates data and controls in the same literature cell for %s', value => {
    const mark = (id: string) => ({ 'data-case': id })
    render(<><section className="literature-main"><table><tbody><tr>
      <td {...mark('leaf')}>{value}</td>
      <td><span {...mark('unmarked')}>{value}</span><button {...mark('button')}>{value}</button>
        <button><span {...mark('nested')}>{value}</span></button>
        <button {...mark('attributes')} aria-label={value} title={value}>{value}</button>
        <input {...mark('placeholder')} placeholder={value}/><img {...mark('alt')} alt={value}/>
        <span role="link"><span {...mark('role')}>{value}</span></span></td>
      <td><button><span {...mark('moved-to-button')}>{value}</span></button></td>
      <td {...mark('moved-to-leaf')}>{value}</td>
    </tr></tbody></table></section><button {...mark('bare')}>{value}</button></>)
    const matches = visibleStrings().filter(fragment => fragment.text === value && untranslated(fragment))
    const got = matches.map(({element,attribute}) => [element.getAttribute('data-case'), attribute ?? 'text'])
    const expected = [
      ['unmarked','text'], ['button','text'], ['nested','text'], ['attributes','text'], ['role','text'],
      ['moved-to-button','text'], ['bare','text'],
      ['attributes','aria-label'], ['attributes','title'], ['placeholder','placeholder'], ['alt','alt'],
    ]
    if (value === 'Read_Now') expected.push(['leaf','text'], ['moved-to-leaf','text'])
    expect(got.sort()).toEqual(expected.sort())
  })

  it('preserves explicit fields without granting exceptions to their interactive descendants', () => {
    render(<><aside className="submission-inspector"><span className="official-req">Artifacts</span>
      <span className="manual-req">Source</span></aside>
      <table className="task-table"><tbody><tr><td>Experiments</td></tr></tbody></table>
      <div className="literature-main"><table className="paper-table"><tbody><tr><td>
        <div className="paper-title-cell"><strong>Source</strong><span>Artifacts</span>
          <a href="#"><strong>Experiments</strong></a></div></td></tr></tbody></table></div></>)
    expect(visibleStrings().filter(fragment => untranslated(fragment)).map(fragment => fragment.text))
      .toEqual(['Source','Artifacts','Experiments'])
  })

  it('requires the original data position and value even for a run name', () => {
    render(<><div id="ordinary-runs">
      <button className="run-summary-row"><span><strong>Source</strong></span></button>
    </div><section className="experiment-panel">
      <button className="run-summary-row"><span><strong>Source</strong></span></button>
      <button className="run-summary-row"><span><strong>Read_Now</strong></span></button>
    </section></>)
    const fields = visibleStrings().filter(({element}) => element.matches('.run-summary-row strong'))
    expect(fields.map(fragment => [fragment.text, untranslated(fragment)])).toEqual([
      ['Source', ['Source']], ['Source', null], ['Read_Now', ['Read', 'Now']],
    ])
  })

  it('checks mixed run summary UI separately from the original numeric unit', () => {
    const summary = (id: string, status: string, source: string, metric: number | string, unit: string) =>
      <button className="run-summary-row"><span><strong>Structured reflection</strong>
        <small data-case={id}>{status} · {source} · {metric} {unit}</small></span></button>
    render(<section className="experiment-panel">
      {summary('measured', 'Source', 'Artifacts', 0.71, 'ratio')}
      {summary('unmeasured', '已完成', '手动', 'Experiments', '')}
      {summary('invalid-unit', '已完成', '手动', 0.71, 'Read_Now')}
    </section>)
    const fields = visibleStrings().filter(({element, text}) =>
      element.matches('small[data-case]') && /[a-z]/i.test(text))
    expect(fields.map(fragment => [fragment.element.getAttribute('data-case'), fragment.text, untranslated(fragment)]))
      .toEqual([
        ['measured', 'Source', ['Source']], ['measured', 'Artifacts', ['Artifacts']], ['measured', 'ratio', null],
        ['unmeasured', 'Experiments', ['Experiments']], ['invalid-unit', 'Read_Now', ['Read', 'Now']],
      ])
  })

  it('preserves real run fixture labels and metric units on the experiment overview', async () => {
    renderAt(EXPERIMENT)
    const name = await screen.findByText('Structured reflection', { selector: '.run-summary-row strong' })
    const summary = name.closest('button')?.querySelector('small')
    expect(summary).toHaveTextContent('0.71 ratio')
    const fields = visibleStrings().filter(({element, text}) => element === name ||
      (element === summary && text === 'ratio'))
    expect(fields.map(fragment => [fragment.text, untranslated(fragment)]))
      .toEqual([['Structured reflection', null], ['ratio', null]])
  })

  it.each(['Source', 'Artifacts', 'Experiments', 'Read_Now'])(
    'tracks the data field and controls before and after a same-cell swap for %s', value => {
      const {container} = render(<><section className="literature-main"><table className="paper-table"><tbody><tr><td>
        <div className="paper-title-cell"><strong data-case="field">{value}</strong>
          <span data-case="unmarked">{value}</span></div>
        <button data-case="direct" title={value} aria-label={value}>{value}</button>
        <button data-case="nested-control"><strong data-case="nested">{value}</strong></button>
        <input data-case="input" placeholder={value}/><img data-case="image" alt={value}/>
      </td></tr></tbody></table></section><button data-case="bare">{value}</button></>)
      const field = container.querySelector('[data-case="field"]')!
      const nested = container.querySelector('[data-case="nested"]')!
      expect(field.closest('td')).toBe(nested.closest('td'))
      const hits = () => visibleStrings().filter(fragment => fragment.text === value && untranslated(fragment))
        .map(({element, attribute}) => [element.getAttribute('data-case'), attribute ?? 'text']).sort()
      const common = [
        ['unmarked', 'text'], ['direct', 'text'], ['direct', 'title'], ['direct', 'aria-label'],
        ['input', 'placeholder'], ['image', 'alt'], ['bare', 'text'],
      ]
      expect(hits()).toEqual([...common, ['nested', 'text'],
        ...(value === 'Read_Now' ? [['field', 'text']] : [])].sort())

      const control = nested.parentElement!
      field.replaceWith(nested)
      control.append(field)
      expect(field.closest('td')).toBe(nested.closest('td'))
      expect(hits()).toEqual([...common, ['field', 'text'],
        ...(value === 'Read_Now' ? [['nested', 'text']] : [])].sort())
    },
  )

})

describe('quick resource title identity', () => {
  function projection() {
    const { container } = render(<div className="overview-grid"><section className="card quick-resources">
      <div className="quick-resource-list">{quickResources.map(([id, title]) =>
        <a key={id} href={resourceHref(id)}><span><strong>{title}</strong><small>来源</small></span></a>)}</div>
    </section></div>)
    const context = { container, route: overview }
    const links = [...container.querySelectorAll('a')]
    const fields = links.map(link => link.querySelector('strong')!)
    const fragment = (element: Element) => visibleStrings().find(item => item.element === element && !item.attribute)!
    return { context, links, fields, fragment }
  }

  it('rejects missing, duplicate, reordered and extra rows, including formatted filenames', () => {
    const { context, links, fields, fragment } = projection()
    const list = links[0].parentElement!
    for (const invalid of [[], links.slice(1), [links[0], links[0].cloneNode(true), ...links.slice(2)],
      [links[1], links[0], ...links.slice(2)], [...links, links[0].cloneNode(true)]]) {
      list.replaceChildren(...invalid)
      expect(readProjection(context.container).ready).toBe(false)
      for (const field of fields.filter(item => item.isConnected)) {
        expect(isResourceTitle(fragment(field), context)).toBe(false)
      }
    }
  })

  it('requires the current root, project, exact raw href and ordered original title', () => {
    const { context, links, fields, fragment } = projection()
    expect(isResourceTitle(fragment(fields[2]), { ...context, route: overview + '?other' })).toBe(false)
    expect(isResourceTitle(fragment(fields[2]), { ...context, container: document.createElement('div') })).toBe(false)
    for (const [index, [id, title]] of quickResources.entries()) {
      const link = links[index]
      const field = fields[index]
      const href = resourceHref(id)
      const other = quickResources[(index + 1) % quickResources.length]
      const reject = () => {
        const item = fragment(field)
        expect(readProjection(context.container).ready).toBe(false)
        expect(isResourceTitle(item, context)).toBe(false)
        if (item.text.trim() === quickResources[2][1]) expect(untranslated(item, context)).toEqual(['pilot','run','log'])
        if (item.text.trim() === quickResources[3][1]) expect(untranslated(item, context)).toEqual(['metrics','snapshot'])
      }
      for (const wrong of [null, '', resourceHref('unknown'), resourceHref(other[0]),
        href.replace('adaptive-agents','other'), href.replace('resource-', '%72esource-'),
        href.split('?')[0], href + '#extra', href + '&other=1', href + '&resourceId=' + id, 'https://example.org' + href]) {
        if (wrong === null) link.removeAttribute('href')
        else link.setAttribute('href', wrong)
        reject()
      }
      link.setAttribute('href', href)
      for (const wrong of [other[1], title + ' ', 'Read_Now']) {
        field.textContent = wrong
        reject()
      }
      field.textContent = title
      expect(isResourceTitle(fragment(field), context)).toBe(true)
    }
  })

  it.each([2, 3])('only exempts the original text node for row index %i', index => {
    const { context, links, fields, fragment } = projection()
    const field = fields[index]
    const link = links[index]
    const span = field.parentElement!
    const title = quickResources[index][1]
    const words = index === 2 ? ['pilot','run','log'] : ['metrics','snapshot']
    const checkAction = (element: Element) => {
      const item = fragment(element)
      expect(isResourceTitle(item, context)).toBe(false)
      expect(untranslated(item, context)).toEqual(words)
    }
    for (const part of [link, span, field]) {
      for (const [name, value] of [['role','button'], ['tabindex','0'], ['contenteditable','true']]) {
        part.setAttribute(name, value)
        checkAction(field)
        part.removeAttribute(name)
      }
    }
    const card = link.closest('section')!
    for (const tag of ['button','a','span','small','strong']) {
      const misplaced = document.createElement(tag)
      if (tag === 'a') misplaced.setAttribute('href', '/unrelated')
      misplaced.textContent = title
      card.append(misplaced)
      checkAction(misplaced)
      misplaced.remove()
    }
    const status = span.querySelector('small')!
    status.textContent = title
    checkAction(status)
    for (const tag of ['button','span','em']) {
      const wrapper = document.createElement(tag)
      if (tag === 'span') wrapper.setAttribute('role','button')
      wrapper.textContent = title
      field.replaceChildren(wrapper)
      checkAction(wrapper)
    }
    field.replaceChildren(document.createTextNode(title), document.createTextNode(' '))
    checkAction(field)
    field.textContent = title
    const action = document.createElement('button')
    const other = document.createElement('strong')
    other.textContent = title
    action.append(other)
    card.append(action)
    for (const name of attributeNames) field.setAttribute(name, title)
    const attributes = visibleStrings().filter(item => item.element === field && item.attribute)
    expect(attributes.map(item => [item.attribute, item.text, untranslated(item, context)]))
      .toEqual(attributeNames.map(name => [name, title, words]))
    expect(isResourceTitle(fragment(field), context)).toBe(true)
    checkAction(other)
    field.replaceWith(other)
    action.append(field)
    checkAction(field)
    expect(isResourceTitle(fragment(other), context)).toBe(true)
    other.replaceWith(field)
    action.append(other)
    expect(isResourceTitle(fragment(field), context)).toBe(true)
    checkAction(other)
  })

  it('fails either independent coverage check', () => {
    expect(() => assertCoverage([], ['missing'])).toThrow()
    expect(() => assertCoverage(['leak'], [])).toThrow()
  })
})

function switchLanguage(name: '中文' | 'English') {
  const button = within(screen.getByRole('group', { name: /^(Language|语言)$/ })).getByRole('button', { name })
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
    expect(languageLeaks()).toEqual([])
    expect([...fallbacks]).toEqual([])
  }
  scan()
  fireEvent.click(dialog.getByText('添加外部链接'))
  fireEvent.change(dialog.getByLabelText('外部资料网址'), { target: { value: 'ftp://example.org' } })
  fireEvent.click(dialog.getByText('登记链接'))
  expect(await dialog.findByText('仅支持 HTTP 或 HTTPS 链接')).toBeInTheDocument()
  scan()
})

/* ---- stage 3A rework 02: every message the app writes ---- */
// Messages that cannot reach the screen, exactly as listed in the approved rework design 02, section 3.5.
const unreachable = [
  'Experiment title is required', 'Run label is required', 'External run metadata is read-only',
  'Research output not found', 'Actual submission time is required',
  'Submission target not found', 'Submission opportunity requirements not found', 'Paper not found', 'Task not found',
  'Research stage not found', 'Milestone not found',
  'Canonical Task identity belongs to a different context', 'TimeEntry requires a project context',
  'Resume route must stay inside the Research Workspace',
  'Repair requires explicit confirmation', 'Preview is not available on this device',
  'Enter a valid HTTP or HTTPS URL', 'Unsupported planning schema {}',
  'No migration registered for {} schema {}', 'No non-destructive seed merge registered for {} seed {}',
  'Unable to replace {}', 'Unable to reset {}',
  'Workspace operation failed', 'workspace persistence failed', 'ZIP preflight failed',
  'Unsafe path', 'Unsafe file', 'Unsafe entry', 'Resource indexing failed',
  'No safe recent context is available', 'The recent item no longer exists or is inaccessible',
  'Zotero is not connected on this device.',
  'Milestone kind', 'Verification status (legacy-verified is reserved for migrated records)', 'Participation status',
  'Outcome status', 'Assessment type', 'Assessment lifecycle', 'Registration status', 'Practice status',
]
const program = import.meta.glob(['../**/*.ts', '../**/*.tsx', '!../**/*.test.*', '!./**', '!../setupTests.ts'],
  { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** Literals in throw statements, error and notice writers, and message/reason values. Template values become {}. */
function writtenMessages() {
  const found = new Set<string>()
  const collect = (node: ts.Node) => {
    if (ts.isBinaryExpression(node) && /^[!=]==?$/.test(node.operatorToken.getText())) return
    if (ts.isStringLiteralLike(node)) found.add(node.text)
    if (ts.isTemplateExpression(node)) found.add(node.head.text + node.templateSpans.map(span => '{}' + span.literal.text).join(''))
    ts.forEachChild(node, collect)
  }
  const writer = /^(?:set\w*(?:Error|Message|Notice)\w*|mutate|reject|validationFailure|notFoundFailure|persistenceError|positiveOrUndefined|nonNegativeOrUndefined|oneOf)$/
  for (const [path, source] of Object.entries(program)) {
    const visit = (node: ts.Node) => {
      if (ts.isThrowStatement(node) && node.expression) collect(node.expression)
      else if (ts.isCallExpression(node) && writer.test(node.expression.getText())) {
        node.arguments.filter(argument => !ts.isArrowFunction(argument)).forEach(collect)
      } else if (ts.isNewExpression(node) && /Error$/.test(node.expression.getText())) node.arguments?.forEach(collect)
      else if (ts.isPropertyAssignment(node) && /^(?:message|reason|text)$/.test(node.name.getText())) collect(node.initializer)
      else if (ts.isVariableDeclaration(node) && node.initializer && /^(?:reasons?|messages?|errors?)$/.test(node.name.getText())) collect(node.initializer)
      ts.forEachChild(node, visit)
    }
    visit(ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, path.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS))
  }
  // Error codes (`not-found`), property names (`maxPoints`) and bare separators are not messages.
  return [...found].filter(text => /[A-Za-z]{2}/.test(text) && !/^[a-z]+(?:-[a-z]+)*$|^[a-z]+(?:[A-Z][a-z]+)+$/.test(text))
}

describe('every message the app writes', () => {
  // R6
  it('has a Chinese form or is on the reviewed unreachable list', () => {
    const messages = writtenMessages()
    const known = (message: string) => {
      if (message in zhCN) return true
      const sample = message.replaceAll('{}', 'tasks')
      return patterns.some(([pattern]) => pattern.test(message.startsWith('Unable to') ? sample + ': reason' : sample) || pattern.test(sample))
    }
    expect(messages.length).toBeGreaterThan(200)
    expect(messages.filter(message => !known(message)).sort()).toEqual([...unreachable].sort())
  })

  // R5
  it('counts an unknown message as a fallback', () => {
    expect(tm('Something unexpected')).toBe('操作未完成：Something unexpected')
    expect([...fallbacks]).toEqual(['Something unexpected'])
  })

  // R4
  it('shows comparison notes as notes, not failures', async () => {
    renderAt(`${EXPERIMENT}/compare?runs=run-baseline,run-legacy-cache`)
    await waitFor(() => expect(document.querySelector('.comparison-issues')).toBeInTheDocument(), { timeout: 4000 })
    const notes = () => [...document.querySelectorAll('.comparison-issues > span')].map(note => [note.firstChild, note.lastChild].map(part => part?.textContent))
    expect(notes()).toEqual([
      ['单位', '指标单位不同。'], ['划分', '评测数据划分不同。'], ['协议', '评测协议不同。'],
      ['数据集', '数据集版本不同。'], ['样本数', '记录的样本数不同，查看结果时不要视为同等依据。'],
    ])
    expect(document.body.textContent).not.toContain('操作未完成')
    assertCoverage(languageLeaks(), [...fallbacks])
    switchLanguage('English')
    expect(notes()).toEqual([
      ['unit', 'Metric units differ.'], ['split', 'Evaluation splits differ.'], ['protocol', 'Evaluation protocols differ.'],
      ['dataset', 'Dataset versions differ.'],
      ['sample-size', 'Recorded sample sizes differ; inspect results without assuming equal evidence.'],
    ])
  })

  it.each([
    ['run-baseline', '请选择 2 至 4 条运行。'], ['run-baseline,missing', '有运行 ID 无效。'],
    ['run-baseline,run-failed-record', '有运行未记录该指标的数值。'],
  ])('translates the selection note for %s', async (runs, note) => {
    renderAt(`${EXPERIMENT}/compare?runs=${runs}`)
    await waitFor(() => expect(document.querySelector('.comparison-issues')).toHaveTextContent(note), { timeout: 4000 })
    expect(document.body.textContent).not.toContain('操作未完成')
    expect([...fallbacks]).toEqual([])
  })
})

describe('values shown through the dictionary', () => {
  const reset = async () => {
    await ExperimentRepository.reset()
    await SubmissionService.reset()
    await StudyCourseService.reset()
  }
  afterEach(reset)

  // R11
  it.each([
    'queued', 'running', 'selection', 'ownership', 'metric', 'unit', 'split', 'protocol', 'sample-size',
    'local', 'github', 'course-offering', 'learning-unit', 'exercise-set', 'exercise-item', 'course-past-paper',
    'course material', 'study material', 'past paper question', 'past paper solution', 'exercise source', 'learning evidence',
    'external reference', 'draft candidate', 'supporting config', 'input config', 'configuration', 'evidence', 'project note',
    'reading note', 'supporting note', 'attachment', 'source page', 'code repository', 'code source',
    'superseded', 'source-verified', 'Not Pursuing', 'fixed-event', 'submission-deadline', 'date',
  ])('translates %s', value => {
    expect(td(value)).not.toBe(value)
    expect([...fallbacks]).toEqual([])
  })

  it('has no fallback in a local resource, an abandoned target, a changed exam date or a queued run', async () => {
    const shows = async (route: string, selector: string, value: string) => {
      renderAt(route)
      await waitFor(() => expect(document.querySelector(selector)).toHaveTextContent(value), { timeout: 4000 })
      expect([...fallbacks], route).toEqual([])
      cleanup()
    }
    await shows(`${PROJECT}/files?resourceId=resource-eval-config`, '.resource-inspector .eyebrow', '本地')
    await SubmissionService.updateReadiness('target-atlas-main', 'not-pursuing')
    await shows(`${PROJECT}/submissions?submission=submission-atlas-draft`, '.submission-inspector', '不再考虑')
    for (const localDate of ['2027-02-14', '2027-02-15']) {
      await StudyExamService.setMilestone('offering-system-theory-ws26', 'assessment-system-theory-exam',
        { kind: 'exam', datePrecision: 'date-only', localDate, verificationStatus: 'user-confirmed' })
    }
    await shows(`${COURSE}/exams?assessment=assessment-system-theory-exam`, '.inspector-shell .milestone-list', '已被取代')
    await ExperimentRepository.updateRun('adaptive-agents', 'exp-evaluation', 'run-baseline', { status: 'queued' })
    await shows(`${EXPERIMENT}/compare?runs=run-baseline,run-reflection`, '.compare-table', '排队中')
  }, 15000)

  // R18: the same kind of text, found while implementing
  it('localises the run source and keeps the stored value', async () => {
    renderAt(`${EXPERIMENT}/runs/run-baseline`)
    const source = await screen.findByLabelText('来源')
    expect(source).toHaveValue('手动')
    switchLanguage('English')
    expect(source).toHaveValue('manual')
    expect((await ExperimentRepository.getRun('adaptive-agents', 'exp-evaluation', 'run-baseline'))?.sourceKind).toBe('manual')
  })
})

describe('schedule, calendar and recorded times', () => {
  afterEach(async () => { vi.useRealTimers(); await PlanningService.reset(); await ExperimentRepository.reset() })
  const scan = () => {
    assertCoverage(languageLeaks(), [...fallbacks])
    expect(visibleStrings().map(item => item.text).filter(text => rawInstant.test(text))).toEqual([])
  }
  const tab = (index: number) => fireEvent.click(document.querySelectorAll('.timeline-tabs button')[index])

  // R10
  it('has no untranslated text or fallback in the schedule and every review grouping', async () => {
    renderAt(`${PROJECT}/timeline`)
    await waitFor(() => expect(document.querySelector('.timeline-tabs')).toBeInTheDocument(), { timeout: 4000 })
    tab(1)
    await waitFor(() => expect(document.querySelector('.schedule-layout .agenda-item')).toBeInTheDocument())
    scan()
    const fixed = () => [...document.querySelectorAll('.agenda-item.fixed')].map(item => [...item.querySelectorAll('strong,small')].map(part => part.textContent))
    expect(fixed()).toEqual([['Methods review meeting', '11:00–11:45 · 固定事件'],
      ['Atlas Research Conference · 摘要注册（演示）', '11:59 UTC · 投稿截止日期']])
    tab(2)
    await waitFor(() => expect(document.querySelector('.review-table')).toBeInTheDocument())
    const groups = document.querySelectorAll('.review-view .segmented button')
    expect([...groups].map(item => item.textContent)).toEqual(['按日期', '按任务', '按阶段'])
    for (const [index, heading] of ['日期', '任务', '阶段'].entries()) {
      fireEvent.click(groups[index])
      expect(document.querySelector('.review-table th')).toHaveTextContent(heading)
      scan()
    }
    tab(1)
    switchLanguage('English')
    expect(fixed()).toEqual([['Methods review meeting', '11:00–11:45 · fixed-event'],
      ['Atlas Research Conference · Abstract registration (Demo)', '11:59 UTC · submission-deadline']])
  })

  it.each(['2027-02-10', '2027-03-10'])('has no untranslated text or fallback in the calendar on %s', async day => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(day + 'T12:00:00') })
    renderAt('/calendar')
    await waitFor(() => expect(document.querySelector('.calendar-item')).toBeInTheDocument(), { timeout: 4000 })
    scan()
  })

  // R17
  it('localises the event name in upcoming milestones and leaves other titles alone', async () => {
    await PlanningService.createMilestone('adaptive-agents', 'Lab · Full paper (Demo)', '2026-12-20')
    renderAt(overview)
    await waitFor(() => expect(document.querySelector('.milestone-row')).toBeInTheDocument(), { timeout: 4000 })
    const titles = () => [...document.querySelectorAll('.milestone-row strong')].map(item => item.textContent)
    const others = ['Evaluation protocol review', 'Pilot run checkpoint', 'Internal methods draft', 'Lab · Full paper (Demo)']
    expect(titles()).toEqual([...others, 'Atlas Research Conference · 摘要注册（演示）'])
    switchLanguage('English')
    expect(titles()).toEqual([...others, 'Atlas Research Conference · Abstract registration (Demo)'])
  })

  it('reports an English event name and accepts only the venue as data', () => {
    const venue = 'Atlas Research Conference · '
    render(<><section className="overview-grid"><div className="milestone-row"><strong>{venue}Abstract registration (Demo)</strong>
      <strong>{venue}摘要注册（演示）</strong></div></section><article className="calendar-item"><h3>{venue}Abstract registration</h3>
      <h3>{venue}长文</h3><h3>Unknown venue · 长文</h3></article></>)
    expect(visibleStrings().filter(item => item.element.matches('h3,.milestone-row strong') && item.node === item.element.firstChild)
      .map(item => untranslated({ ...item, text: item.element.textContent! }))).toEqual([
      ['Atlas', 'Research', 'Conference', 'Abstract', 'registration', 'Demo'], null,
      ['Atlas', 'Research', 'Conference', 'Abstract', 'registration'], null, ['Unknown', 'venue']])
  })

  it('checks the text after the stage name in the backlog', () => {
    const stage = 'Method design'
    render(<aside className="schedule-backlog"><button><strong>{stage}</strong><small>{stage} · {'due date unchanged'}</small></button></aside>)
    expect(visibleStrings().filter(item => /[a-z]/.test(item.text)).map(item => untranslated(item)))
      .toEqual([null, null, ['due', 'date', 'unchanged']])
  })

  // R14
  it('localises recorded times and keeps the edit fields and stored values', async () => {
    const stored = await ExperimentRepository.listRuns('adaptive-agents', 'exp-evaluation')
    const view = async (route: string, selector: string, check: (english: boolean) => void) => {
      setLocale('zh-CN')
      renderAt(route)
      await waitFor(() => expect(document.querySelector(selector)).toBeInTheDocument(), { timeout: 4000 })
      for (const english of [false, true]) {
        if (english) switchLanguage('English')
        check(english)
        expect(visibleStrings().map(item => item.text).filter(text => rawInstant.test(text))).toEqual([])
      }
      cleanup()
    }
    const content = (selector: string) => document.querySelector(selector)!.textContent!
    const fact = (root: string, name: string) => [...document.querySelectorAll(`${root} dt`)]
      .find(item => item.textContent === name)!.nextElementSibling!.textContent!
    const started = (text: string, english: boolean) => {
      for (const part of english ? ['Nov 16, 2026', '09:00', 'UTC'] : ['2026年11月16日', '09:00', 'UTC']) expect(text).toContain(part)
    }
    await view(`${EXPERIMENT}?tab=runs`, '.runs-page tbody tr', english => {
      started(content('.runs-page tbody tr:first-child td:nth-child(4)'), english)
      expect(content('.runs-page tbody tr:first-child td:nth-child(4)')).toContain('09:42')
    })
    await view(`${EXPERIMENT}/runs/run-baseline`, '.run-inspector', english => {
      started(fact('.run-inspector', t('Started')), english)
      expect(fact('.run-inspector', t('Ended'))).toContain('09:42')
      const fields = [...document.querySelectorAll<HTMLInputElement>('.run-inspector input[type="datetime-local"]')]
      expect(fields.map(field => field.value)).toEqual(['2026-11-16T09:00', '2026-11-16T09:42'])
      expect(content('.run-inspector .observation small')).toContain(english ? '11/16/2026' : '2026/11/16')
    })
    await view(`${EXPERIMENT}?tab=notes`, '.observation', english =>
      expect(content('.observation small')).toContain(english ? '11/16/2026' : '2026/11/16'))
    await view(`${EXPERIMENT}/runs/run-legacy-cache`, '.run-inspector', english =>
      expect(fact('.run-inspector', t('Last synced'))).toContain(english ? '11/20/2026' : '2026/11/20'))
    expect(await ExperimentRepository.listRuns('adaptive-agents', 'exp-evaluation')).toEqual(stored)
  })

  it('shows a time typed without a zone as typed', async () => {
    await ExperimentRepository.updateRun('adaptive-agents', 'exp-evaluation', 'run-baseline', { startedAt: '2026-12-01T08:15' })
    renderAt(`${EXPERIMENT}?tab=runs`)
    await waitFor(() => expect(document.querySelector('.runs-page tbody tr')).toBeInTheDocument(), { timeout: 4000 })
    const cell = document.querySelector('.runs-page tbody tr:first-child td:nth-child(4)')!
    expect(cell.firstChild).toHaveTextContent('2026年12月1日')
    expect(cell.firstChild).toHaveTextContent('08:15')
    expect(cell.firstChild).not.toHaveTextContent('UTC')
  })
})
