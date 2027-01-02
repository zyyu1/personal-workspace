import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { StrictMode, useLayoutEffect, useState } from 'react'
import { BrowserRouter, MemoryRouter, useNavigate } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { TextReader, Uint8ArrayWriter, ZipWriter } from '@zip.js/zip.js'
import { WorkspacePersistence } from '../data/persistence'
import { InspectorShell } from '../components/InspectorShell'
import { ExperimentsWorkspace } from '../features/research/experiments/components/ExperimentsWorkspace'
import { ExperimentRepository } from '../features/research/experiments/services/experimentRepository'
import { LiteratureLibrary } from '../features/research/literature/components/LiteratureLibrary'
import { LiteratureService } from '../features/research/literature/services/literatureService'
import { AddResourceDialog } from '../features/research/resources/components/AddResourceDialog'
import { PlanningService } from '../features/research/planning/services/planningService'
import { SubmissionInspector } from '../features/research/submissions/components/SubmissionInspector'
import { SubmissionService } from '../features/research/submissions/services/submissionService'
import { CourseResourceInspector } from '../features/study/components/CourseResourceInspector'
import { ResourceInspector } from '../features/research/resources/components/ResourceInspector'
import { MaterialImportWizard } from '../features/study/components/MaterialImportWizard'
import * as folderManifest from '../features/study/services/folderManifestService'
import { StudyCourseService } from '../features/study/services/studyCourseService'
import { StudyExamService } from '../features/study/services/studyExamService'
import { StudyLearningService } from '../features/study/services/studyLearningService'
import type { ManifestPreview } from '../features/study/types'
import { GlobalCalendarService, type CalendarItem } from '../services/globalCalendarService'
import { GlobalResourceService } from '../services/globalResourceService'
import { GlobalTaskService } from '../services/globalTaskService'
import { TimerSessionService } from '../services/timerSessionService'
import indexHtml from '../../index.html?raw'
import { I18nProvider, fallbacks, setLocale, t, tm, useI18n } from '.'

const project = '/research/projects/adaptive-agents'
const offering = 'offering-system-theory-ws26'
const renderRoute = (route: string) => render(<MemoryRouter initialEntries={[route]}><App/></MemoryRouter>)

beforeEach(() => setLocale('en'))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  setLocale('en')
})

