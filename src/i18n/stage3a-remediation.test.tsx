import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { StrictMode, useLayoutEffect, useState } from 'react'
import { BrowserRouter, MemoryRouter, useNavigate } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { InspectorShell } from '../components/InspectorShell'
import { AddResourceDialog } from '../features/research/resources/components/AddResourceDialog'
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
import { I18nProvider, setLocale, useI18n } from '.'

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
