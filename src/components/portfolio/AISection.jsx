import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, Eye, Sparkles } from 'lucide-react'
import { TokenStreamText, ScrambleNumber } from './Primitives'
import { TechBadge } from './TechIcons'

/* ─── Live 2D Neural Network Mesh Canvas ─── */
function NeuralMeshCanvas() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let width = 0
    let height = 0
    let nodes = []
    let pulses = []

    const init = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : 650
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(44, Math.max(22, Math.floor((width * height) / 22000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 2 + Math.random() * 2.2,
      }))
    }

    init()
    const onResize = () => init()
    window.addEventListener('resize', onResize)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onLeave = () => { mouse.current = { x: -9999, y: -9999 } }
    canvas.parentElement?.addEventListener('mousemove', onMove, { passive: true })
    canvas.parentElement?.addEventListener('mouseleave', onLeave)

    let frame = 0
    const render = () => {
      frame++
      ctx.clearRect(0, 0, width, height)
      const mx = mouse.current.x
      const my = mouse.current.y

      // Update nodes
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 10 || n.x > width - 10) n.vx *= -1
        if (n.y < 10 || n.y > height - 10) n.vy *= -1
      }

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.22
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(15, 15, 15, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()

            // Occasionally fire yellow pulse along edge
            if (pulses.length < 18 && frame % 16 === 0 && Math.random() < 0.04) {
              pulses.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, speed: 0.02 + Math.random() * 0.02 })
            }
          }
        }
        // Connect near cursor
        const dm = Math.hypot(nodes[i].x - mx, nodes[i].y - my)
        if (dm < 175) {
          ctx.beginPath()
          ctx.moveTo(nodes[i].x, nodes[i].y)
          ctx.lineTo(mx, my)
          ctx.strokeStyle = `rgba(217, 167, 0, ${(1 - dm / 175) * 0.65})`
          ctx.lineWidth = 1.4
          ctx.stroke()
        }
      }

      // Update & draw pulses
      pulses = pulses.filter(p => p.t < 1)
      for (const p of pulses) {
        p.t += p.speed
        const px = p.ax + (p.bx - p.ax) * p.t
        const py = p.ay + (p.by - p.ay) * p.t
        ctx.beginPath()
        ctx.arc(px, py, 3, 0, Math.PI * 2)
        ctx.fillStyle = '#FFD60A'
        ctx.fill()
        ctx.strokeStyle = '#0F0F0F'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Draw nodes
      for (const n of nodes) {
        const dm = Math.hypot(n.x - mx, n.y - my)
        const hot = dm < 175
        ctx.beginPath()
        ctx.arc(n.x, n.y, hot ? n.r + 1.8 : n.r, 0, Math.PI * 2)
        ctx.fillStyle = hot ? '#FFD60A' : '#0F0F0F'
        ctx.fill()
        if (hot) {
          ctx.strokeStyle = '#0F0F0F'
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      }

      raf = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
      aria-hidden="true"
    />
  )
}

/* ─── Context Beam Graph Links ─── */
const BEAM_LINKS = [
  { from: 0, to: 1, x1: '26%', y1: '28%', x2: '74%', y2: '28%', label: 'QLoRA' },
  { from: 0, to: 2, x1: '26%', y1: '28%', x2: '26%', y2: '74%', label: 'Local LLM' },
  { from: 1, to: 3, x1: '74%', y1: '28%', x2: '74%', y2: '74%', label: 'Vectors' },
  { from: 2, to: 3, x1: '26%', y1: '74%', x2: '74%', y2: '74%', label: 'RAG' },
  { from: 0, to: 3, x1: '26%', y1: '28%', x2: '74%', y2: '74%', label: 'Context' },
]

