import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, Github, Linkedin, ArrowDownRight, BrainCircuit, Activity, Layers, Workflow, Terminal } from 'lucide-react'
import { marqueeItems } from '../../data/portfolioData'
import {
  HuggingFaceIcon,
  GeminiIcon,
  OllamaIcon,
  MetaIcon,
  PyTorchIcon,
  PythonIcon,
  ScikitIcon,
  ShieldIcon,
  ReactIcon,
  FastAPIIcon,
  PostgresIcon,
  RedisIcon,
  N8nIcon,
  SupabaseIcon,
  CloudflareIcon,
  GitHubActionsIcon,
} from './TechIcons'

/* ─── Dot-Matrix Particle Field (60fps Canvas, cursor repulsion) ─── */
function DotMatrixField() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let width = 0
    let height = 0
    let dots = []

    const buildDots = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : 760
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const spacing = 32
      dots = []
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 })
        }
      }
    }

    buildDots()
    const onResize = () => buildDots()
    window.addEventListener('resize', onResize)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onLeave = () => { mouse.current = { x: -9999, y: -9999 } }
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const mx = mouse.current.x
      const my = mouse.current.y
      const radius = 125

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const dx = d.x - mx
        const dy = d.y - my
        const dist = Math.hypot(dx, dy)

        if (dist < radius && dist > 0.01) {
          const force = (1 - dist / radius) * 6.5
          d.vx += (dx / dist) * force
          d.vy += (dy / dist) * force
        }

        // Spring back to base position
        d.vx += (d.bx - d.x) * 0.08
        d.vy += (d.by - d.y) * 0.08
        d.vx *= 0.78
        d.vy *= 0.78
        d.x += d.vx
        d.y += d.vy

        const near = dist < radius
        ctx.beginPath()
        ctx.arc(d.x, d.y, near ? 2.4 : 1.35, 0, Math.PI * 2)
        ctx.fillStyle = near ? '#D9A700' : 'rgba(15, 15, 15, 0.13)'
        ctx.fill()
      }
      raf = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  )
}

/* ─── Liquid Morphing Yellow SVG Blob + Real Portrait ─── */
const BLOB_PATHS = [
  'M417,315Q390,380,328,412Q266,444,193,421Q120,398,79,336Q38,274,64,199Q90,124,158,86Q226,48,303,63Q380,78,412,150Q444,222,417,315Z',
  'M428,302Q402,374,335,414Q268,454,190,429Q112,404,70,338Q28,272,56,195Q84,118,154,75Q224,32,306,56Q388,80,421,155Q454,230,428,302Z',
  'M406,322Q376,394,307,422Q238,450,168,417Q98,384,65,317Q32,250,69,180Q106,110,174,77Q242,44,315,69Q388,94,412,172Q436,250,406,322Z',
]

