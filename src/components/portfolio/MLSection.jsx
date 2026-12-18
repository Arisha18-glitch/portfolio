import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RotateCcw, Github, Eye, ShieldAlert, Radio } from 'lucide-react'
import { ScrambleNumber } from './Primitives'
import { TechBadge } from './TechIcons'

/* ─── Animated Training Loss & Accuracy Curve ─── */
const LOSS_POINTS = [2.34, 1.92, 1.54, 1.24, 1.01, 0.86, 0.74, 0.66, 0.60, 0.57, 0.55]
const ACC_POINTS = [0.58, 0.67, 0.74, 0.80, 0.85, 0.89, 0.92, 0.94, 0.955, 0.964, 0.97]

function toPath(arr, w, h, pad, min, max) {
  return arr
    .map((v, i) => {
      const x = pad + (i / (arr.length - 1)) * (w - pad * 2)
      const y = h - pad - ((v - min) / (max - min)) * (h - pad * 2)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

function LiveLossCurve() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [runKey, setRunKey] = useState(0)

  const W = 460
  const H = 220
  const PAD = 28
  const lossPath = toPath(LOSS_POINTS, W, H, PAD, 0.4, 2.5)
  const accPath = toPath(ACC_POINTS, W, H, PAD, 0.5, 1.02)

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-3xl border-2 border-[#0F0F0F] bg-[#0F0F0F] p-5 text-[#F5F2EB] shadow-[8px_8px_0_#10B981]"
    >
      {/* Decorative emerald blob glow inside card */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#10B981]/25 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between gap-2 pb-3">
        <div>
          <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#34D399]">
            LIVE TELEMETRY · EPOCH 0 → 40
          </div>
          <div className="mt-0.5 font-display text-lg font-bold text-white">
            Convergence Curve
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRunKey(k => k + 1)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#FFD60A] transition-colors hover:bg-[#FFD60A] hover:text-[#0F0F0F]"
        >
          <RotateCcw size={11} /> Replay
        </button>
      </div>

      <svg key={runKey} viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
        {/* Horizontal grid lines */}
        {[0, 1, 2, 3].map(i => {
          const y = PAD + (i / 3) * (H - PAD * 2)
          return (
            <line
              key={i}
              x1={PAD}
              y1={y}
              x2={W - PAD}
              y2={y}
              stroke="rgba(255,255,255,0.09)"
              strokeDasharray="4 4"
            />
          )
        })}

        {/* Loss curve (white) */}
        <motion.path
          d={lossPath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.9, ease: 'easeInOut' }}
        />

        {/* Accuracy curve (emerald) */}
        <motion.path
          d={accPath}
          fill="none"
          stroke="#10B981"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 2.1, ease: 'easeInOut', delay: 0.15 }}
        />

        {/* End dots */}
        <motion.circle
          cx={W - PAD}
          cy={H - PAD - ((0.55 - 0.4) / 2.1) * (H - PAD * 2)}
          r="5"
          fill="#FFFFFF"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: 1.85 }}
        />
        <motion.circle
          cx={W - PAD}
          cy={H - PAD - ((0.97 - 0.5) / 0.52) * (H - PAD * 2)}
          r="5.5"
          fill="#10B981"
          stroke="#0F0F0F"
          strokeWidth="1.5"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: 2.05 }}
        />

        {/* Axis labels */}
        <text x={PAD} y={H - 6} fill="#9A988E" fontSize="10" fontFamily="JetBrains Mono">E0</text>
        <text x={W / 2 - 8} y={H - 6} fill="#9A988E" fontSize="10" fontFamily="JetBrains Mono">E20</text>
        <text x={W - PAD - 18} y={H - 6} fill="#9A988E" fontSize="10" fontFamily="JetBrains Mono">E40</text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono-tech text-[11px]">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          DDoS Acc: <strong className="text-[#34D399]">97%</strong>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white" />
          Cognita Loss: <strong className="text-white">2.34 → 0.55</strong>
        </span>
      </div>
    </div>
  )
}

/* ─── Acoustic Waveform Canvas (for AURA) ─── */
function WaveformCanvas({ fast }) {
  const canvasRef = useRef(null)
  const fastRef = useRef(fast)
  fastRef.current = fast

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let t = 0

    const render = () => {
      const w = canvas.width
      const h = canvas.height
      t += fastRef.current ? 0.14 : 0.045
      ctx.clearRect(0, 0, w, h)

      const bars = 28
      const step = w / bars
      for (let i = 0; i < bars; i++) {
        const amp = Math.abs(Math.sin(t + i * 0.42) * Math.cos(t * 0.45 - i * 0.19))
        const barH = 6 + amp * (h - 14) * (fastRef.current ? 1 : 0.65)
        ctx.fillStyle = fastRef.current ? '#FFD60A' : 'rgba(255, 214, 10, 0.55)'
        ctx.fillRect(i * step + 2, (h - barH) / 2, Math.max(3, step - 4), barH)
      }
      raf = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} width={280} height={58} className="h-14 w-full" aria-hidden="true" />
}