export default function AISection({ projects, onDemoClick }) {
  const sectionRef = useRef(null)
  const [hoveredIdx, setHoveredIdx] = useState(null)

  // Scroll-triggered morph: solid organic shape -> wireframe mesh grid
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })
  const solidOpacity = useTransform(scrollYProgress, [0, 0.9], [0.85, 0.14])
  const wireOpacity = useTransform(scrollYProgress, [0.1, 1], [0.08, 0.55])
  const morphRotate = useTransform(scrollYProgress, [0, 1], [-8, 12])

  const aiProjects = projects
    .filter(p =>
      ['medical llama 3', 'cognita', 'clirix', 'university chatbot', 'collabflow', 'vibe sync'].some(k =>
        (p.title || '').toLowerCase().includes(k)
      )
    )
    .slice(0, 6)

  const displayList = aiProjects.length >= 2 ? aiProjects : projects.slice(0, 4)

  return (
    <section
      id="ai"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#0F0F0F] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <NeuralMeshCanvas />

      {/* Scroll-triggered morphing yellow organic shape -> wireframe grid */}
      <motion.div
        className="pointer-events-none absolute -right-24 top-10 z-0 hidden h-[420px] w-[420px] lg:block"
        style={{ rotate: morphRotate }}
        aria-hidden="true"
      >
        <motion.svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ opacity: solidOpacity }}>
          <path
            d="M340,210Q320,320,210,350Q100,380,60,260Q20,140,120,70Q220,0,305,65Q390,130,340,210Z"
            fill="#FFD60A"
            stroke="#0F0F0F"
            strokeWidth="2.5"
          />
        </motion.svg>
        <motion.div
          className="absolute inset-8 rounded-full border-2 border-[#0F0F0F]"
          style={{
            opacity: wireOpacity,
            backgroundImage:
              'linear-gradient(to right, rgba(15,15,15,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.28) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#0F0F0F]">
              <span className="inline-block h-2.5 w-2.5 rounded-sm border border-[#0F0F0F] bg-[#FFD60A]" />
              01 / AI &amp; Generative Systems
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0F0F0F] sm:text-5xl">
              Intelligence built on{' '}
              <span className="rounded-lg border-2 border-[#0F0F0F] bg-[#FFD60A] px-2 py-0.5 inline-block">
                context
              </span>
              .
            </h2>

            <TokenStreamText
              className="mt-5 max-w-xl text-base text-[#3D3C36]"
              speed={26}
              text="Fine-tuning domain LLMs with 4-bit QLoRA and Unsloth, indexing knowledge bases with FAISS vectors, and shipping private local assistants that stream fast without leaking data."
            />
          </div>

          {/* Metrics Pill */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl border-2 border-[#0F0F0F] bg-[#0F0F0F] p-5 text-[#F5F2EB] shadow-[5px_5px_0_#FFD60A]">
            <div>
              <div className="font-display text-2xl font-bold text-[#FFD60A] sm:text-3xl">
                <ScrambleNumber value="33.9K" />
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#C8C6BC]">
                Medical Q&amp;A
              </div>
            </div>
            <div className="border-l border-white/15 pl-3">
              <div className="font-display text-2xl font-bold text-[#FFFFFF] sm:text-3xl">
                <ScrambleNumber value="0.52%" />
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#C8C6BC]">
                Params Tuned
              </div>
            </div>
            <div className="border-l border-white/15 pl-3">
              <div className="font-display text-2xl font-bold text-[#FFD60A] sm:text-3xl">
                <ScrambleNumber value="0.55" />
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#C8C6BC]">
                Final Loss
              </div>
            </div>
          </div>
        </div>

        {/* RAG / Vector Orbit Card Layout with SVG Context Beams */}
        <div className="relative mt-12">
          {/* Glowing SVG context beams (desktop) */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            {BEAM_LINKS.map((link, idx) => {
              const active = hoveredIdx === link.from || hoveredIdx === link.to
              return (
                <g key={idx}>
                  <line
                    x1={link.x1}
                    y1={link.y1}
                    x2={link.x2}
                    y2={link.y2}
                    stroke={active ? '#FFD60A' : 'rgba(15,15,15,0.14)'}
                    strokeWidth={active ? 3.5 : 1.5}
                    strokeDasharray={active ? '8 6' : '4 6'}
                    className={active ? 'animate-dash-flow' : ''}
                  />
                  {active && (
                    <line
                      x1={link.x1}
                      y1={link.y1}
                      x2={link.x2}
                      y2={link.y2}
                      stroke="#0F0F0F"
                      strokeWidth={1.2}
                      strokeDasharray="8 6"
                    />
                  )}
                </g>
              )
            })}
          </svg>

          <div className="relative z-10 grid gap-6 md:grid-cols-2">
            {displayList.map((p, idx) => {
              const isHot = hoveredIdx === idx
              const isConnected =
                hoveredIdx !== null &&
                (BEAM_LINKS.some(l => (l.from === hoveredIdx && l.to === idx) || (l.to === hoveredIdx && l.from === idx)))

              return (
                <motion.article
                  key={p._id || p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group relative flex flex-col justify-between rounded-2xl border-2 border-[#0F0F0F] bg-[#F5F2EB] p-6 transition-all duration-200"
                  style={{
                    transform: isHot ? 'translateY(-5px)' : 'translateY(0)',
                    boxShadow: isHot
                      ? '7px 7px 0 #FFD60A, 9px 9px 0 #0F0F0F'
                      : isConnected
                        ? '5px 5px 0 #FFD60A'
                        : '4px 4px 0 #0F0F0F',
                  }}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F] bg-[#FFD60A] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#0F0F0F]">
                        <Sparkles size={11} />
                        {isConnected ? 'context.linked' : `node_0${idx + 1}`}
                      </span>
                      {p.metric && (
                        <span className="font-mono-tech text-[11px] font-semibold text-[#5C5B54]">
                          {p.metric}
                        </span>
                      )}
                    </div>

                    {p.image && (
                      <button
                        type="button"
                        onClick={() => onDemoClick(p)}
                        className="group/img relative mb-4 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#0F0F0F] bg-[#FFFFFF]"
                        title="Open full preview"
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.04]"
                        />
                        <span className="absolute bottom-2 right-2 rounded-md border border-[#0F0F0F] bg-[#FFD60A] px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#0F0F0F] opacity-90 transition-opacity group-hover/img:opacity-100">
                          Click to zoom
                        </span>
                      </button>
                    )}
                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug text-[#0F0F0F]">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[#4B4A43]">
                        {p.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(p.tech || []).slice(0, 5).map(t => (
                        <TechBadge key={t} name={t} />
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#0F0F0F]/12 pt-4">
                    {p.liveLink && (
                      <a
                        href={p.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#0F0F0F] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#FFD60A] transition-colors hover:bg-[#FFD60A] hover:text-[#0F0F0F]"
                      >
                        Live Model <ArrowUpRight size={13} />
                      </a>
                    )}
                    {p.demoUrl && (
                      <button
                        type="button"
                        onClick={() => onDemoClick(p)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#FFD60A]"
                      >
                        <Eye size={13} /> Preview
                      </button>
                    )}
                    {p.githubLink && (
                      <a
                        href={p.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white"
                      >
                        <Github size={13} /> Code
                      </a>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
