import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Mail, Github, Linkedin, Send, Loader2, Check, Copy, ArrowUpRight, Eye, FileText, Settings, GraduationCap, Users, Phone } from 'lucide-react'
import { skillPillars, certifications, education, categorizeDomain } from '../../data/portfolioData'
import { TechBadge } from './TechIcons'

const PILLAR_THEMES = {
  ai: { bg: '#FFF8D6', bar: '#FFD60A', shadow: '#FFD60A' },
  ml: { bg: '#DCFCE7', bar: '#10B981', shadow: '#10B981' },
  mern: { bg: '#DBEAFE', bar: '#2563EB', shadow: '#2563EB' },
  automation: { bg: '#FFE4E6', bar: '#FF5A5F', shadow: '#FF5A5F' },
}

const PROVIDER_COLORS = {
  IBM: '#0F62FE',
  Google: '#EA4335',
  Coursera: '#0056D2',
  'HEC / DeepLearning.AI': '#7C3AED',
}

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'ml', label: 'ML & Signals' },
  { id: 'mern', label: 'MERN Stack' },
  { id: 'automation', label: 'Automations' },
]

export default function CredentialsAndContact({ projects, onDemoClick, addToast, onOpenAdmin }) {
  const [filter, setFilter] = useState('all')
  const [copied, setCopied] = useState(false)

  // Contact form
  const [formName, setFormName] = useState('')
  const [formEmail, setFormEmail] = useState('')
  const [formSubject, setFormSubject] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const [formLoading, setFormLoading] = useState(false)
  const [formSuccess, setFormSuccess] = useState(false)
  const [formError, setFormError] = useState('')

  const visibleProjects = filter === 'all'
    ? projects
    : projects.filter(p => (p.domain || categorizeDomain(p)) === filter)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('arisha1218hassan@gmail.com')
    setCopied(true)
    addToast('Email copied to clipboard!', 'success')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess(false)

    const lastSubmit = localStorage.getItem('lastContactSubmit')
    if (lastSubmit && Date.now() - parseInt(lastSubmit, 10) < 5 * 60 * 1000) {
      setFormError('Please wait a few minutes before sending another message.')
      return
    }
    if (!formName.trim() || !formEmail.trim() || !formSubject.trim() || !formMessage.trim()) {
      setFormError('Please fill in all fields.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.trim())) {
      setFormError('Please enter a valid email address.')
      return
    }

    setFormLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName.trim(),
          email: formEmail.trim(),
          subject: formSubject.trim(),
          message: formMessage.trim(),
        }),
      })
      const text = await res.text()
      let data
      try {
        data = JSON.parse(text)
      } catch {
        throw new Error('API unavailable locally. Run "npx vercel dev" or email directly.')
      }
      if (!res.ok) throw new Error(data.error || 'Server error')
      localStorage.setItem('lastContactSubmit', Date.now().toString())
      setFormSuccess(true)
      setFormName('')
      setFormEmail('')
      setFormSubject('')
      setFormMessage('')
      addToast('Message sent successfully!', 'success')
    } catch (err) {
      setFormError(err.message || 'Something went wrong.')
      addToast('Failed to send message.', 'error')
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <>
      {/* ─── 2x2 SKILLS GRID & CERTIFICATIONS ─── */}
      <section id="skills" className="border-b-2 border-[#0F0F0F] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#5C5B54]">
                05 / Capabilities &amp; Credentials
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#0F0F0F] sm:text-5xl">
                Full-spectrum stack.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#42413B]">
              A 2x2 breakdown across AI, Machine Learning, Full-Stack MERN, and Autonomous Workflows.
            </p>
          </div>

          {/* Reference 2x2 Color-Coded Skill Grid with real brand icons */}
          <div className="grid gap-5 md:grid-cols-2">
            {skillPillars.map((pillar, idx) => {
              const theme = PILLAR_THEMES[pillar.id] || PILLAR_THEMES.ai
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.06 }}
                  className="relative overflow-hidden rounded-2xl border-2 border-[#0F0F0F] p-6"
                  style={{
                    background: theme.bg,
                    boxShadow: `5px 5px 0 ${theme.shadow}, 7px 7px 0 #0F0F0F`,
                  }}
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
                    style={{ background: theme.bar }}
                    aria-hidden="true"
                  />
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#0F0F0F]">
                      {pillar.tag}
                    </span>
                    <span
                      className="h-4 w-4 rounded-full border-2 border-[#0F0F0F]"
                      style={{ background: theme.bar }}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F0F0F]">{pillar.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.skills.map(s => (
                      <TechBadge key={s} name={s} />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Education & Leadership */}
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-[#0F0F0F] bg-[#0F0F0F] p-6 text-[#F5F2EB] shadow-[5px_5px_0_#FFD60A]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#FFD60A]">
                  <GraduationCap size={14} /> Education
                </span>
                <span className="rounded-md bg-[#FFD60A] px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#0F0F0F]">
                  CGPA {education.cgpa}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">{education.degree}</h3>
              <p className="mt-1 text-sm text-[#C8C6BC]">{education.institution}</p>
              <p className="mt-2 font-mono-tech text-[11px] text-[#FFD60A]">{education.period}</p>
              <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-[#E9E7DE]">
                {education.honors}
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#0F0F0F] bg-[#FFD60A] p-6 text-[#0F0F0F] shadow-[5px_5px_0_#0F0F0F]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#0F0F0F]">
                  <Users size={14} /> Leadership
                </span>
                <span className="rounded-md border border-[#0F0F0F] bg-white px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#0F0F0F]">
                  {education.leadership.period}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F0F0F]">{education.leadership.role}</h3>
              <p className="mt-1 text-sm font-medium text-[#2A2A27]">{education.leadership.org}</p>
              <p className="mt-3 border-t border-[#0F0F0F]/20 pt-3 font-mono-tech text-[11px] font-semibold text-[#0F0F0F]">
                Languages: English (Fluent) · Urdu (Native)
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div id="certifications" className="mt-16 pt-4">
            <div className="mb-6 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#0F0F0F]">
              <Award size={15} /> Certifications &amp; Honors
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((c, idx) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex flex-col justify-between rounded-2xl border-2 border-[#0F0F0F] bg-[#FFFFFF] p-5 transition-all hover:-translate-y-1 hover:bg-[#FFD60A]/15"
                  style={{ boxShadow: '3px 3px 0 #0F0F0F' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-md border border-[#0F0F0F] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-white"
                        style={{ background: PROVIDER_COLORS[c.provider] || '#0F0F0F' }}
                      >
                        {c.provider}
                      </span>
                      <span className="font-mono-tech text-[10px] font-semibold text-[#5C5B54]">
                        {c.date}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#0F0F0F]">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B4A43]">{c.desc}</p>
                  </div>
                  {c.credentialId && (
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0F0F0F]/10 pt-2 font-mono-tech text-[10px] text-[#5C5B54]">
                      <span>ID: {c.credentialId}</span>
                      {c.verifyUrl && (
                        <a
                          href={c.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 font-bold text-[#0F0F0F] underline decoration-[#0F0F0F]/40 underline-offset-2 hover:text-[#2563EB] hover:decoration-[#2563EB]"
                        >
                          Verify <ArrowUpRight size={11} />
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FULL PROJECT VAULT (includes all Admin-managed projects) ─── */}
      <section id="projects" className="border-b-2 border-[#0F0F0F] bg-[#F5F2EB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#5C5B54]">
                Archive / {projects.length} Shipped Builds
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl">
                Complete Project Index
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map(tab => {
                const active = filter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`cursor-pointer rounded-lg border-2 border-[#0F0F0F] px-3 py-1.5 font-mono-tech text-[11px] font-bold transition-colors ${
                      active
                        ? 'bg-[#0F0F0F] text-[#FFD60A]'
                        : 'bg-white text-[#0F0F0F] hover:bg-[#FFD60A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map(p => (
              <div
                key={p._id || p.title}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#0F0F0F] bg-white p-4 shadow-[3px_3px_0_#0F0F0F]"
              >
                <div>
                  {p.image && (
                    <button
                      type="button"
                      onClick={() => onDemoClick(p)}
                      className="group/img mb-3 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-lg border border-[#0F0F0F]/20 bg-[#F5F2EB]"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover/img:scale-[1.04]"
                      />
                    </button>
                  )}
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded border border-[#0F0F0F]/25 bg-[#F5F2EB] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-[#0F0F0F]">
                      {p.domain || categorizeDomain(p)}
                    </span>
                    {p.metric && (
                      <span className="font-mono-tech text-[10px] font-bold text-[#9A7400]">
                        {p.metric}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug text-[#0F0F0F]">
                    {p.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C5B54]">{p.desc}</p>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-[#0F0F0F]/10 pt-2.5">
                  {p.demoUrl && (
                    <button
                      type="button"
                      onClick={() => onDemoClick(p)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono-tech text-[10px] font-bold text-[#0F0F0F] hover:underline"
                    >
                      <Eye size={12} /> Demo
                    </button>
                  )}
                  {p.liveLink && (
                    <a
                      href={p.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold text-[#0F0F0F] hover:underline"
                    >
                      Live <ArrowUpRight size={12} />
                    </a>
                  )}
                  {p.githubLink && (
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold text-[#5C5B54] hover:text-[#0F0F0F]"
                    >
                      <Github size={12} /> Repo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section id="contact" className="bg-[#0F0F0F] py-20 text-[#F5F2EB] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFD60A]/50 bg-[#FFD60A]/10 px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#FFD60A]">
                <span className="h-2 w-2 rounded-full bg-[#FFD60A] animate-pulse" />
                Open for collaborations &amp; roles
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Let’s build something{' '}
                <span className="text-[#FFD60A]">unmistakably sharp</span>.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C8C6BC] sm:text-base">
                Whether you need a fine-tuned domain LLM, a real-time ML pipeline, a scalable MERN app, or automated
                n8n agents — drop a message and I’ll respond quickly.
              </p>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full max-w-sm cursor-pointer items-center justify-between rounded-xl border-2 border-white/15 bg-white/5 px-4 py-3 text-left transition-colors hover:border-[#FFD60A]"
                >
                  <span className="flex items-center gap-3 font-mono-tech text-xs text-white">
                    <Mail size={16} className="text-[#FFD60A]" />
                    arisha1218hassan@gmail.com
                  </span>
                  {copied ? <Check size={15} className="text-[#FFD60A]" /> : <Copy size={15} className="text-white/60" />}
                </button>

                <a
                  href="tel:+923161657339"
                  className="flex w-full max-w-sm items-center gap-3 rounded-xl border-2 border-white/15 bg-white/5 px-4 py-3 font-mono-tech text-xs text-white transition-colors hover:border-[#FFD60A]"
                >
                  <Phone size={16} className="text-[#FFD60A]" />
                  +92-316-1657339
                </a>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href="https://github.com/Arisha18-glitch"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 font-mono-tech text-xs font-semibold text-white transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
                  >
                    <Github size={14} /> GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/sayedaarisha1218"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 font-mono-tech text-xs font-semibold text-white transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFD60A] bg-[#FFD60A] px-4 py-2 font-mono-tech text-xs font-bold text-[#0F0F0F] transition-opacity hover:opacity-90"
                  >
                    <FileText size={14} /> Resume PDF
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border-2 border-[#FFD60A] bg-[#F5F2EB] p-6 text-[#0F0F0F] shadow-[8px_8px_0_#FFD60A] sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="flbl">Name</label>
                  <input
                    id="contact-name"
                    className="finp"
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="flbl">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="finp"
                    value={formEmail}
                    onChange={e => setFormEmail(e.target.value)}
                    placeholder="you@domain.com"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="contact-subject" className="flbl">Subject</label>
                <input
                  id="contact-subject"
                  className="finp"
                  value={formSubject}
                  onChange={e => setFormSubject(e.target.value)}
                  placeholder="Project / Collaboration / Role"
                />
              </div>
              <div className="mt-4">
                <label htmlFor="contact-message" className="flbl">Message</label>
                <textarea
                  id="contact-message"
                  className="farea"
                  value={formMessage}
                  onChange={e => setFormMessage(e.target.value)}
                  placeholder="Tell me what you're building…"
                  rows={4}
                />
              </div>

              {formError && (
                <div className="mt-3 rounded-lg border border-red-600/40 bg-red-50 px-3 py-2 font-mono-tech text-xs text-red-700">
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="mt-3 rounded-lg border border-emerald-700/40 bg-emerald-50 px-3 py-2 font-mono-tech text-xs text-emerald-800">
                  Message received — thank you!
                </div>
              )}

              <button
                id="contact-submit"
                type="submit"
                disabled={formLoading}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0F0F0F] bg-[#0F0F0F] px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#FFD60A] shadow-[4px_4px_0_#FFD60A] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {formLoading ? <><Loader2 size={15} className="spin" /> Sending…</> : <><Send size={14} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/15 bg-[#0F0F0F] py-6 text-[#9E9C93]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 font-mono-tech text-[11px] sm:px-8">
          <span>© 2026 Syeda Arisha Hassan · Built with React, Framer Motion &amp; Canvas</span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] text-[#C8C6BC] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
            title="Open Project Admin Panel"
          >
            <Settings size={13} /> Admin
          </button>
        </div>
      </footer>
    </>
  )
}
