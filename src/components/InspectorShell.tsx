import { t, td, tm, getLocale } from '../i18n'
import { useCallback, useLayoutEffect, useId, useRef, type ReactNode } from 'react'
import { AlertCircle, Inbox, LoaderCircle, X } from 'lucide-react'
import { InlineLanguageSwitcher } from './LanguageSwitcher'

const focusableSelector = 'button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex^="-"])'

function isAvailable(element?: HTMLElement | null): element is HTMLElement {
  if (!element?.isConnected || element.matches(':disabled') || element.closest('[inert],[hidden],[aria-hidden="true"]')) return false
  if (element.checkVisibility) return element.checkVisibility({ visibilityProperty: true })
  for (let node: HTMLElement | null = element; node; node = node.parentElement) {
    const style = getComputedStyle(node)
    if (style.display === 'none' || style.visibility === 'hidden') return false
  }
  return true
}

function foregroundPanel(excluding?: HTMLElement) {
  return [...document.querySelectorAll<HTMLElement>('.inspector-shell')]
    .reverse().find(panel => panel !== excluding && isAvailable(panel))
}

function foregroundModal(excluding?: HTMLElement) {
  return [...document.querySelectorAll<HTMLElement>('[aria-modal="true"],.modal-backdrop,dialog[open]')]
    .some(modal => !excluding?.contains(modal) && isAvailable(modal))
}

type InspectorState='ready'|'loading'|'error'|'empty'

export function InspectorShell({title,eyebrow,onClose,children,className='',label='Context inspector',state='ready',message,full=false,returnFocusTo}:{title:string;eyebrow?:ReactNode;onClose:()=>void;children?:ReactNode;className?:string;label?:string;state?:InspectorState;message?:string;full?:boolean;returnFocusTo?:HTMLElement|null}){
  const titleId = useId()
  const panelRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)

  const requestClose = useCallback(() => {
    const panel = panelRef.current
    const target = returnFocus.current
    // React preserves focus on connected elements outside the panel during a close commit.
    if (panel && !panel.contains(document.activeElement) && isAvailable(target) &&
        foregroundPanel() === panel && !foregroundModal(panel)) {
      target.focus()
    }
    onCloseRef.current()
  }, [])

  useLayoutEffect(() => {
    onCloseRef.current = onClose
    if (isAvailable(returnFocusTo)) returnFocus.current = returnFocusTo
  }, [onClose, returnFocusTo])

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const previouslyFocused = document.activeElement
    if (!returnFocus.current && previouslyFocused instanceof HTMLElement &&
        previouslyFocused !== document.body && !panel.contains(previouslyFocused)) {
      returnFocus.current = previouslyFocused
    }

    const key = (event: KeyboardEvent) => {
      if ((event.key !== 'Escape' && event.key !== 'Tab') || event.defaultPrevented ||
          foregroundModal() || foregroundPanel() !== panel) return
      if (event.key === 'Escape') {
        if (event.isComposing || event.repeat) return
        event.preventDefault()
        requestClose()
        return
      }

      const focusable = [...panel.querySelectorAll<HTMLElement>(focusableSelector)].filter(isAvailable)
      const first = focusable[0]
      const last = focusable.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', key)
    if (!foregroundModal()) closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', key)
      const target = returnFocus.current
      const nextPanel = foregroundPanel(panel)
      if (isAvailable(target) && !foregroundModal(panel) &&
          (!nextPanel || nextPanel.contains(target))) {
        target.focus()
      }
    }
  }, [requestClose])

  const status=state==='loading'?<div className="inspector-shell-state" role="status"><LoaderCircle className="spin"/><strong>{t('Loading details…')}</strong></div>:state==='error'?<div className="inspector-shell-state" role="alert"><AlertCircle/><strong>{message?tm(message):t('Details are unavailable.')}</strong></div>:state==='empty'?<div className="inspector-shell-state"><Inbox/><strong>{message?tm(message):t('Nothing selected.')}</strong></div>:children
  return <aside ref={panelRef} className={`inspector-shell ${className} ${full?'inspector-shell-full':''}`} role="complementary" aria-label={td(label)} tabIndex={-1}>
    <header className="inspector-shell-header"><div>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h2 id={titleId}>{title}</h2></div><button ref={closeRef} className="icon-button" onClick={requestClose} aria-label={t('Close {label}',{label:getLocale()==='en'?label.toLowerCase():td(label)})}><X/></button><InlineLanguageSwitcher context="inspector"/></header>
    <div className="inspector-shell-body">{status}</div>
  </aside>
}