describe('inspector keyboard order and focus', () => {
  it.each(['first focus', 'later layout effect'])('handles one Escape at %s before passive effects', timing => {
    const trigger = document.createElement('button')
    document.body.append(trigger)
    trigger.focus()
    const close = vi.fn()
    let event: KeyboardEvent | undefined
    const press = () => {
      if (event) return
      event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
      window.dispatchEvent(event)
    }
    const atFocus = (event: FocusEvent) => {
      if (timing === 'first focus' && event.target instanceof Element && event.target.matches('.inspector-shell-header button')) press()
    }
    function LaterLayoutProbe() {
      useLayoutEffect(() => { if (timing === 'later layout effect') press() }, [])
      return null
    }
    document.addEventListener('focusin', atFocus)
    try {
      const fixture = render(<StrictMode><InspectorShell title="Fixture" onClose={close} returnFocusTo={trigger}/>
        <LaterLayoutProbe/></StrictMode>)
      expect(event?.defaultPrevented).toBe(true)
      expect(close).toHaveBeenCalledTimes(1)
      fixture.unmount()
      expect(trigger).toHaveFocus()
    } finally {
      document.removeEventListener('focusin', atFocus)
      trigger.remove()
    }
  })

  it('handles only the front inspector and respects an already consumed key or a modal', () => {
    const back = vi.fn()
    const front = vi.fn()
    const panels = <><InspectorShell title="Back" onClose={back}/><InspectorShell title="Front" onClose={front}/></>
    const fixture = render(<>{panels}<div role="dialog" aria-modal="true">Modal above inspectors</div></>)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(back).not.toHaveBeenCalled()
    expect(front).not.toHaveBeenCalled()
    fixture.rerender(<>{panels}</>)
    const consumed = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
    consumed.preventDefault()
    fireEvent(window, consumed)
    fireEvent.keyDown(window, { key: 'Escape', repeat: true })
    fireEvent.keyDown(window, { key: 'Escape', isComposing: true })
    expect(front).not.toHaveBeenCalled()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(back).not.toHaveBeenCalled()
    expect(front).toHaveBeenCalledTimes(1)
  })

  it('switches language in the open directory and restores the original trigger', async () => {
    renderRoute(`${project}/overview`)
    const trigger = await screen.findByRole('button', { name: /Research \/ Adaptive Agents/ })
    trigger.focus()
    fireEvent.click(trigger)
    const panel = screen.getByRole('complementary', { name: 'Context inspector' })
    const close = within(panel).getByRole('button', { name: 'Close context inspector' })
    const group = within(panel).getByRole('group', { name: 'Inspector language' })
    const chinese = within(group).getByRole('button', { name: /^中文/ })
    const english = within(group).getByRole('button', { name: /^English/ })
    expect(close).toHaveFocus()
    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
    expect(english).toHaveFocus()
    fireEvent.keyDown(english, { key: 'Tab' })
    expect(close).toHaveFocus()
    chinese.focus()
    fireEvent.click(chinese)
    expect(chinese).toHaveFocus()
    expect(group).toHaveAccessibleName('详情语言')
    expect(screen.getByRole('complementary', { name: '详情面板' })).toBe(panel)
    expect(within(panel).getByRole('heading', { name: 'Research / Adaptive Agents' })).toBeInTheDocument()
    expect(within(panel).getByText('不可用')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(panel).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

const preview: ManifestPreview = {
  sourceLabel: 'evaluation-fixture',
  sourceFingerprint: 'r4-fixture',
  sourceKind: 'folder',
  entries: [{ relativePath: 'evaluation-config.yaml', entryType: 'file', safe: true,
    classification: 'other', classificationConfidence: 'high' }],
  failures: [],
  totals: { discovered: 1, accepted: 1, rejected: 0, uncompressedBytes: 15 },
  canConfirm: true,
}

function WizardFixture({ onImported }: { onImported: () => void }) {
  useI18n()
  const [open, setOpen] = useState(false)
  return <>
    <button onClick={() => setOpen(true)}>Open fixture</button>
    {open && <MaterialImportWizard offeringId={offering} onImported={onImported} onClose={() => setOpen(false)}/>}
  </>
}

describe('material import status uses the active language', () => {
  it.each([
    ['completed', 2, 0, 'Indexed 2 resources.', '已索引 2'],
    ['partial', 1, 1, 'Import partial: 1 indexed, 1 issues.', '1 个问题'],
    ['failed', 0, 2, 'Import failed: 0 indexed, 2 issues.', '2 个问题'],
  ] as const)('updates a %s manifest without importing again', async (status, indexed, issues, en, zh) => {
    vi.stubGlobal('showDirectoryPicker', vi.fn())
    vi.spyOn(folderManifest, 'previewFolder').mockResolvedValue(preview)
    let finish!: (value: Awaited<ReturnType<typeof StudyCourseService.confirmManifest>>) => void
    const confirm = vi.spyOn(StudyCourseService, 'confirmManifest').mockReturnValue(new Promise(resolve => { finish = resolve }))
    const onImported = vi.fn()
    render(<I18nProvider><WizardFixture onImported={onImported}/></I18nProvider>)
    const trigger = screen.getByRole('button', { name: 'Open fixture' })
    trigger.focus()
    fireEvent.click(trigger)
    const wizard = screen.getByRole('dialog', { name: 'Add course materials' })
    fireEvent.click(within(wizard).getByRole('button', { name: /^Link extracted folder/ }))
    fireEvent.click(await within(wizard).findByRole('button', { name: 'Confirm index only' }))
    const switcher = within(wizard).getByRole('group', { name: 'Import language' })
    const chinese = within(switcher).getByRole('button', { name: /^中文/ })
    const english = within(switcher).getByRole('button', { name: /^English/ })
    fireEvent.click(chinese)
    fireEvent.click(english)
    expect(wizard).toHaveAttribute('aria-busy', 'true')
    expect(wizard).toBeInTheDocument()
    await act(async () => finish({ sourceId: 'fixture', importId: 'fixture', status, indexed,
      failures: Array.from({ length: issues }, () => ({ reason: 'fixture' })) }))
    const result = within(wizard).getByRole('status')
    expect(result).toHaveTextContent(en)
    chinese.focus()
    fireEvent.click(chinese)
    expect(chinese).toHaveFocus()
    expect(result).toHaveTextContent(zh)
    fireEvent.click(english)
    expect(result).toHaveTextContent(en)
    expect(confirm).toHaveBeenCalledTimes(1)
    expect(onImported).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(wizard).not.toBeInTheDocument()
    await waitFor(() => expect(trigger).toHaveFocus())
  })
})

describe('safe link status uses the active language', () => {
  it.each(['success', 'denied', 'unavailable'] as const)('reports clipboard %s without another write on switch', async scenario => {
    const resource = await GlobalResourceService.get('r-survey-url')
    expect(resource).toBeDefined()
    const write = vi.fn().mockImplementation(async () => {
      if (scenario === 'denied') throw new Error('Permission denied')
    })
    vi.stubGlobal('navigator', { clipboard: scenario === 'unavailable' ? undefined : { writeText: write } })
    function Fixture() {
      useI18n()
      return <ResourceInspector resource={resource!} onClose={vi.fn()} onChanged={vi.fn()}/>
    }
    render(<MemoryRouter><I18nProvider><Fixture/></I18nProvider></MemoryRouter>)
    const panel = screen.getByRole('complementary')
    fireEvent.click(within(panel).getByRole('button', { name: 'Copy safe link' }))
    const result = await within(panel).findByRole('status')
    const link = `workspace://resource/${resource!.id}`
    expect(result).toHaveTextContent(scenario === 'success' ? `Safe link copied: ${link}` : 'Unable to copy the safe link.')
    const group = within(panel).getByRole('group', { name: 'Inspector language' })
    fireEvent.click(within(group).getByRole('button', { name: /^中文/ }))
    expect(result).toHaveTextContent(scenario === 'success' ? `已复制安全链接：${link}` : '无法复制安全链接。')
    expect(write).toHaveBeenCalledTimes(scenario === 'unavailable' ? 0 : 1)
    if (scenario !== 'unavailable') expect(write).toHaveBeenCalledWith(link)
  })
})

it('preserves the demo Track name as the column heading changes language', async () => {
  renderRoute('/research/venues')
  const track = await screen.findByRole('columnheader', { name: 'Track' })
  const title = screen.getAllByText('Main Track', { exact: false })[0]
  fireEvent.click(screen.getByRole('button', { name: '中文' }))
  expect(track).toHaveTextContent('投稿方向')
  expect(title).toHaveTextContent('Main Track')
})

describe('existing errors remain localizable after a language change', () => {
  it.each([
    ['progress', 'Learning progress is unavailable', '学习进度不可用'],
    ['exercises', 'Exercises are unavailable', '习题不可用'],
    ['exams', 'Course offering not found', '找不到该开课记录'],
  ] as const)('updates the stored %s error on the actual course route', async (section, english, chinese) => {
    const error = new Error(english)
    if (section === 'exams') vi.spyOn(StudyExamService, 'getSnapshot').mockRejectedValue(error)
    else vi.spyOn(StudyLearningService, 'getSnapshot').mockRejectedValue(error)
    renderRoute('/study/courses/' + offering + '/' + section)
    const result = await screen.findByText(english)
    fireEvent.click(screen.getByRole('button', { name: '中文' }))
    expect(result).toHaveTextContent(chinese)
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(result).toHaveTextContent(english)
  })

  it('updates the existing unsupported-protocol error without resubmitting', async () => {
    function Fixture() {
      useI18n()
      return <AddResourceDialog onClose={vi.fn()} onAdded={vi.fn()}/>
    }
    render(<I18nProvider><Fixture/></I18nProvider>)
    const dialog = within(screen.getByRole('dialog'))
    fireEvent.click(dialog.getByText('Add external link'))
    fireEvent.change(dialog.getByLabelText('External resource URL'), { target: { value: 'ftp://example.org' } })
    fireEvent.click(dialog.getByText('Register link'))
    const error = await dialog.findByText('Only HTTP or HTTPS links are supported')
    expect(error).toHaveTextContent('Only HTTP or HTTPS links are supported')
    act(() => setLocale('zh-CN'))
    expect(error).toHaveTextContent('仅支持 HTTP 或 HTTPS 链接')
    act(() => setLocale('en'))
    expect(error).toHaveTextContent('Only HTTP or HTTPS links are supported')
  })

  it('updates the stored course-resource error inside the same inspector', async () => {
    const resource = await GlobalResourceService.get('r-survey-url')
    expect(resource).toBeDefined()
    const open = vi.fn().mockRejectedValue(new Error('Unable to open the original'))
    function Fixture() {
      useI18n()
      return <CourseResourceInspector resource={resource!} onClose={vi.fn()} onMark={vi.fn()}
        onCreateTask={vi.fn()} onStartTimer={vi.fn()} onOpen={open}/>
    }
    render(<I18nProvider><Fixture/></I18nProvider>)
    const inspector = screen.getByRole('complementary')
    fireEvent.click(within(inspector).getByRole('button', { name: /Open original/ }))
    const error = await within(inspector).findByText('Unable to open the original')
    const group = within(inspector).getByRole('group', { name: 'Inspector language' })
    fireEvent.click(within(group).getByRole('button', { name: /^中文/ }))
    expect(error).toHaveTextContent('无法打开原件')
    fireEvent.click(within(group).getByRole('button', { name: /^English/ }))
    expect(error).toHaveTextContent('Unable to open the original')
    expect(open).toHaveBeenCalledTimes(1)
  })
})

function deferred<Value = void>() {
  let resolve!: (value: Value) => void
  let reject!: (reason: Error) => void
  const promise = new Promise<Value>((yes, no) => { resolve = yes; reject = no })
  return {promise,resolve,reject}
}

const atlasRoute = '/research/venues/venue-atlas/opportunities/opp-atlas-main'
const calendarUrl = '/calendar?retained=yes#view'
const copyStatus = () => document.querySelector('.resource-inspector .capability-message')

describe('Calendar opportunity return', () => {
  function calendarItems(): CalendarItem[] {
    const month = new Date()
    month.setDate(1)
    month.setMonth(month.getMonth() + 1)
    const date = [month.getFullYear(),String(month.getMonth() + 1).padStart(2,'0'),'14'].join('-')
    return ['abstract','paper'].map(suffix=>({
      id:'calendar-submission:deadline-atlas-'+suffix, canonicalSourceId:'deadline-atlas-'+suffix,
      title:'Atlas '+suffix, sourceType:'submission-deadline', kind:'deadline',
      projectId:'adaptive-agents', route:atlasRoute, date,
    }))
  }

  function renderCalendar() {
    window.history.replaceState({idx:0},'',calendarUrl)
    return render(<StrictMode><BrowserRouter><App/></BrowserRouter></StrictMode>)
  }

  it.each([
    ['abstract','submission-deadline','escape','full'],
    ['paper','all','button','full'],
    ['paper','submission-deadline','escape','missing'],
    ['abstract','all','escape','move focus'],
    ['paper','submission-deadline','button','failed'],
  ] as const)('restores %s via %s/%s with %s results', async (suffix, source, exit, result) => {
    const items = calendarItems()
    const returning = deferred<CalendarItem[]>()
    let leaving = false
    vi.spyOn(GlobalCalendarService,'query').mockImplementation(()=>leaving ? returning.promise : Promise.resolve(items))
    renderCalendar()
    fireEvent.click(await screen.findByRole('button',{name:'Next month'}))
    if (source !== 'all') fireEvent.change(screen.getByRole('combobox',{name:'Calendar source'}),{target:{value:source}})
    const opener = within((await screen.findByRole('heading',{name:'Atlas '+suffix})).closest('article')!).getByRole('button',{name:'Open original'})
    const month = document.querySelector('.calendar-month strong')?.textContent
    fireEvent.click(opener)
    const dialog = await screen.findByRole('complementary',{name:/^opportunity inspector$/i})
    expect(window.location.pathname).toBe(atlasRoute)
    leaving = true
    if (exit === 'escape') fireEvent.keyDown(window,{key:'Escape'})
    else fireEvent.click(within(dialog).getByRole('button',{name:'Close opportunity inspector'}))
    const heading = await screen.findByRole('heading',{name:'Global calendar'})
    expect(document.querySelector('.calendar-month strong')).toHaveTextContent(month!)
    expect(screen.getByRole('combobox',{name:'Calendar source'})).toHaveValue(source)
    expect(screen.getByRole('combobox',{name:'Calendar project'})).toHaveValue('adaptive-agents')
    expect(window.location.pathname + window.location.search + window.location.hash).toBe(calendarUrl)
    expect(heading).not.toHaveFocus()
    const alternate = screen.getByRole('combobox',{name:'Calendar project'})
    if (result === 'move focus') alternate.focus()
    await act(async () => {
      if (result === 'failed') returning.reject(new Error('Calendar query failed'))
      else returning.resolve(result === 'missing' ? items.filter(item=>!item.id.endsWith(suffix)) : items)
    })
    if (result === 'missing' || result === 'failed') expect(heading).toHaveFocus()
    else if (result === 'move focus') expect(alternate).toHaveFocus()
    else {
      const next = within((await screen.findByRole('heading',{name:'Atlas '+suffix})).closest('article')!).getByRole('button',{name:'Open original'})
      expect(next).toHaveFocus()
      expect(next).not.toBe(opener)
      expect(opener).not.toBeInTheDocument()
    }
  })

  it('uses the venue fallback for a push without a proven Calendar origin', async () => {
    function Entry() {
      const navigate = useNavigate()
      return <button onClick={()=>navigate(atlasRoute,{state:{calendarOpportunity:'forged'}})}>Unproven origin</button>
    }
    window.history.replaceState({idx:0},'',calendarUrl)
    render(<BrowserRouter><Entry/><App/></BrowserRouter>)
    fireEvent.click(screen.getByText('Unproven origin'))
    await screen.findByRole('complementary',{name:/^opportunity inspector$/i})
    fireEvent.keyDown(window,{key:'Escape'})
    await waitFor(()=>expect(window.location.pathname).toBe('/research/venues'))
    expect(await screen.findByRole('heading',{name:'Venue Explorer'})).toHaveFocus()
  })
})

describe('copy feedback belongs to the current resource and newest request', () => {
  const aTitle = 'evaluation-config.yaml'
  const bTitle = 'pilot-run.log'
  const aLink = 'workspace://resource/resource-eval-config'
  const bLink = 'workspace://resource/resource-run-log'

  async function startResources(writeText: (link: string) => Promise<void>) {
    vi.stubGlobal('navigator',{clipboard:{writeText}})
    window.history.replaceState({idx:0},'','/resources')
    render(<BrowserRouter><App/></BrowserRouter>)
    const choose = async (title: string) => {
      const row = within(document.querySelector<HTMLElement>('.resource-table')!).getByText(title,{exact:true})
      fireEvent.click(row)
      const panel = await screen.findByRole('complementary',{name:/^resource inspector$/i})
      expect(await within(panel).findByRole('heading',{name:title})).toBeInTheDocument()
      expect(window.location.search).toBe('?resourceId=' + (title === aTitle ? 'resource-eval-config' : 'resource-run-log'))
      return panel
    }
    await waitFor(()=>expect(document.querySelector('.resource-table')).toBeInTheDocument())
    const panel = await choose(aTitle)
    const copy = () => fireEvent.click(within(panel).getByRole('button',{name:/^(Copy safe link|复制安全链接)$/}))
    return {panel,choose,copy}
  }

  it.each(['shown','late success','late failure','B wins','A→B→A','after close'] as const)('isolates resource ownership when %s',async mode=>{
    const first = deferred()
    const write = vi.fn<(link:string)=>Promise<void>>().mockReturnValueOnce(first.promise).mockResolvedValue(undefined)
    const {panel,choose,copy} = await startResources(write)
    copy()
    if (mode === 'shown') {
      await act(async()=>first.resolve())
      expect(copyStatus()).toHaveTextContent(aLink)
    }
    if (mode === 'after close') {
      fireEvent.keyDown(window,{key:'Escape'})
      expect(panel).not.toBeInTheDocument()
    } else {
      expect(await choose(bTitle)).toBe(panel)
      expect(copyStatus()).toBeNull()
      if (mode === 'B wins') {
        copy()
        await waitFor(()=>expect(copyStatus()).toHaveTextContent(bLink))
      }
      if (mode === 'A→B→A') expect(await choose(aTitle)).toBe(panel)
    }
    await act(async()=>{
      if (mode === 'late failure' || mode === 'B wins') first.reject(new Error('stale'))
      else first.resolve()
    })
    if (mode === 'B wins') {
      const chinese = within(panel).getByRole('button',{name:/^中文/})
      chinese.focus()
      fireEvent.click(chinese)
      expect(chinese).toHaveFocus()
      expect(copyStatus()).toHaveTextContent('已复制安全链接：'+bLink)
      expect(write.mock.calls).toEqual([[aLink],[bLink]])
    } else {
      expect(copyStatus()).toBeNull()
      expect(write.mock.calls).toEqual([[aLink]])
    }
  })

  it('keeps a newer message in the shared slot when a pending copy returns', async () => {
    const first = deferred()
    const write = vi.fn<(link:string)=>Promise<void>>().mockReturnValue(first.promise)
    const {panel,copy} = await startResources(write)
    copy()
    fireEvent.click(within(panel).getByRole('button',{name:'Link to…'}))
    const raw = copyStatus()?.textContent
    expect(raw).toContain('Choose a relationship')
    await act(async()=>first.resolve())
    expect(copyStatus()).toHaveTextContent(raw!)
    expect(write.mock.calls).toEqual([[aLink]])
  })

  it.each(['latest success','latest failure','earlier settles first'] as const)('preserves request order for one resource when %s',async mode=>{
    const first = deferred(), second = deferred()
    const write = vi.fn<(link:string)=>Promise<void>>().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise)
    const {panel,copy} = await startResources(write)
    copy()
    copy()
    const chinese = within(panel).getByRole('button',{name:/^中文/})
    chinese.focus()
    fireEvent.click(chinese)
    expect(chinese).toHaveFocus()
    if (mode === 'earlier settles first') {
      await act(async()=>first.resolve())
      expect(copyStatus()).toBeNull()
    }
    const failure = mode === 'latest failure'
    await act(async()=>{ if (failure) second.reject(new Error('latest')); else second.resolve() })
    await act(async()=>{ if (failure) first.resolve(); else first.reject(new Error('earlier')) })
    expect(copyStatus()).toHaveTextContent(failure?'无法复制安全链接。':'已复制安全链接：'+aLink)
    const english = within(panel).getByRole('button',{name:/^English/})
    english.focus()
    fireEvent.click(english)
    expect(english).toHaveFocus()
    expect(copyStatus()).toHaveTextContent(failure?'Unable to copy the safe link.':'Safe link copied: '+aLink)
    expect(write.mock.calls).toEqual([[aLink],[aLink]])
  })
})

/* ---- stage 3A rework 02 ---- */
const files = `${project}/files?resourceId=`
const targetRoute = `${project}/submissions?target=target-jas-rolling`
const opportunityRoute = '/research/venues?opportunity=opp-emw-position'
const inspector = () => document.querySelector<HTMLElement>('.inspector-shell')!
const inPanel = () => within(inspector())
const press = (name: string) => fireEvent.click(inPanel().getByRole('button', { name }))
const text = (selector: string) => document.querySelector(selector)?.textContent
const switchPanel = (name: RegExp) => fireEvent.click(inPanel().getByRole('button', { name }))

async function stored() {
  const [submissions, tasks, resources] = await Promise.all([
    SubmissionService.getSnapshot(), GlobalTaskService.list(), GlobalResourceService.list()])
  return { targets: submissions.targets, submissions: submissions.submissions, tasks, resources,
    followed: SubmissionService.isFollowed('venue-embodied') }
}
type Stored = Awaited<ReturnType<typeof stored>>
const jas = (state: Stored) => state.targets.find(row => row.id === 'target-jas-rolling')!

async function resetStores() {
  await SubmissionService.reset()
  await GlobalResourceService.reset()
  await GlobalTaskService.reset()
  await ExperimentRepository.reset()
  await StudyCourseService.reset()
  await TimerSessionService.reset()
  sessionStorage.clear()
}

async function openInspector(route: string) {
  act(() => setLocale('zh-CN'))
  renderRoute(route)
  await waitFor(() => expect(inspector()).toBeInTheDocument(), { timeout: 4000 })
}

describe('rework 02: a saved change never reads as a failure', () => {
  beforeEach(resetStores)
  afterEach(resetStores)

  const record = () => {
    press(t('Record actual submission'))
    fireEvent.change(inPanel().getByLabelText(t('Actual submitted time')), { target: { value: '2026-11-21T12:00' } })
    press(t('Confirm user-reported record'))
  }
  // R1 and R3
  it.each<[string, string, () => void, (before: Stored, after: Stored) => void, string, string]>([
    ['follow', opportunityRoute, () => press(t('Follow venue')),
      (before, after) => expect([before.followed, after.followed]).toEqual([false, true]),
      '关注状态已保存在本地。', 'Follow state saved locally.'],
    ['add target', opportunityRoute, () => press(t('Add as target')),
      (before, after) => {
        expect(after.targets).toHaveLength(before.targets.length + 1)
        expect(after.submissions).toHaveLength(before.submissions.length)
      }, '已添加为“考虑中”的目标。未生成投稿记录。', 'Considering Target added. No Submission was created.'],
    ['readiness', targetRoute, () => fireEvent.change(
      inPanel().getByLabelText(t('Internal readiness — not submission status')), { target: { value: 'ready' } }),
      (before, after) => expect([jas(before).readiness, jas(after).readiness]).toEqual(['considering', 'ready']),
      '准备度已保存在本地。未生成外部投稿。', 'Demo readiness saved locally. No external submission was created.'],
    ['link draft', targetRoute, () => press(t('Link demo draft')),
      (_, after) => expect(jas(after).linkedResourceIds).toEqual(['resource-run-report']),
      '已将该资料关联为候选草稿。', 'Canonical Resource linked as a draft candidate.'],
    ['record submission', targetRoute, record,
      (before, after) => {
        expect(after.submissions).toHaveLength(before.submissions.length + 1)
        expect(after.submissions.at(-1)).toMatchObject({ targetId: 'target-jas-rolling', provenance: 'user-reported' })
      }, '已在本地记录你填报的投稿。尚无回执。', 'User-reported submission recorded locally. Receipt is missing.'],
    ['create task', targetRoute, () => press(t('Create Global Task')),
      (before, after) => expect(after.tasks).toHaveLength(before.tasks.length + 1),
      '全局任务已创建，并保存在本地。', 'Global Task created and saved locally.'],
  ])('reports the saved submission change: %s', async (_, route, action, check, zh, en) => {
    await openInspector(route)
    const before = await stored()
    action()
    await waitFor(async () => check(before, await stored()))
    const status = await inPanel().findByRole('status')
    expect(status.textContent).not.toContain('操作未完成')
    expect(status.textContent).toBe(zh)
    const saved = await stored()
    switchPanel(/^English/)
    expect(inPanel().getByRole('status').textContent).toBe(en)
    expect(await stored()).toEqual(saved)
  })

  // R2 and R3
  const log = async () => (await GlobalResourceService.get('resource-run-log'))!
  it.each<[string, () => void, () => Promise<void>, string, string]>([
    ['unlink', () => { press(t('Remove from this project')); press(t('Remove link only')) },
      async () => {
        const item = await log()
        expect(item.links.map(link => link.entityType)).toEqual(['run'])
        expect(item.locations).toHaveLength(1)
      }, '已解除与本项目的关联。原始来源和其他关联均已保留。',
      'Project link removed. Original source and other relationships were preserved.'],
    ['repair', () => {
      press(t('Locate / repair'))
      fireEvent.change(inPanel().getByLabelText(t('Select replacement file')), { target: { files: [new File(['log'], 'pilot-run.log')] } })
      press(t('Confirm repair'))
    }, async () => expect((await log()).locations[0].byteAvailability).toBe('permission-required'),
      '演示位置已在本次会话中修复，仍需重新授权。',
      'Demo location repaired for this session; re-authorization is still required.'],
    ['link explanation', () => press(t('Link to…')), async () => expect((await log()).links).toHaveLength(2),
      '正式关联服务接通后，才能在这里选择要关联的对象。',
      'Choose a relationship from the shared entity picker when the production relation service is connected.'],
    ['no candidate', () => { press(t('Locate / repair')); press(t('Confirm repair')) },
      async () => expect((await log()).byteAvailability).toBe('missing'),
      '请先选择候选文件。', 'Select a candidate file first.'],
  ])('reports the resource notice: %s', async (_, action, check, zh, en) => {
    await openInspector(files + 'resource-run-log')
    action()
    await waitFor(check)
    const status = await inPanel().findByRole('status')
    expect(status.textContent).not.toContain('操作未完成')
    expect(status.textContent).toBe(zh)
    const saved = await stored()
    switchPanel(/^English/)
    expect(inPanel().getByRole('status').textContent).toBe(en)
    expect(await stored()).toEqual(saved)
  })
})

const zipFile = (name: string, encoded: string) =>
  new File([Uint8Array.from(atob(encoded), value => value.charCodeAt(0))], name, { type: 'application/zip' })
// Written by Python's zipfile: link.md is a symbolic link, method.md uses BZIP2, ratio.md holds 40000 zeros,
// size.md declares 251 MB, caf….md has invalid UTF-8 bytes in its name and both.md is a BZIP2 symbolic link.
const rejectedEntries = 'UEsDBBQAAAAAAAAAIQBH3dx5AgAAAAIAAAANAAAAbGVjdHVyZS0wMS5tZG9rUEsDBBQAAAAAAAAAIQD8L29GBgAAAAYAAAAHAAAAbGluay5tZHRh' +
  'cmdldFBLAwQuAAAADAAAACEAgxbcjCUAAAABAAAACQAAAG1ldGhvZC5tZEJaaDkxQVkmU1l3S7AUAAAAAIAAQCAAIRhGgu5IpwoSDul2AoBQSwME' +
  'FAAAAAgAAAAhAApJuA04AAAAQJwAAAgAAAByYXRpby5tZO3BMQEAAADCoErrn87LFkABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
  'AAAAAAA3UEsDBBQAAAAAAAAAIQBJ4vvTAwAAAAMAAAAHAAAAc2l6ZS5tZGJpZ1BLAwQUAAAIAAAAACEAgxbcjAEAAAABAAAACAAAAGNhZv/+Lm1k' +
  'eFBLAwQuAAAADAAAACEAgxbcjCUAAAABAAAABwAAAGJvdGgubWRCWmg5MUFZJlNZd0uwFAAAAACAAEAgACEYRoLuSKcKEg7pdgKAUEsBAhQDFAAA' +
  'AAAAAAAhAEfd3HkCAAAAAgAAAA0AAAAAAAAAAAAAAKSBAAAAAGxlY3R1cmUtMDEubWRQSwECFAMUAAAAAAAAACEA/C9vRgYAAAAGAAAABwAAAAAA' +
  'AAAAAAAA/6EtAAAAbGluay5tZFBLAQIuAy4AAAAMAAAAIQCDFtyMJQAAAAEAAAAJAAAAAAAAAAAAAACkgVgAAABtZXRob2QubWRQSwECFAMUAAAA' +
  'CAAAACEACkm4DTgAAABAnAAACAAAAAAAAAAAAAAApIGkAAAAcmF0aW8ubWRQSwECFAMUAAAAAAAAACEASeL70wAAsA8AALAPBwAAAAAAAAAAAAAA' +
  'pIECAQAAc2l6ZS5tZFBLAQIUAxQAAAgAAAAAIQCDFtyMAQAAAAEAAAAIAAAAAAAAAAAAAACkgSoBAABjYWb//i5tZFBLAQIuAy4AAAAMAAAAIQCD' +
  'FtyMJQAAAAEAAAAHAAAAAAAAAAAAAAD/oVEBAABib3RoLm1kUEsFBgAAAAAHAAcAfQEAAJsBAAAAAA=='
const traversalEntry = 'UEsDBBQAAAAAAAAAIQBH3dx5AgAAAAIAAAANAAAAbGVjdHVyZS0wMS5tZG9rUEsDBBQAAAAAAAAAIQCDFtyMAQAAAAEAAAAMAAAALi4vc2VjcmV0' +
  'Lm1keFBLAQIUAxQAAAAAAAAAIQBH3dx5AgAAAAIAAAANAAAAAAAAAAAAAACkgQAAAABsZWN0dXJlLTAxLm1kUEsBAhQDFAAAAAAAAAAhAIMW3IwB' +
  'AAAAAQAAAAwAAAAAAAAAAAAAAKSBLQAAAC4uL3NlY3JldC5tZFBLBQYAAAAAAgACAHUAAABYAAAAAAA='

function renderWizard() {
  act(() => setLocale('zh-CN'))
  render(<I18nProvider><WizardFixture onImported={vi.fn()}/></I18nProvider>)
  fireEvent.click(screen.getByRole('button', { name: 'Open fixture' }))
}
const chooseZip = (file: File) => fireEvent.change(document.querySelector('input[type="file"]')!, { target: { files: [file] } })
async function rejectedReasons() {
  await screen.findByRole('table')
  return Object.fromEntries([...document.querySelectorAll('.manifest-row.unsafe')].map(row =>
    [row.querySelector('span')!.textContent, row.querySelector(':scope > span:last-child')!.textContent]))
}

describe('rework 02: validation and errors are fully localised', () => {
  beforeEach(async () => { await resetStores(); fallbacks.clear() })
  afterEach(resetStores)
  const complete = () => expect([...fallbacks]).toEqual([])

  // R7
  it('explains an unknown Resource ID and a library that cannot load', async () => {
    act(() => setLocale('zh-CN'))
    const view = renderRoute('/resources?resourceId=missing-id')
    expect(await screen.findByText('此资料 ID 不存在或未获授权。')).toBeInTheDocument()
    view.unmount()
    vi.spyOn(GlobalResourceService, 'list').mockRejectedValue(new Error('offline'))
    renderRoute('/resources')
    expect(await screen.findByText('资料适配器无法加载此资料库。')).toBeInTheDocument()
    complete()
  })

  it('explains literature and experiment libraries that cannot load', async () => {
    act(() => setLocale('zh-CN'))
    vi.spyOn(LiteratureService, 'getSnapshot').mockRejectedValue(new Error('offline'))
    vi.spyOn(ExperimentRepository, 'snapshot').mockRejectedValue(new Error('offline'))
    render(<MemoryRouter><LiteratureLibrary projectId="adaptive-agents" onSelectPaper={vi.fn()} onStartTimer={vi.fn()}/><ExperimentsWorkspace projectId="adaptive-agents"/></MemoryRouter>)
    expect(await screen.findByText('文献适配器无法加载此文献库。')).toBeInTheDocument()
    expect(await screen.findByText('实验适配器无法加载此项目。')).toBeInTheDocument()
    complete()
  })

  it('names the missing experiment title and run label', async () => {
    act(() => setLocale('zh-CN'))
    const view = renderRoute(`${project}/experiments`)
    fireEvent.click((await screen.findAllByRole('button', { name: t('New experiment') }, { timeout: 4000 }))[0])
    fireEvent.submit(document.querySelector('.experiment-dialog')!)
    expect(screen.getByRole('alert').textContent).toBe('请填写实验名称。')
    view.unmount()
    renderRoute(`${project}/experiments/exp-evaluation?tab=runs`)
    fireEvent.click((await screen.findAllByRole('button', { name: t('New manual run') }, { timeout: 4000 }))[0])
    const form = document.querySelector('.create-task-dialog')!
    fireEvent.submit(form)
    expect(screen.getByRole('alert').textContent).toBe('请填写运行名称。')
    vi.spyOn(ExperimentRepository, 'createRun').mockRejectedValue(new Error('offline'))
    fireEvent.change(within(form as HTMLElement).getByRole('textbox'), { target: { value: 'Run' } })
    fireEvent.submit(form)
    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('无法保存这条演示运行记录。'))
    complete()
  })

  it('rejects an unsupported portal address without adding a submission', async () => {
    await openInspector(targetRoute)
    const before = await stored()
    press(t('Record actual submission'))
    fireEvent.change(inPanel().getByLabelText(t('Actual submitted time')), { target: { value: '2026-11-21T12:00' } })
    fireEvent.change(inPanel().getByLabelText(t('Portal URL')), { target: { value: 'ftp://portal' } })
    press(t('Confirm user-reported record'))
    expect((await inPanel().findByRole('alert')).textContent).toBe('投稿系统网址必须使用 HTTP 或 HTTPS')
    expect(await stored()).toEqual(before)
    complete()
  })

  it('translates the field name inside number checks', async () => {
    await StudyCourseService.addExistingResource(offering, 'r-aloha-pdf')
    act(() => setLocale('zh-CN'))
    renderRoute(`/study/courses/${offering}/exams`)
    fireEvent.click(await screen.findByRole('tab', { name: t('Past Papers') }, { timeout: 4000 }))
    const message = (expected: string) => waitFor(() => expect(text('.exams-page > .inline-error')).toBe(expected))
    fireEvent.change(screen.getByLabelText(t('Past paper label')), { target: { value: 'Klausur' } })
    fireEvent.change(screen.getByLabelText(t('Question paper resource')), { target: { value: 'r-aloha-pdf' } })
    fireEvent.change(screen.getByLabelText(t('Paper year')), { target: { value: '-1' } })
    fireEvent.click(screen.getByRole('button', { name: t('Add past paper') }))
    await message('年份必须是正数')
    fireEvent.change(screen.getByLabelText(t('Paper year')), { target: { value: '' } })
    fireEvent.click(screen.getByRole('button', { name: t('Add past paper') }))
    await waitFor(() => expect(inspector()).toBeInTheDocument())
    const blur = (label: string) => {
      const input = inPanel().getByLabelText(label)
      fireEvent.change(input, { target: { value: '-1' } })
      fireEvent.blur(input)
    }
    blur(t('Maximum points'))
    await message('满分必须是正数')
    blur(t('Duration (minutes)'))
    await message('时长必须是正数')
    press(t('Plan a practice session'))
    await waitFor(() => expect(inspector()).toHaveAccessibleName(t('Practice inspector')))
    fireEvent.change(inPanel().getByLabelText(t('Scored points')), { target: { value: '-1' } })
    press(t('Save practice'))
    await message('得分不能为负数')
    complete()
  })

  it('explains an unreadable ZIP and a ZIP with a traversal path', async () => {
    renderWizard()
    chooseZip(new File(['not a zip archive, only text'], 'notes.zip'))
    expect((await screen.findByRole('alert')).textContent).toBe('ZIP 预检未通过：找不到 ZIP 目录结尾，文件可能不完整')
    chooseZip(zipFile('traversal.zip', traversalEntry))
    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('ZIP 预检未通过：包含不安全的文件名'))
    complete()
  })

  it.each([
    ['File format is not recognized', '文件不是可识别的 ZIP'],
    ['End of central directory not found', '找不到 ZIP 目录结尾，文件可能不完整'],
    ['End of Zip64 central directory locator not found', '找不到 Zip64 目录定位信息'],
    ['Central directory header not found', '找不到 ZIP 目录，文件可能已损坏'],
    ['Zip64 extra field not found', '缺少 Zip64 附加信息'],
    ['Split zip file', '不支持分卷 ZIP'],
    ['Encrypted central directory is not supported', '不支持目录加密的 ZIP'],
    ['Unsafe filename', '包含不安全的文件名'],
    ['Ambiguous archive', 'ZIP 结构有歧义，无法安全读取'],
    ['64-bit value exceeds Number.MAX_SAFE_INTEGER', 'ZIP 中的数值超出可处理范围'],
  ])('translates the ZIP library reason: %s', (reason, zh) => {
    act(() => setLocale('zh-CN'))
    expect(tm(`ZIP preflight failed: ${reason}`)).toBe(`ZIP 预检未通过：${zh}`)
    complete()
  })

  it.each([
    ['Unable to read tasks: Unable to open IndexedDB', '无法读取“任务”数据：无法打开浏览器本地数据库'],
    ['Unable to initialize resume-contexts: IndexedDB upgrade is blocked by another tab', '无法初始化“继续记录”数据：本地数据库升级被另一个标签页占用'],
    ['Unable to save time-entries: IndexedDB transaction aborted', '无法保存“计时记录”数据：本地数据库事务已中止'],
    ['Unable to back up planning before schema migration: IndexedDB request failed', '更新“项目计划”数据前无法备份：本地数据库请求失败'],
    ['Unable to back up literature before seed merge: IndexedDB request failed', '更新“文献”数据前无法备份：本地数据库请求失败'],
    ['Unable to commit resources migration: IndexedDB request failed', '无法保存“资料”数据的更新：本地数据库请求失败'],
    ['Unable to migrate study-courses schema', '无法更新“课程学习”数据'],
    ['Unable to merge submissions seed', '无法更新“投稿”数据'],
    ['experiments data uses unsupported schema version 9', '“实验”数据来自更新的版本（9），当前版本无法读取'],
    ['timer-sessions data uses unsupported seed version 9', '“计时器”数据来自更新的版本（9），当前版本无法读取'],
    ["Failed to execute 'showDirectoryPicker' on 'Window': The user aborted a request.", '已取消选择。'],
  ])('translates the storage message: %s', (message, zh) => {
    act(() => setLocale('zh-CN'))
    expect(tm(message)).toBe(zh)
    complete()
  })

  it('keeps an unknown technical reason verbatim, line breaks included', () => {
    act(() => setLocale('zh-CN'))
    expect(tm('Unable to save tasks: Quota\nexceeded')).toBe('无法保存“任务”数据：Quota\nexceeded')
    expect([...fallbacks]).toEqual(['Quota\nexceeded'])
  })

  // R8
  it('names the store when a task or course cannot be saved', async () => {
    act(() => setLocale('zh-CN'))
    const view = renderRoute('/tasks?task=t1')
    await waitFor(() => expect(inspector()).toBeInTheDocument())
    const update = GlobalTaskService.update.bind(GlobalTaskService)
    // jsdom does not raise `unhandledrejection`; forward the service's own error the way a browser would.
    vi.spyOn(GlobalTaskService, 'update').mockImplementation((id, values) => update(id, values).catch((reason: unknown) => {
      window.dispatchEvent(Object.assign(new Event('unhandledrejection'), { reason }))
      return new Promise(() => {})
    }))
    const write = vi.spyOn(WorkspacePersistence.adapter, 'write').mockRejectedValueOnce(new Error('IndexedDB request failed'))
    fireEvent.change(inPanel().getByDisplayValue(t('In progress')), { target: { value: 'done' } })
    await waitFor(() => expect(text('.workspace-error strong')).toBe(t('Unable to save this change')))
    const shown = text('.workspace-error span')!
    expect(shown).toContain('无法保存“任务”数据：本地数据库请求失败')
    expect(shown).not.toContain('Unable')
    expect((await GlobalTaskService.get('t1'))?.status).toBe('in-progress')
    view.unmount()

    renderRoute('/study/courses')
    fireEvent.click(await screen.findByRole('button', { name: t('Add course') }))
    write.mockRejectedValueOnce(new Error('IndexedDB request failed'))
    fireEvent.change(document.querySelector('input[name="title"]')!, { target: { value: 'Regelungstechnik' } })
    fireEvent.change(document.querySelector('input[name="term"]')!, { target: { value: 'SS27' } })
    fireEvent.click(screen.getByRole('button', { name: t('Create') }))
    expect((await screen.findByRole('alert')).textContent).toBe('无法保存“课程学习”数据：本地数据库请求失败')
    expect(await StudyCourseService.listOfferings()).toHaveLength(1)
    complete()
  })

  // R9 and R18 group A
  it('translates every reason of every rejected ZIP entry and keeps the English text', async () => {
    renderWizard()
    chooseZip(zipFile('reasons.zip', rejectedEntries))
    const method = '不支持该压缩方式', link = '不允许链接和特殊文件'
    const zh = await rejectedReasons()
    const encoded = Object.keys(zh).find(path => path.startsWith('caf'))!
    expect(zh).toEqual({ 'link.md': link, 'method.md': method, 'ratio.md': '压缩比超过安全上限', 'size.md': '条目超过单个文件大小上限',
      [encoded]: '无法安全识别文件名编码', 'both.md': `${link}；${method}` })
    complete()
    act(() => setLocale('en'))
    expect(await rejectedReasons()).toEqual({ 'link.md': 'Links and special files are not allowed',
      'method.md': 'Compression method is not supported', 'ratio.md': 'Compression ratio exceeds the safety limit',
      'size.md': 'Entry exceeds the single-file limit', [encoded]: 'Filename encoding could not be decoded safely',
      'both.md': 'Links and special files are not allowed; Compression method is not supported' })
  })

  it('translates the reason of an encrypted ZIP entry', async () => {
    const writer = new ZipWriter(new Uint8ArrayWriter())
    await writer.add('lecture-01.md', new TextReader('ok'))
    await writer.add('secret.md', new TextReader('hidden'), { password: 'fixture', zipCrypto: true })
    renderWizard()
    chooseZip(new File([new Uint8Array(await writer.close())], 'encrypted.zip'))
    expect(await rejectedReasons()).toEqual({ 'secret.md': '不支持加密的条目' })
    complete()
    act(() => setLocale('en'))
    expect(await rejectedReasons()).toEqual({ 'secret.md': 'Encrypted entries are not supported' })
  })
})

describe('rework 02: labels this app stored itself', () => {
  beforeEach(async () => { await resetStores(); fallbacks.clear() })
  afterEach(resetStores)
  const provider = () => text('.location-row strong')
  const tags = () => [...inspector().querySelectorAll('dt')].find(item => item.textContent === t('Tags'))!.nextElementSibling!.textContent
  const added = async (title: string) => (await GlobalResourceService.list()).find(item => item.title === title)!

  async function add(mode: 'Reference local file' | 'Add external link', input: string, value: object, submit?: string) {
    act(() => setLocale('zh-CN'))
    renderRoute('/resources')
    fireEvent.click(await screen.findByRole('button', { name: t('Add resource') }))
    const dialog = within(screen.getByRole('dialog'))
    fireEvent.click(dialog.getByText(t(mode)))
    fireEvent.change(dialog.getByLabelText(input), { target: value })
    if (submit) fireEvent.click(dialog.getByRole('button', { name: submit }))
    await waitFor(() => expect(inspector()).toBeInTheDocument())
  }

  // R16 and R18 group B
  it('localises the source and tag of a local file, but not a file with the same name', async () => {
    await add('Reference local file', '选择本地资料', { files: [new File(['x'], 'user-selected')] })
    expect([provider(), tags()]).toEqual(['浏览器文件授权', '用户选择'])
    expect(text('.inspector-shell h2')).toBe('user-selected')
    await waitFor(() => expect(text('.resource-table tr.selected strong')).toBe('user-selected'))
    expect(await added('user-selected')).toMatchObject({ tags: ['user-selected'], locations: [{ provider: 'Browser file permission' }] })
    switchPanel(/^English/)
    expect([provider(), tags()]).toEqual(['Browser file permission', 'user-selected'])
  })

  it('localises the source and tag of an external link, and the target label only on a target link', async () => {
    await add('Add external link', '外部资料网址', { value: 'https://example.org/paper' }, '登记链接')
    expect([provider(), tags()]).toEqual(['外部网址', '外部链接'])
    const item = await added('paper')
    expect(item).toMatchObject({ tags: ['external link'], locations: [{ provider: 'External URL' }] })
    await GlobalResourceService.linkResource(item.id, { type: 'target', id: 'target-jas-rolling', label: 'Submission target' }, 'draft candidate')
    await GlobalResourceService.linkResource('r-survey-url', { type: 'task', id: 't2', label: 'Submission target' }, 'related')
    cleanup()
    await openInspector('/resources?resourceId=' + item.id)
    const links = () => [...inspector().querySelectorAll('.resource-linked-list strong')].map(row => row.textContent)
    const summary = () => document.querySelector('.resource-table tr.selected td:nth-child(5)')!.textContent
    expect(links()).toEqual(['全局资料', '投稿目标'])
    expect(summary()).toBe('全局资料, 投稿目标')
    switchPanel(/^English/)
    expect(links()).toEqual(['Global Resources', 'Submission target'])
    expect(summary()).toBe('Global Resources, Submission target')
    cleanup()
    await openInspector('/resources?resourceId=r-survey-url')
    expect(links().at(-1)).toBe('Submission target')
    expect((await GlobalResourceService.get(item.id))!.links.map(link => link.label)).toEqual(['Global Resources', 'Submission target'])
  })

  it.each([
    ['folder', 'Browser folder snapshot', '浏览器文件夹快照'],
    ['archive', 'ZIP index snapshot', 'ZIP 索引快照'],
  ] as const)('localises the source, tag and size of an indexed %s', async (sourceKind, english, chinese) => {
    const entries = preview.entries.map(entry => ({ ...entry, size: 15 }))
    await StudyCourseService.confirmManifest(offering, { ...preview, sourceKind, entries })
    const item = (await GlobalResourceService.list()).find(row => row.locations[0]?.provider === english)!
    expect(item).toMatchObject({ tags: ['course-material'], size: '15 bytes' })
    await openInspector('/resources?resourceId=' + item.id)
    const size = () => [...inspector().querySelectorAll('dt')].find(row => row.textContent === t('Size'))!.nextElementSibling!.textContent
    const cell = () => text('.resource-table tr.selected td:last-child')
    expect([provider(), tags(), size(), cell()]).toEqual([chinese, '课程资料', '15 字节', '15 字节'])
    switchPanel(/^English/)
    expect([provider(), tags(), size(), cell()]).toEqual([english, 'course-material', '15 bytes', '15 bytes'])
    expect(await GlobalResourceService.get(item.id)).toEqual(item)
  })

  it.each([['resource-eval-config', 'Local Connector'], ['resource-run-report', 'Workspace Demo Storage'], ['r-survey-url', 'arXiv'],
    ['r-aloha-pdf', 'Zotero'], ['resource-github-repo', 'GitHub'], ['resource-external-metrics', 'MLflow']])(
    'keeps the product name of %s', async (id, name) => {
      await openInspector('/resources?resourceId=' + id)
      expect(provider()).toBe(name)
      expect(tags()).toBe((await GlobalResourceService.get(id))!.tags.join(', '))
    })

  it('localises this browser as a location and keeps other device names', async () => {
    await GlobalResourceService.referenceSelectedFile({ name: 'current-browser', size: 10 }, { type: 'project', id: 'adaptive-agents' })
    const device = () => text('.location-row small')?.split(' · ')[0]
    await openInspector('/resources?resourceId=' + (await added('current-browser')).id)
    expect(device()).toBe('当前浏览器')
    expect(text('.inspector-shell h2')).toBe('current-browser')
    switchPanel(/^English/)
    expect(device()).toBe('current-browser')
    expect((await added('current-browser')).locations[0].deviceId).toBe('current-browser')
    cleanup()
    await openInspector('/resources?resourceId=resource-eval-config')
    expect(device()).toBe('research-pc')
  })

  it('localises the not-applicable requirement state', async () => {
    await openInspector(targetRoute)
    const option = () => text('.requirement-row option[value="not-applicable"]')
    expect(option()).toBe('不适用')
    switchPanel(/^English/)
    expect(option()).toBe('N/A')
  })

  it('localises the actor and note of a submission recorded in the app, and nothing else', async () => {
    await openInspector(targetRoute)
    press(t('Record actual submission'))
    fireEvent.change(inPanel().getByLabelText(t('Actual submitted time')), { target: { value: '2026-11-21T12:00' } })
    press(t('Confirm user-reported record'))
    await waitFor(async () => expect((await SubmissionService.getSnapshot()).submissions).toHaveLength(2))
    const snapshot = await SubmissionService.getSnapshot()
    const item = snapshot.submissions.at(-1)!
    cleanup()
    await openInspector(`${project}/submissions?submission=${item.id}`)
    const event = () => [...inspector().querySelectorAll('.status-event small')].map(row => row.textContent!)
    expect(event()[0]).toMatch(/ · 当前用户$/)
    expect(event()[1]).toBe('尚无回执，未经外部核实。')
    switchPanel(/^English/)
    expect(event()[0]).toMatch(/ · Current user$/)
    expect(event()[1]).toBe('Receipt missing; not externally verified.')
    expect((await SubmissionService.getSubmission(item.id))!.events).toEqual(item.events)
    cleanup()
    act(() => setLocale('zh-CN'))
    const other = { ...item, events: [{ ...item.events[0], source: 'externally-verified' as const }] }
    render(<MemoryRouter><SubmissionInspector selection={{ kind: 'submission', id: item.id }} onClose={vi.fn()} onChanged={vi.fn()}
      snapshot={{ ...snapshot, submissions: [other] }}/></MemoryRouter>)
    expect(event()[0]).toMatch(/ · Current user$/)
    expect(event()[1]).toBe('Receipt missing; not externally verified.')
  })
})

describe('rework 02: event names, source labels and word choice', () => {
  beforeEach(async () => { await resetStores(); await PlanningService.reset(); fallbacks.clear() })
  afterEach(async () => { vi.useRealTimers(); await resetStores() })
  const complete = () => expect([...fallbacks]).toEqual([])
  const titles = () => [...document.querySelectorAll('.calendar-item h3')].map(item => item.textContent)

  // R12
  it.each([
    ['2027-02-10', ['Atlas Research Conference · 摘要注册', 'Atlas Research Conference · 长文'],
      ['Atlas Research Conference · Abstract registration', 'Atlas Research Conference · Full paper']],
    ['2027-03-10', ['Atlas Research Conference · 补充材料'], ['Atlas Research Conference · Supplementary']],
  ])('localises only the event name of calendar deadlines on %s', async (day, zh, en) => {
    const stored = await GlobalCalendarService.query()
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(day + 'T12:00:00') })
    await GlobalTaskService.create({ projectId: 'adaptive-agents', title: 'Atlas · Full paper', stage: 'Paper writing',
      taskType: 'writing', dueDate: day })
    act(() => setLocale('zh-CN'))
    renderRoute('/calendar')
    await waitFor(() => expect(titles()).toHaveLength(zh.length + 1), { timeout: 4000 })
    expect(titles()).toEqual(expect.arrayContaining([...zh, 'Atlas · Full paper']))
    complete()
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(titles()).toEqual(expect.arrayContaining([...en, 'Atlas · Full paper']))
    const deadlines = (rows: CalendarItem[]) => rows.filter(row => row.sourceType === 'submission-deadline')
    expect(deadlines(await GlobalCalendarService.query())).toEqual(deadlines(stored))
  })

  it('localises the library source of a course resource, but not a ZIP with the same name', async () => {
    await StudyCourseService.addExistingResource(offering, 'r-survey-url')
    await StudyCourseService.confirmManifest(offering, { ...preview, sourceKind: 'archive', sourceLabel: 'Global Resource Library',
      entries: preview.entries.map(entry => ({ ...entry, size: 15 })) })
    act(() => setLocale('zh-CN'))
    renderRoute(`/study/courses/${offering}/materials`)
    await waitFor(() => expect(document.querySelectorAll('.course-material-row:not(.head)')).toHaveLength(2), { timeout: 4000 })
    const row = (title: string) => [...document.querySelectorAll('.course-material-row:not(.head)')]
      .find(item => item.querySelector('strong')?.textContent === title)!
    const source = (title: string) => row(title).querySelector(':scope > span')!.textContent
    const fact = (name: string) => [...inspector().querySelectorAll('dt')].find(item => item.textContent === name)!.nextElementSibling!.textContent
    expect([source('Autonomous Agents survey'), source('evaluation-config.yaml')]).toEqual(['全局资料库', 'Global Resource Library'])
    fireEvent.click(row('evaluation-config.yaml').querySelector('button')!)
    await waitFor(() => expect(fact('来源')).toBe('Global Resource Library'))
    expect(fact('大小')).toBe('15 字节')
    fireEvent.click(row('Autonomous Agents survey').querySelector('button')!)
    await waitFor(() => expect(fact('来源')).toBe('全局资料库'))
    switchPanel(/^English/)
    expect([source('Autonomous Agents survey'), fact('Source')]).toEqual(['Global Resource Library', 'Global Resource Library'])
    const view = await StudyCourseService.getOffering(offering)
    expect(view!.sources.map(item => item.label)).toEqual(['Global Resource Library', 'Global Resource Library'])
  })

  it('localises the origin of a course resource without a source', async () => {
    const resource = (await GlobalResourceService.get('resource-eval-config'))!
    act(() => setLocale('zh-CN'))
    const view = render(<CourseResourceInspector resource={resource} onClose={vi.fn()} onMark={vi.fn()}
      onCreateTask={vi.fn()} onStartTimer={vi.fn()} onOpen={vi.fn()}/>)
    expect(text('.study-inspector-facts dd')).toBe('本地')
    act(() => setLocale('en'))
    view.rerender(<CourseResourceInspector resource={resource} onClose={vi.fn()} onMark={vi.fn()}
      onCreateTask={vi.fn()} onStartTimer={vi.fn()} onOpen={vi.fn()}/>)
    expect(text('.study-inspector-facts dd')).toBe('local')
  })

  it('localises the term example', async () => {
    act(() => setLocale('zh-CN'))
    renderRoute('/study/courses')
    fireEvent.click(await screen.findByRole('button', { name: t('Add course') }))
    const term = document.querySelector('input[name="term"]')
    expect(term).toHaveAttribute('placeholder', '例如 2026/27 冬季学期')
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(term).toHaveAttribute('placeholder', 'Winter 2026/27')
    complete()
  })

  // R13
  it('heads the run sample size with 样本', async () => {
    act(() => setLocale('zh-CN'))
    renderRoute(`${project}/experiments/exp-evaluation/compare?runs=run-baseline,run-reflection`)
    await waitFor(() => expect(text('.compare-table th:last-child')).toBe('样本'), { timeout: 4000 })
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(text('.compare-table th:last-child')).toBe('Sample')
  })

  it('names the timeline review 回顾', async () => {
    act(() => setLocale('zh-CN'))
    renderRoute(`${project}/timeline`)
    const tabs = () => [...document.querySelectorAll('.timeline-tabs button')].map(item => item.textContent)
    await waitFor(() => expect(tabs()).toEqual(['路线图', '日程', '回顾']), { timeout: 4000 })
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(tabs()).toEqual(['Roadmap', 'Schedule', 'Review'])
  })

  it('keeps 样卷 for papers and 复习 for study', async () => {
    act(() => setLocale('zh-CN'))
    renderRoute(`/study/courses/${offering}/exams`)
    fireEvent.click(await screen.findByRole('tab', { name: t('Past Papers') }, { timeout: 4000 }))
    expect(within(screen.getByLabelText(t('Paper kind'))).getByRole('option', { name: '样卷' })).toHaveValue('sample')
    expect(t('Review')).toBe('复习')
    complete()
  })
})