/* ─── Radar Sweep Widget (for DDoS Detection) ─── */
function RadarSweep({ fast }) {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#FFD60A] bg-[#0F0F0F]">
      <div className="absolute inset-2 rounded-full border border-[#FFD60A]/30" />
      <div className="absolute inset-4 rounded-full border border-[#FFD60A]/25" />
      <div
        className={`absolute inset-0 origin-center ${fast ? 'animate-radar-fast' : 'animate-radar'}`}
        style={{
          background: 'conic-gradient(from 0deg, rgba(255,214,10,0.65) 0deg, transparent 72deg, transparent 360deg)',
        }}
      />
      <span className="relative z-10 h-2 w-2 rounded-full bg-[#FFD60A]" />
      <span className="absolute left-3 top-4 h-1.5 w-1.5 rounded-full bg-red-400 animate-ping" />
    </div>
  )
}

export default function MLSection({ projects, onDemoClick }) {
  const [hoveredCard, setHoveredCard] = useState(null)

  const mlProjects = projects
    .filter(p =>
      ['autoforensics', 'ddos', 'aura', 'predictive maintenance'].some(k =>
        (p.title || '').toLowerCase().includes(k)
      )
    )
    .slice(0, 4)

  const metrics = [
    { val: '97%', label: 'DDoS XGBoost Accuracy' },
    { val: '125,170', label: 'CIC-DDoS2019 Flows' },
    { val: '77', label: 'Network Features / Sample' },
    { val: '9', label: 'Traffic Classes Classified' },
  ]

  return (
    <section
      id="ml"
      className="relative overflow-hidden border-b-2 border-[#0F0F0F] bg-[#F5F2EB] py-20 sm:py-24 bg-dot-grid"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric split: left copy + stats, right live curve */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#059669]">
              <span className="inline-block h-2.5 w-2.5 rounded-sm border border-[#0F0F0F] bg-[#10B981]" />
              02 / Machine Learning &amp; Signals
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0F0F0F] sm:text-5xl">
              Precision from{' '}
              <span className="relative inline-block">
                <span className="relative z-10">raw signal</span>
                <span className="absolute bottom-1 left-0 right-0 z-0 h-3.5 bg-[#6EE7B7]" aria-hidden="true" />
              </span>
              .
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#42413B]">
              From real-time cybersecurity anomaly detection and industrial time-series forecasting to Whisper audio
              systems and depth-driven computer vision — benchmarked on real datasets.
            </p>

            {/* Scramble Metric Grid */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              {metrics.map(m => (
                <div
                  key={m.label}
                  className="rounded-2xl border-2 border-[#0F0F0F] bg-[#FFFFFF] p-4 shadow-[3px_3px_0_#0F0F0F]"
                >
                  <div className="font-display text-2xl font-bold text-[#0F0F0F] sm:text-3xl">
                    <ScrambleNumber value={m.val} />
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#5C5B54]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <LiveLossCurve />
        </div>

        {/* Project Cards with Radar / Waveform */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {mlProjects.map((p, idx) => {
            const lower = (p.title || '').toLowerCase()
            const isDdos = lower.includes('ddos')
            const isAura = lower.includes('aura')
            const isHot = hoveredCard === idx

            return (
              <motion.article
                key={p._id || p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.07 }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#0F0F0F] bg-[#FFFFFF] p-6 transition-all duration-200"
                style={{
                  transform: isHot ? 'translateY(-4px)' : 'none',
                  boxShadow: isHot ? '7px 7px 0 #0F0F0F' : '4px 4px 0 #0F0F0F',
                }}
              >
                <div>
                  {/* Crisp 16:9 project visual banner */}
                  {p.image && (
                    <button
                      type="button"
                      onClick={() => onDemoClick(p)}
                      className="group/img relative mb-4 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#0F0F0F] bg-[#0F0F0F]"
                      title="Open full preview"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.04]"
                      />
                    </button>
                  )}

                  {/* Live domain visualizer strip */}
                  {isDdos && (
                    <div className="mb-4 flex items-center gap-4 rounded-xl border-2 border-[#0F0F0F] bg-[#0F0F0F] p-3 text-[#F5F2EB]">
                      <RadarSweep fast={isHot} />
                      <div className="font-mono-tech">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FFD60A]">
                          <ShieldAlert size={12} /> packet.sniff · {isHot ? 'HIGH ALERT' : 'MONITORING'}
                        </div>
                        <div className="mt-1 text-xs text-white/85">
                          XGBoost + PyTorch · <span className="text-[#FFD60A]">97% Acc</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isAura && (
                    <div className="mb-4 rounded-xl border-2 border-[#0F0F0F] bg-[#0F0F0F] px-3 py-2">
                      <div className="mb-1 flex items-center justify-between font-mono-tech text-[10px] font-bold text-[#FFD60A]">
                        <span className="flex items-center gap-1">
                          <Radio size={11} /> whisper.stt.waveform
                        </span>
                        <span>{isHot ? 'ACTIVE' : 'IDLE'}</span>
                      </div>
                      <WaveformCanvas fast={isHot} />
                    </div>
                  )}

                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[#0F0F0F]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B4A43]">{p.desc}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(p.tech || []).slice(0, 5).map(t => (
                      <TechBadge key={t} name={t} />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#0F0F0F]/12 pt-4">
                  {p.demoUrl && (
                    <button
                      type="button"
                      onClick={() => onDemoClick(p)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#FFD60A] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                    >
                      <Eye size={13} /> {p.demoType === 'gif' ? 'Watch GIF' : 'Preview'}
                    </button>
                  )}
                  {p.githubLink && (
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#0F0F0F] bg-white px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white"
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
    </section>
  )
}
