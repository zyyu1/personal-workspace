import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { StrictMode, useLayoutEffect, useState } from 'react'
import { MemoryRouter } from 'react-router-dom'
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