function HeroBlobShowcase({ cursor }) {
  const tx = cursor.x * 18
  const ty = cursor.y * 18
  const blackTx = cursor.x * -12
  const blackTy = cursor.y * -10

  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[440px]">
      {/* Organic ink-black secondary accent blob */}
      <motion.svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -right-4 -top-2 h-[82%] w-[82%]"
        style={{ x: blackTx, y: blackTy }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      >
        <motion.path
          fill="#0F0F0F"
          animate={{
            d: [
              'M412,292Q384,384,296,408Q208,432,140,372Q72,312,96,216Q120,120,214,88Q308,56,374,128Q440,200,412,292Z',
              'M426,282Q398,374,308,418Q218,462,144,388Q70,314,90,214Q110,114,210,80Q310,46,382,120Q454,194,426,282Z',
              'M412,292Q384,384,296,408Q208,432,140,372Q72,312,96,216Q120,120,214,88Q308,56,374,128Q440,200,412,292Z',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      {/* Primary liquid morphing yellow blob */}
      <motion.svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ x: tx, y: ty }}
        transition={{ type: 'spring', stiffness: 110, damping: 20 }}
      >
        <motion.path
          fill="#FFD60A"
          stroke="#0F0F0F"
          strokeWidth="3"
          animate={{ d: [...BLOB_PATHS, BLOB_PATHS[0]] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      {/* Portrait container */}
      <motion.div
        className="relative z-10 h-[280px] w-[280px] overflow-hidden rounded-[34px] border-[3px] border-[#0F0F0F] bg-[#FFFFFF] sm:h-[310px] sm:w-[310px]"
        style={{
          boxShadow: '8px 8px 0 #0F0F0F',
          x: cursor.x * 8,
          y: cursor.y * 8,
        }}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/arisha-portrait.jpg"
          alt="Syeda Arisha Hassan"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-[#0F0F0F] bg-[#FFD60A] px-3.5 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F0F0F]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0F0F0F] animate-pulse" />
            SYS: READY
          </span>
          <span>PK · 2026</span>
        </div>
      </motion.div>

      {/* Floating micro-terminal tags */}
      <motion.div
        className="absolute -left-2 top-8 z-20 flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#0F0F0F] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[#10B981] shadow-[3px_3px_0_#10B981] sm:-left-6"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
        status: online
      </motion.div>

      <motion.div
        className="absolute -right-2 top-20 z-20 rounded-lg border-2 border-[#0F0F0F] bg-[#FFD60A] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] sm:-right-7"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        &gt; model.predict()
      </motion.div>

      <motion.div
        className="absolute -left-3 bottom-12 z-20 rounded-lg border-2 border-[#0F0F0F] bg-[#FF5A5F] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-white shadow-[3px_3px_0_#0F0F0F] sm:-left-8"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
      >
        POST /webhook
      </motion.div>

      <motion.div
        className="absolute bottom-4 right-2 z-20 rounded-lg border-2 border-[#0F0F0F] bg-[#2563EB] px-2.5 py-1 font-mono-tech text-[10px] font-bold text-white shadow-[3px_3px_0_#0F0F0F] sm:-right-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        acc: 97%
      </motion.div>
    </div>
  )
}

/* ─── Jump Cards below Hero (color-coded + real brand icons) ─── */
const JUMP_CARDS = [
  {
    id: 'ai',
    index: '01',
    title: 'AI & LLMs',
    sub: 'Fine-tuning · RAG · Ollama',
    metric: '33.9K samples',
    Icon: BrainCircuit,
    iconAnim: { rotate: [0, 6, -6, 0] },
    accent: '#FFD60A',
    accentDark: '#0F0F0F',
    softBg: '#FFF8D6',
    borderHover: '#D9A700',
    logos: [
      { key: 'hf', el: <HuggingFaceIcon size={15} /> },
      { key: 'gm', el: <GeminiIcon size={15} /> },
      { key: 'ol', el: <OllamaIcon size={15} /> },
      { key: 'mt', el: <MetaIcon size={15} /> },
    ],
  },
  {
    id: 'ml',
    index: '02',
    title: 'Machine Learning',
    sub: 'PyTorch · XGBoost · Security',
    metric: '97% acc · FYP',
    Icon: Activity,
    iconAnim: { scale: [1, 1.14, 1] },
    accent: '#10B981',
    accentDark: '#FFFFFF',
    softBg: '#DCFCE7',
    borderHover: '#059669',
    logos: [
      { key: 'pt', el: <PyTorchIcon size={15} /> },
      { key: 'py', el: <PythonIcon size={15} /> },
      { key: 'sk', el: <ScikitIcon size={15} /> },
      { key: 'sh', el: <ShieldIcon size={15} /> },
    ],
  },
  {
    id: 'mern',
    index: '03',
    title: 'Full-Stack Apps',
    sub: 'React 19 · FastAPI · Postgres',
    metric: '4 Client Builds',
    Icon: Layers,
    iconAnim: { y: [0, -3, 0] },
    accent: '#2563EB',
    accentDark: '#FFFFFF',
    softBg: '#DBEAFE',
    borderHover: '#1D4ED8',
    logos: [
      { key: 're', el: <ReactIcon size={15} /> },
      { key: 'fa', el: <FastAPIIcon size={15} /> },
      { key: 'pg', el: <PostgresIcon size={15} /> },
      { key: 'rd', el: <RedisIcon size={15} /> },
    ],
  },
  {
    id: 'automations',
    index: '04',
    title: 'Automations',
    sub: 'n8n · Agents · Webhooks',
    metric: 'Live Pipeline',
    Icon: Workflow,
    iconAnim: { rotate: [0, 90, 0] },
    accent: '#FF5A5F',
    accentDark: '#FFFFFF',
    softBg: '#FFE4E6',
    borderHover: '#E11D48',
    logos: [
      { key: 'n8', el: <N8nIcon size={15} /> },
      { key: 'sb', el: <SupabaseIcon size={15} /> },
      { key: 'cf', el: <CloudflareIcon size={15} /> },
      { key: 'gh', el: <GitHubActionsIcon size={15} /> },
    ],
  },
]

const MARQUEE_DOT_COLORS = ['#FFD60A', '#10B981', '#3B82F6', '#FF5A5F', '#A78BFA']

function JumpCard({ item, onJump }) {
  const [hover, setHover] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const Icon = item.Icon

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOffset({
      x: ((e.clientX - r.left) / r.width - 0.5) * 8,
      y: ((e.clientY - r.top) / r.height - 0.5) * 8,
    })
  }

  return (
    <motion.button
      type="button"
      onClick={() => onJump(item.id)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setOffset({ x: 0, y: 0 }) }}
      onMouseMove={onMove}
      animate={{ x: offset.x, y: hover ? offset.y - 4 : 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className="group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#0F0F0F] p-5 text-left transition-colors"
      style={{
        backgroundColor: hover ? item.softBg : '#FFFFFF',
        boxShadow: hover ? `6px 6px 0 ${item.accent}, 8px 8px 0 #0F0F0F` : `4px 4px 0 #0F0F0F`,
      }}
    >
      {/* Top colored accent bar */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
        style={{ background: item.accent }}
        aria-hidden="true"
      />

      <div className="mb-3.5 mt-1 flex items-center justify-between">
        <span
          className="rounded-md px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider"
          style={{
            background: hover ? item.accent : '#F5F2EB',
            color: hover ? item.accentDark : '#0F0F0F',
            border: '1px solid rgba(15,15,15,0.2)',
          }}
        >
          [{item.index}]
        </span>
        <motion.span
          animate={hover ? item.iconAnim : { rotate: 0, scale: 1, y: 0 }}
          transition={{ duration: 0.7, repeat: hover ? Infinity : 0, ease: 'easeInOut' }}
          className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F]"
          style={{
            background: hover ? '#0F0F0F' : item.accent,
            color: hover ? item.accent : item.accentDark,
          }}
        >
          <Icon size={18} />
        </motion.span>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#0F0F0F]">
            {item.title}
          </h3>
          <ArrowDownRight
            size={18}
            style={{ color: hover ? '#0F0F0F' : item.borderHover }}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </div>
        <p className="mt-1 font-mono-tech text-[11px] text-[#5C5B54] group-hover:text-[#0F0F0F]">
          {item.sub}
        </p>
      </div>

      {/* Real brand icon strip + metric */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#0F0F0F]/10 pt-3">
        <div className="flex -space-x-1">
          {item.logos.map(l => (
            <span
              key={l.key}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0F0F0F]/25 bg-white shadow-sm"
            >
              {l.el}
            </span>
          ))}
        </div>
        <span
          className="inline-flex w-fit items-center rounded-md border border-[#0F0F0F]/20 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#0F0F0F]"
          style={{ background: hover ? '#FFFFFF' : item.softBg }}
        >
          {item.metric}
        </span>
      </div>
    </motion.button>
  )
}

export default function HeroSection({ onJump }) {
  const [cursor, setCursor] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setCursor({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    })
  }

  return (
    <>
      <section
        id="home"
        onMouseMove={handleMove}
        onMouseLeave={() => setCursor({ x: 0, y: 0 })}
        className="relative overflow-hidden border-b-2 border-[#0F0F0F] bg-[#F5F2EB] pb-16 pt-28 sm:pt-32"
      >
        <DotMatrixField />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#0F0F0F] bg-[#FFFFFF] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] shadow-[3px_3px_0_#FFD60A]">
                <Terminal size={13} />
                <span>AI Engineer / Full-Stack / Automation Architect</span>
              </div>

              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-[#0F0F0F] sm:text-6xl lg:text-7xl">
                Syeda{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">Arisha</span>
                  <span
                    className="absolute bottom-1 left-0 right-0 z-0 h-4 -rotate-1 bg-[#FFD60A]"
                    aria-hidden="true"
                  />
                </span>
                <br />
                Hassan.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#42413B] sm:text-lg">
                Software Engineering student (COMSATS, Sep 2027) &amp; Co-Founder of{' '}
                <span className="font-mono-tech font-semibold text-[#0F0F0F]">Zenoria</span>. Fine-tuning LLMs with{' '}
                <span className="font-mono-tech font-semibold text-[#0F0F0F]">QLoRA</span>, shipping{' '}
                <span className="font-mono-tech font-semibold text-[#0F0F0F]">97%</span> accurate ML pipelines,
                full-stack <span className="font-mono-tech font-semibold text-[#0F0F0F]">React / FastAPI</span> apps,
                and <span className="font-mono-tech font-semibold text-[#0F0F0F]">n8n</span> automations.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="/resume.pdf"
                  download="Syeda-Arisha-Hassan-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0F0F0F] bg-[#0F0F0F] px-6 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#FFD60A] shadow-[4px_4px_0_#FFD60A] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Download size={15} />
                  Download CV
                </a>
                <button
                  type="button"
                  onClick={() => onJump('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#0F0F0F] bg-[#FFD60A] px-6 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0F0F0F] shadow-[4px_4px_0_#0F0F0F] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Mail size={15} />
                  Contact Me
                </button>
              </div>

              {/* Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href="https://github.com/Arisha18-glitch"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                >
                  <Github size={14} /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/sayedaarisha1218"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
                <a
                  href="https://huggingface.co/SyedaArisha"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                >
                  <span>🤗</span> Hugging Face
                </a>
                <a
                  href="mailto:arisha1218hassan@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                >
                  <Mail size={14} /> Email
                </a>
              </div>
            </motion.div>

            {/* Right column — liquid morphing blob & portrait */}
            <HeroBlobShowcase cursor={cursor} />
          </div>

          {/* 4 Interactive Jump-Cards */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JUMP_CARDS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.07, duration: 0.45 }}
              >
                <JumpCard item={item} onJump={onJump} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Multi-Accent Ticker Marquee */}
      <div className="overflow-hidden border-b-2 border-[#0F0F0F] bg-[#0F0F0F] py-3 text-[#F5F2EB]">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-8 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap"
            >
              <span style={{ color: i % 5 === 0 ? '#FFD60A' : '#F5F2EB' }}>{item}</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: MARQUEE_DOT_COLORS[i % MARQUEE_DOT_COLORS.length] }}
              />
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
