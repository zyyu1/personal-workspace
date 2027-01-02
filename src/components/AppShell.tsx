import { t, td } from '../i18n'
import { useState, type ReactNode } from 'react'
import { BookOpen, BriefcaseBusiness, CalendarDays, CheckSquare, Clock3, Compass, FolderKanban, LayoutDashboard, Menu, Search, Send, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LanguageSwitcher } from './LanguageSwitcher'

const researchShortcuts = [
  [Compass, 'Venue Explorer', '/research/venues'],
  [Send, 'Submissions', '/research/projects/adaptive-agents/submissions'],
] as const

const navigation = [
  [LayoutDashboard, 'Dashboard'], [BookOpen, 'Study'], [FolderKanban, 'Research'],
  [BriefcaseBusiness, 'Work'], [CalendarDays, 'Calendar'], [CheckSquare, 'Tasks'], [FolderKanban, 'Resources'],
] as const

export function AppShell({ children, inspector, timer }: { children: ReactNode; inspector?: ReactNode; timer: ReactNode }) {
  const [mobileNav, setMobileNav] = useState(false)
  const location=useLocation(),navigate=useNavigate()
  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'is-open' : ''}`} aria-label={t('Global navigation')}>
      <div className="brand"><span className="brand-mark">P</span><span>Personal Workspace</span></div>
      <nav>{navigation.map(([Icon, label]) => {const enabled=['Study','Research','Resources','Calendar','Tasks'].includes(label),active=label==='Resources'?location.pathname==='/resources':label==='Calendar'?location.pathname==='/calendar':label==='Tasks'?location.pathname==='/tasks':label==='Study'?location.pathname.startsWith('/study'):label==='Research'?location.pathname.startsWith('/research'):false;return <button className={active?'nav-item active':'nav-item'} key={label} disabled={!enabled} title={!enabled?t('Not implemented in this increment'):td(label)} aria-current={active?'page':undefined} onClick={()=>{navigate(label==='Resources'?'/resources':label==='Calendar'?'/calendar':label==='Tasks'?'/tasks':label==='Study'?'/study/courses':'/research/projects/adaptive-agents/overview');setMobileNav(false)}}><Icon size={18}/><span>{td(label)}</span></button>})}</nav>
      {location.pathname.startsWith('/research') && <div className="research-shortcuts"><span>{t('Research')}</span>
        {researchShortcuts.map(([Icon, name, path]) => {
          const label = t(name)
          const active = name === 'Venue Explorer' ? location.pathname === path : location.pathname.includes('/submissions')
          return <button key={name} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}
            aria-label={label} title={label} onClick={() => { navigate(path); setMobileNav(false) }}>
            <Icon size={18} aria-hidden="true"/><span>{label}</span>
          </button>
        })}
      </div>}
      <div className="sidebar-foot"><span className="status-dot"/><span className="sidebar-foot-note">{t('Demo data · local-first')}</span><LanguageSwitcher/></div>
    </aside>
    {mobileNav && <button className="scrim" aria-label={t('Close navigation')} onClick={() => setMobileNav(false)}/>}
    <div className="workspace">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label={mobileNav ? t('Close menu') : t('Open menu')} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button>
        <div className="search"><Search size={17}/><span>{t('Search projects, tasks, papers…')}</span><kbd>⌘ K</kbd></div>
        <button className="quick-add" disabled title={t('Quick Add is outside this increment')}>{t('Add new')}</button>
      </header>
      <div className={`content-frame ${inspector ? 'with-inspector' : ''}`}>
        <main className="main-content">{children}</main>
        {inspector}
      </div>
    </div>
    {timer}
  </div>
}

export function MiniTimer({ running, label, seconds, busy, onToggle, onFinish, onDiscard }: { running?: boolean; label?: string; seconds: number; busy?:boolean; onToggle: () => void; onFinish: () => void; onDiscard:()=>void }) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  return <div className={`mini-timer ${running ? 'running' : ''}`}>
    <div><span className="eyebrow">{t('Focus timer')}</span><strong>{label ?? t('No active task')}</strong></div>
    <time>{mm}:{ss}</time>
    <button className="timer-toggle" onClick={onToggle} disabled={!label||busy}><Clock3 size={16}/>{!label?t('Start'):running?t('Pause'):t('Resume')}</button>
    {label&&<button className="timer-stop" onClick={onFinish} disabled={busy}>{t('Finish & save')}</button>}
    {label&&<button className="timer-discard" onClick={onDiscard} disabled={busy}>{t('Discard')}</button>}
  </div>
}
