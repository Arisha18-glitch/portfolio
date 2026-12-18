import { useState, useEffect } from 'react'
import { Menu, X, FileText } from 'lucide-react'
import { defaultProjects, experiences, sanitizeProjects } from './data/portfolioData'
import { DemoModal, ToastContainer, useToast } from './components/portfolio/Primitives'
import HeroSection from './components/portfolio/HeroSection'
import AISection from './components/portfolio/AISection'
import MLSection from './components/portfolio/MLSection'
import MernSection from './components/portfolio/MernSection'
import AutomationsSection from './components/portfolio/AutomationsSection'
import CredentialsAndContact from './components/portfolio/CredentialsAndContact'
import AdminPanel from './components/portfolio/AdminPanel'
import './App.css'

const NAV_ITEMS = [
  { id: 'ai', label: 'AI' },
  { id: 'ml', label: 'ML' },
  { id: 'mern', label: 'MERN' },
  { id: 'automations', label: 'Automations' },
  { id: 'projects', label: 'Archive' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  const [projects, setProjects] = useState(defaultProjects)
  const [showAdmin, setShowAdmin] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [demoModal, setDemoModal] = useState({ open: false, title: '', demoType: '', demoUrl: '' })
  const { toasts, add: addToast, remove: removeToast } = useToast()

  // Hash-based admin trigger (#admin)
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') setShowAdmin(true)
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  // Fetch projects from API with safe fallback (bump version when defaultProjects updates)
  useEffect(() => {
    const SCHEMA_VERSION = 'v5_2026_12_pred_fix'
    if (localStorage.getItem('local_projects_version') !== SCHEMA_VERSION) {
      localStorage.removeItem('local_projects')
      localStorage.setItem('local_projects_version', SCHEMA_VERSION)
    }

    fetch('/api/projects')
      .then(async r => {
        const text = await r.text()
        try {
          return JSON.parse(text)
        } catch {
          const local = localStorage.getItem('local_projects')
          return local ? { projects: sanitizeProjects(JSON.parse(local)) } : null
        }
      })
      .then(data => {
        if (data && data.projects && data.projects.length > 0) {
          setProjects(sanitizeProjects(data.projects))
        } else {
          const local = localStorage.getItem('local_projects')
          if (local) setProjects(sanitizeProjects(JSON.parse(local)))
        }
      })
      .catch(() => {
        const local = localStorage.getItem('local_projects')
        if (local) setProjects(sanitizeProjects(JSON.parse(local)))
      })
  }, [showAdmin])

  // Scroll progress + active section highlight
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docH > 0 ? y / docH : 0)

      const ids = ['home', 'ai', 'ml', 'mern', 'automations', 'skills', 'projects', 'contact']
      const pos = y + 180
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleDemoClick = (p) => {
    if (p.demoType === 'link') {
      window.open(p.demoUrl || p.liveLink, '_blank')
    } else if (p.demoType === 'image' || p.demoType === 'gif') {
      setDemoModal({ open: true, title: p.title, demoType: p.demoType, demoUrl: p.demoUrl })
    } else if (p.liveLink) {
      window.open(p.liveLink, '_blank')
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#0F0F0F]">
      {/* Top Scroll Progress Line */}
      <div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-[#FFD60A]"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
      />

      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <DemoModal
        isOpen={demoModal.open}
        onClose={() => setDemoModal(m => ({ ...m, open: false }))}
        title={demoModal.title}
        demoType={demoModal.demoType}
        demoUrl={demoModal.demoUrl}
      />

      {showAdmin && (
        <AdminPanel
          onClose={() => { setShowAdmin(false); window.location.hash = '' }}
          addToast={addToast}
        />
      )}

      {/* Sticky Editorial Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-[#0F0F0F] bg-[#F5F2EB]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex cursor-pointer items-center gap-2.5 group"
          >
            <img
              src="/arisha-nav.jpg"
              alt="Syeda Arisha Hassan"
              className="h-9 w-9 rounded-lg border-2 border-[#0F0F0F] object-cover object-center shadow-[2px_2px_0_#FFD60A] transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            <span className="font-display text-sm font-bold tracking-tight text-[#0F0F0F] sm:text-base">
              Syeda Arisha
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(item => {
              const isAct = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono-tech text-xs font-semibold transition-colors ${
                    isAct
                      ? 'border-2 border-[#0F0F0F] bg-[#FFD60A] text-[#0F0F0F]'
                      : 'border-2 border-transparent text-[#3D3C36] hover:text-[#0F0F0F] hover:bg-[#ECE8DE]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#0F0F0F] px-3.5 py-1.5 font-mono-tech text-xs font-bold text-[#FFD60A] transition-transform hover:-translate-y-0.5"
            >
              <FileText size={13} /> Resume
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(o => !o)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-2 border-[#0F0F0F] bg-white md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t-2 border-[#0F0F0F] bg-[#F5F2EB] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="cursor-pointer rounded-lg border border-[#0F0F0F]/20 bg-white px-4 py-2.5 text-left font-mono-tech text-xs font-bold text-[#0F0F0F]"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download="Syeda-Arisha-Hassan-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#0F0F0F] bg-[#FFD60A] px-4 py-2.5 font-mono-tech text-xs font-bold text-[#0F0F0F]"
              >
                <FileText size={14} /> Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <HeroSection onJump={go} />
        <AISection projects={projects} onDemoClick={handleDemoClick} />
        <MLSection projects={projects} onDemoClick={handleDemoClick} />
        <MernSection projects={projects} onDemoClick={handleDemoClick} />
        <AutomationsSection
          experiences={experiences}
          projects={projects}
          onDemoClick={handleDemoClick}
        />
        <CredentialsAndContact
          projects={projects}
          onDemoClick={handleDemoClick}
          addToast={addToast}
          onOpenAdmin={() => setShowAdmin(true)}
        />
      </main>
    </div>
  )
}