describe('rework 02: the stored dataset name does not depend on the language', () => {
  beforeEach(async () => { await resetStores(); fallbacks.clear() })
  afterEach(resetStores)
  const experiment = 'exp-evaluation'
  const dataset = async (id: string) => (await ExperimentRepository.getRun('adaptive-agents', experiment, id))!.dataset
  const field = (name: 'Dataset' | 'Dataset version' | 'Split') =>
    within(inspector().querySelector<HTMLElement>('.manual-run-fields')!).getByLabelText(t(name))
  const shown = () => [...inspector().querySelectorAll('dt')].find(item => item.textContent === t('Dataset'))!.nextElementSibling!.textContent
  const openRun = async (id: string, locale: 'zh-CN' | 'en') => {
    await openInspector(`${project}/experiments/${experiment}/runs/${id}`)
    act(() => setLocale(locale))
  }

  // R19
  it.each([
    ['zh-CN', 'Dataset version', 'version'], ['zh-CN', 'Split', 'split'],
    ['en', 'Dataset version', 'version'], ['en', 'Split', 'split'],
  ] as const)('stores Unknown when the first dataset value is typed in %s: %s', async (locale, label, key) => {
    const run = await ExperimentRepository.createRun('adaptive-agents', experiment, 'No dataset yet')
    await openRun(run.id, locale)
    expect(await dataset(run.id)).toBeUndefined()
    fireEvent.change(field(label), { target: { value: 'v1' } })
    await waitFor(async () => expect((await dataset(run.id))?.[key]).toBe('v1'))
    const stored = await dataset(run.id)
    expect(stored).toEqual({ datasetName: 'Unknown', [key]: 'v1' })
    await waitFor(() => expect(field(label)).toHaveValue('v1'))
    for (const next of ['zh-CN', 'en', 'zh-CN'] as const) {
      act(() => setLocale(next))
      expect(shown()).toBe(next === 'en' ? 'Unknown' : '未知')
      expect(field('Dataset')).toHaveValue('Unknown')
      expect(await dataset(run.id)).toEqual(stored)
    }
    expect([...fallbacks]).toEqual([])
  })

  it.each(['zh-CN', 'en'] as const)('keeps a recorded dataset name in %s', async locale => {
    await openRun('run-baseline', locale)
    const before = await dataset('run-baseline')
    fireEvent.change(field('Dataset version'), { target: { value: 'v2' } })
    await waitFor(async () => expect((await dataset('run-baseline'))?.version).toBe('v2'))
    fireEvent.change(field('Split'), { target: { value: 'dev' } })
    await waitFor(async () => expect((await dataset('run-baseline'))?.split).toBe('dev'))
    expect(await dataset('run-baseline')).toEqual({ ...before, datasetName: 'RecoveryBench', version: 'v2', split: 'dev' })
    for (const next of ['zh-CN', 'en'] as const) {
      act(() => setLocale(next))
      expect(shown()).toBe('RecoveryBench')
      expect(field('Dataset')).toHaveValue('RecoveryBench')
    }
  })
})

