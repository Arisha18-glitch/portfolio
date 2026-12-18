import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Eye, Database, Server, Code2, Globe, ArrowUpDown } from 'lucide-react'
import { MagneticCard } from './Primitives'
import { TechBadge } from './TechIcons'

const STACK_LAYERS = [
  { id: 'UI', title: 'React 19 + Tiptap', route: 'Client / Socket.io', bg: '#2563EB', fg: '#FFFFFF', Icon: Globe },
  { id: 'API', title: 'FastAPI / REST', route: '/api/v1 · Webhooks', bg: '#FFFFFF', fg: '#0F0F0F', Icon: Code2 },
  { id: 'AI', title: 'Gemini 2.5 / Auth', route: 'Real-Time · Redis', bg: '#0F0F0F', fg: '#FFD60A', Icon: Server },
  { id: 'DB', title: 'Postgres / Mongo', route: 'Supabase · Atlas', bg: '#DBEAFE', fg: '#0F0F0F', Icon: Database },
]

function ExplodedStack3D() {
  const [exploded, setExploded] = useState(true)

  return (
    <div
      className="relative flex min-h-[370px] flex-col items-center justify-center rounded-3xl border-2 border-[#0F0F0F] bg-[#F5F2EB] p-6 shadow-[8px_8px_0_#0F0F0F] sm:min-h-[410px]"
      onMouseEnter={() => setExploded(true)}
      onMouseLeave={() => setExploded(false)}
    >
      <div className="mb-3 flex w-full items-center justify-between">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#0F0F0F]">
          {exploded ? '3D LAYER VIEW · EXPLODED' : 'HOVER TO EXPLODE'}
        </span>
        <button
          type="button"
          onClick={() => setExploded(e => !e)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#0F0F0F] bg-white px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#0F0F0F] hover:bg-[#FFD60A]"
        >
          <ArrowUpDown size={11} /> {exploded ? 'Stack' : 'Explode'}
        </button>
      </div>

      {/* Live API Ping vertical rail */}
      <div className="relative flex h-[285px] w-full max-w-[300px] items-center justify-center">
        {/* Vertical dashed connector */}
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 300 285"
          aria-hidden="true"
        >
          <line
            x1="44"
            y1="30"
            x2="44"
            y2="255"
            stroke="#0F0F0F"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <line
            x1="256"
            y1="30"
            x2="256"
            y2="255"
            stroke="#0F0F0F"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          {/* Downward request ping */}
          <motion.circle
            cx="44"
            r="5"
            fill="#FFD60A"
            stroke="#0F0F0F"
            strokeWidth="1.5"
            animate={{ cy: [35, 250] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Upward response ping */}
          <motion.circle
            cx="256"
            r="4.5"
            fill="#0F0F0F"
            stroke="#FFD60A"
            strokeWidth="1.5"
            animate={{ cy: [250, 35] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.95 }}
          />
        </svg>

        {/* 4 Isometric Floating Layers */}
        {STACK_LAYERS.map((layer, idx) => {
          const Icon = layer.Icon
          const spread = exploded ? (idx - 1.5) * 66 : (idx - 1.5) * 20
          return (
            <motion.div
              key={layer.id}
              animate={{
                y: spread,
                scale: exploded ? 1 : 0.96 - idx * 0.015,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="absolute flex w-[238px] items-center justify-between rounded-2xl border-2 border-[#0F0F0F] px-4 py-3"
              style={{
                background: layer.bg,
                color: layer.fg,
                transform: 'perspective(900px) rotateX(22deg) rotateZ(-4deg)',
                zIndex: 10 - idx,
                boxShadow: '4px 6px 0 rgba(15,15,15,0.85)',
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-current/25"
                  style={{ background: layer.fg === '#FFD60A' ? 'rgba(255,214,10,0.12)' : 'rgba(15,15,15,0.06)' }}
                >
                  <Icon size={16} />
                </span>
                <div>
                  <div className="font-display text-sm font-bold leading-tight">{layer.title}</div>
                  <div className="font-mono-tech text-[10px] opacity-75">{layer.route}</div>
                </div>
              </div>
              <span className="font-mono-tech text-xs font-extrabold">{layer.id}</span>
            </motion.div>
          )
        })}
      </div>

      {/* API flow caption */}
      <div className="mt-2 flex w-full items-center justify-between rounded-xl border border-[#0F0F0F]/15 bg-white px-3 py-1.5 font-mono-tech text-[10px] font-semibold text-[#0F0F0F]">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FFD60A] border border-[#0F0F0F]" />
          REQ → /api/v1
        </span>
        <span className="text-[#5C5B54]">200 OK · 38ms</span>
        <span className="flex items-center gap-1.5">
          RES ← DB
          <span className="h-2 w-2 rounded-full bg-[#0F0F0F]" />
        </span>
      </div>
    </div>
  )
}

export default function MernSection({ projects, onDemoClick }) {
  const mernProjects = projects
    .filter(p =>
      ['zenoria web', 'ayra b', 'calligraphy', 'discord studio'].some(k =>
        (p.title || '').toLowerCase().includes(k)
      )
    )
    .slice(0, 4)

  return (
    <section
      id="mern"
      className="relative overflow-hidden border-b-2 border-[#0F0F0F] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Exploded 3D MERN Stack */}
          <ExplodedStack3D />

          {/* Right: Copy */}
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              <span className="inline-block h-2.5 w-2.5 rounded-sm border border-[#0F0F0F] bg-[#2563EB]" />
              03 / Full-Stack &amp; Real-Time Systems
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0F0F0F] sm:text-5xl">
              Real-time products,{' '}
              <span className="inline-block rounded-lg border-2 border-[#0F0F0F] bg-[#2563EB] px-2.5 py-0.5 text-white">
                end-to-end
              </span>
              .
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#42413B]">
              Clean React 19 interfaces paired with FastAPI &amp; Node REST services, Socket.io multi-user sync,
              Gemini AI features, and reliable PostgreSQL, Supabase, Redis, and MongoDB backends.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['React 19', 'Tiptap', 'Socket.io', 'FastAPI', 'PostgreSQL', 'Redis', 'Supabase', 'MongoDB'].map(t => (
                <TechBadge key={t} name={t} />
              ))}
            </div>
          </div>
        </div>

        {/* 2x2 Magnetic Tilt Spotlight Card Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {mernProjects.map((p, idx) => (
            <motion.div
              key={p._id || p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.07 }}
            >
              <MagneticCard className="h-full rounded-2xl border-2 border-[#0F0F0F] bg-[#F5F2EB] p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-md border border-[#0F0F0F] bg-[#FFD60A] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-[#0F0F0F]">
                        {p.metric || 'Full-Stack'}
                      </span>
                      <span className="font-mono-tech text-[10px] font-semibold text-[#5C5B54]">
                        LAYER 0{idx + 1}
                      </span>
                    </div>

                    {p.image && (
                      <button
                        type="button"
                        onClick={() => onDemoClick(p)}
                        className="group/img relative mb-4 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#0F0F0F] bg-white"
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.04]"
                        />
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
                    {p.demoUrl && (
                      <button
                        type="button"
                        onClick={() => onDemoClick(p)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#0F0F0F] px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#FFD60A] transition-colors hover:bg-[#FFD60A] hover:text-[#0F0F0F]"
                      >
                        <Eye size={13} /> Preview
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
                </div>
              </MagneticCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