/* ---- stage 3A rework 03 ---- */
describe('rework 03: wording by context, revision times and the tab title', () => {
  beforeEach(async () => { await resetStores(); fallbacks.clear() })
  afterEach(async () => { vi.useRealTimers(); await resetStores() })
  const complete = () => expect([...fallbacks]).toEqual([])
  const all = (selector: string) => [...document.querySelectorAll(selector)].map(item => item.textContent)
  const english = () => act(() => setLocale('en'))
  const appears = (selector: string) => waitFor(() => expect(document.querySelector(selector)).toBeInTheDocument(), { timeout: 4000 })
  const open = async (route: string, selector: string) => {
    act(() => setLocale('zh-CN'))
    renderRoute(route)
    await appears(selector)
  }

  // R20: the abstract deadline passed on 2027-02-15; the paper deadline is still ahead.
  it.each([
    ['opportunity details', '/research/venues?opportunity=opp-atlas-main', '.submission-inspector .temporal', 'Passed'],
    ['the deadline view', `${project}/submissions?view=deadlines`, '.temporal', 'passed'],
  ])('shows a deadline that is over as 已过期 in %s', async (_, route, selector, original) => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-02-20T12:00:00Z') })
    await open(route, selector)
    expect(all(selector).filter(item => ['通过', '已过期'].includes(item!))).toEqual(['已过期'])
    complete()
    english()
    expect(all(selector).filter(item => item === original)).toHaveLength(1)
  })

  it('still shows an exam result as 通过', async () => {
    await open(`/study/courses/${offering}/exams?assessment=assessment-system-theory-exam`, '.inspector-shell option[value="passed"]')
    expect(text('.inspector-shell option[value="passed"]')).toBe('通过')
    english()
    expect(text('.inspector-shell option[value="passed"]')).toBe('Passed')
  })

  // R21
  it('offers 需要复核 for a submission requirement and stores the same state', async () => {
    await open(targetRoute, '.requirement-row select')
    const select = document.querySelector<HTMLSelectElement>('.requirement-row select')!
    const option = () => text('.requirement-row option[value="needs-review"]')
    const before = jas(await stored()).requirementChecks
    expect(option()).toBe('需要复核')
    fireEvent.change(select, { target: { value: 'needs-review' } })
    const changed = async () => jas(await stored()).requirementChecks.filter((check, index) => check.state !== before[index]?.state)
    await waitFor(async () => expect((await changed()).map(check => check.state)).toEqual(['needs-review']))
    await waitFor(() => expect(document.querySelector('.requirement-row select')).toHaveDisplayValue('需要复核'))
    complete()
    english()
    expect(option()).toBe('Needs review')
    expect((await changed()).map(check => check.state)).toEqual(['needs-review'])
  })

  it('still offers 需要复习 for a learning unit', async () => {
    const unit = await StudyLearningService.createUnit(offering, { title: 'Kapitel 1' })
    await open(`/study/courses/${offering}/progress?unit=${unit.id}`, 'option[value="needs_review"]')
    expect(text('option[value="needs_review"]')).toBe('需要复习')
    english()
    expect(text('option[value="needs_review"]')).toBe('Needs review')
  })

  // R22
  it('names a linked submission target 投稿目标', async () => {
    await GlobalResourceService.linkResource('r-survey-url', { type: 'target', id: 'target-jas-rolling', label: 'Submission target' }, 'draft candidate')
    const links = (await GlobalResourceService.get('r-survey-url'))!.links
    await open('/resources?resourceId=r-survey-url', '.resource-linked-list')
    const kind = () => all('.resource-linked-list small').at(-1)
    expect(kind()).toBe('投稿目标 · 候选草稿')
    complete()
    english()
    expect(kind()).toBe('target · draft candidate')
    expect((await GlobalResourceService.get('r-survey-url'))!.links).toEqual(links)
  })

  it('still names the metric direction 目标值', async () => {
    await open(`${project}/experiments/exp-evaluation/runs/run-baseline`, '.run-inspector option[value="target"]')
    expect(text('.run-inspector option[value="target"]')).toBe('目标值')
    english()
    expect(text('.run-inspector option[value="target"]')).toBe('Target')
  })

  // R23
  it('separates date and time in the revision history and keeps the zone, note and stored value', async () => {
    const revisions = async () => (await SubmissionService.getSnapshot()).deadlines.flatMap(item => item.revisions)
    const before = await revisions()
    expect(before.map(item => item.originalLocalDatetime)).toContain('2027-02-28T23:59:00')
    await open('/research/venues?opportunity=opp-atlas-main', '.revision-history')
    for (const locale of ['zh-CN', 'en'] as const) {
      act(() => setLocale(locale))
      expect(all('.revision-history span').join()).not.toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:/)
      expect(all('.revision-history span')).toEqual(before.map(item =>
        `${item.originalLocalDatetime!.replace('T', ' ')} · AoE · ${item.note}`))
      expect(all('.revision-history span')[0]).toMatch(/^2027-02-21 23:59:00 · AoE · Original/)
    }
    expect(await revisions()).toEqual(before)
  })

  // R24
  it('uses a short parameter value placeholder', async () => {
    await open(`${project}/experiments/exp-evaluation/runs/run-baseline`, '.parameter-add')
    const input = () => inPanel().getByLabelText(t('Parameter value'))
    expect(input()).toHaveAttribute('placeholder', '参数值')
    english()
    expect(input()).toHaveAttribute('placeholder', 'typed value')
  })

  it('names the browser tab after the app, not one page', () => {
    expect(new DOMParser().parseFromString(indexHtml, 'text/html').title).toBe('Personal Workspace')
  })
})

/* ---- stage 3A rework 04 ---- */
describe('rework 04: run, reading, material and exam wording by context', () => {
  const reset = async () => { await resetStores(); await LiteratureService.reset(); fallbacks.clear() }
  beforeEach(reset)
  afterEach(reset)
  const experiment = `${project}/experiments/exp-evaluation`
  const course = `/study/courses/${offering}`
  const appears = (selector: string) => waitFor(() => expect(document.querySelector(selector)).toBeInTheDocument(), { timeout: 4000 })
  const open = async (route: string, selector: string) => {
    act(() => setLocale('zh-CN'))
    renderRoute(route)
    await appears(selector)
  }
  /** Chinese, English, then Chinese again, without any registered fallback. */
  const reads = (shown: () => unknown, chinese: unknown, original: unknown) => {
    expect(shown()).toEqual(chinese)
    act(() => setLocale('en'))
    expect(shown()).toEqual(original)
    act(() => setLocale('zh-CN'))
    expect(shown()).toEqual(chinese)
    expect([...fallbacks]).toEqual([])
  }
  const label = (selector: string) => () => text(selector)

  // R26
  it.each([
    ['the experiment overview', `${experiment}?tab=overview`, () => [...document.querySelectorAll('.run-summary-row')]
      .find(row => row.textContent?.includes('Interrupted local evaluation'))?.querySelector('small')?.textContent?.split(' · ')[0]],
    ['the run table', `${experiment}?tab=runs`, label('.runs-page table .run-status.failed')],
    ['the run cards', `${experiment}?tab=runs`, label('.run-cards .run-status.failed')],
    ['the run status options', `${experiment}/runs/run-failed-record`, label('.run-inspector option[value="failed"]')],
  ])('shows a failed run as 失败 in %s', async (_, route, shown) => {
    await open(route, '.run-summary-row, .run-cards, .run-inspector')
    reads(shown, '失败', 'Failed')
    expect((await ExperimentRepository.getRun('adaptive-agents', 'exp-evaluation', 'run-failed-record'))?.status).toBe('failed')
  })

  it('still offers 未通过 as an exam result', async () => {
    await open(`${course}/exams?assessment=assessment-system-theory-exam`, '.sitting-form')
    reads(label('.sitting-form option[value="failed"]'), '未通过', 'Failed')
  })

  // R27
  it('shows a read paper as 已读 in the project overview', async () => {
    await open(`${project}/overview`, '.reading-status.reviewed')
    reads(label('.reading-status.reviewed'), '已读', 'reviewed')
  })

  it('shows a read paper as 已读 in the details opened from the overview', async () => {
    await open(`${project}/overview`, '.reading-status.reviewed')
    fireEvent.click(document.querySelector('.reading-status.reviewed')!.closest('button')!)
    const field = () => [...document.querySelectorAll('aside dt')].find(item => item.textContent === t('Reading status'))?.nextElementSibling?.textContent
    await waitFor(() => expect(field()).toBeTruthy())
    reads(field, '已读', 'reviewed')
  })

  it('still offers 需要复核 for a submission requirement', async () => {
    await open(targetRoute, '.requirement-row select')
    reads(label('.requirement-row option[value="needs-review"]'), '需要复核', 'Needs review')
  })

  // R28
  it.each([
    ['course overview', label('.material-counts a[href$="category=notes"] span')],
    ['course tabs', () => [...document.querySelectorAll('.study-tabs .future-tab')].at(-1)?.firstChild?.textContent],
  ])('names the notes category 笔记 in the %s', async (_, shown) => {
    await open(`${course}/overview`, '.material-counts')
    reads(shown, '笔记', 'Notes')
  })

  it('names the notes category 笔记 in the material list, like the import wizard, and stores notes', async () => {
    await StudyCourseService.addExistingResource(offering, 'r-aloha-pdf')
    await open(`${course}/materials`, '.course-material-row select')
    const select = () => document.querySelector<HTMLSelectElement>('.course-material-row select')!
    fireEvent.change(select(), { target: { value: 'notes' } })
    const entry = async () => (await StudyCourseService.getOffering(offering))!.entries.find(item => item.resourceId === 'r-aloha-pdf')
    await waitFor(async () => expect((await entry())?.classification).toBe('notes'))
    await waitFor(() => expect(select()).toHaveValue('notes'))
    reads(() => select().selectedOptions[0].textContent, '笔记', 'Notes')
    expect((await entry())?.classification).toBe('notes')
    vi.stubGlobal('showDirectoryPicker', vi.fn())
    vi.spyOn(folderManifest, 'previewFolder').mockResolvedValue(preview)
    fireEvent.click(screen.getByRole('button', { name: t('Add materials') }))
    fireEvent.click(document.querySelector('.source-choice-grid button')!)
    await appears('.manifest-row select')
    expect(text('.manifest-row option[value="notes"]')).toBe(select().selectedOptions[0].textContent)
  })

  it('still names the notes field 备注 in the exam form', async () => {
    await open(`${course}/exams?assessment=assessment-system-theory-exam`, '.sitting-form')
    reads(() => [...document.querySelectorAll('.sitting-form label')].at(-1)?.textContent, '备注', 'Notes')
  })

  it('still names the notes field 备注 in the exercise form', async () => {
    const set = await StudyLearningService.createSet(offering, { title: 'Übung 1', kind: 'exercise' })
    const item = await StudyLearningService.createItem(offering, set.id, { itemCode: '1a' })
    await open(`${course}/exercises?exercise=${item.id}`, '.inspector-shell')
    const field = () => [...document.querySelectorAll('.inspector-shell label')].map(item => item.textContent).filter(item => ['备注', '笔记', 'Notes'].includes(item!))
    reads(field, ['备注'], ['Notes'])
  })

  // R29: one sitting this term and one in an earlier term.
  it.each([
    ['exam details', '.attempt-list li', false],
    ['sittings of this term', '.exam-history:not(.exam-history ~ .exam-history) li', true],
    ['earlier terms', '.exam-history ~ .exam-history li', true],
  ])('shows a failed sitting as 未通过 in the %s', async (_, selector, history) => {
    const { courseId } = (await StudyCourseService.getOffering(offering))!.offering
    const earlier = await StudyCourseService.createTermOffering(courseId, { term: 'WS 2025/26', enrollmentStatus: 'completed' })
    const exam = await StudyExamService.createAssessment(earlier.id, { title: 'Earlier exam', assessmentType: 'exam' })
    const failed = { participationStatus: 'attended', outcomeStatus: 'failed' } as const
    await StudyExamService.recordSitting(earlier.id, exam.id, failed)
    await StudyExamService.recordSitting(offering, 'assessment-system-theory-exam', failed)
    await open(`${course}/exams?assessment=assessment-system-theory-exam`, '.attempt-list li')
    if (history) fireEvent.click(document.querySelectorAll('.exam-view-tabs [role="tab"]')[2])
    await appears(selector)
    expect(document.querySelectorAll(selector)).toHaveLength(1)
    reads(() => text(selector)?.match(/(?:结果|result) ([^\s\d]+)/)?.[1], '未通过', 'failed')
    const snapshot = await StudyExamService.getSnapshot(offering)
    expect([...snapshot!.sittings, ...snapshot!.courseHistory.map(item => item.sitting)].map(item => item.outcomeStatus)).toEqual(['failed', 'failed'])
  })

  it('still shows a failed run as 失败 in the comparison', async () => {
    await open(`${experiment}/compare?runs=run-baseline,run-failed-record`, '.compare-table')
    reads(() => [...document.querySelectorAll('.compare-table tbody tr')].find(row => row.textContent?.includes('Interrupted'))?.children[1].textContent, '失败', 'failed')
  })
})
