import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Webhook, Cpu, Search, Database, MailCheck, ArrowUpRight, Github } from 'lucide-react'
import { TechBadge } from './TechIcons'

const NODES = [
  {
    id: 'trigger',
    label: 'Webhook Trigger',
    sub: 'Email / WhatsApp / HTTP',
    x: 40,
    y: 120,
    Icon: Webhook,
    bg: '#FFD60A',
    fg: '#0F0F0F',
    payload: '{\n  "event": "ticket.inbound",\n  "source": "email_webhook",\n  "status": "triggered",\n  "latency": "18ms"\n}',
  },
  {
    id: 'agent',
    label: 'AI Router Agent',
    sub: 'Gemini Flash · Groq 70B',
    x: 340,
    y: 120,
    Icon: Cpu,
    bg: '#0F0F0F',
    fg: '#FFD60A',
    payload: '{\n  "model": "llama-3.3-70b",\n  "intent": "return_request",\n  "confidence": 0.97,\n  "latency": "42ms"\n}',
  },
  {
    id: 'tavily',
    label: 'Tavily Research',
    sub: 'Live Web Enrichment',
    x: 660,
    y: 28,
    Icon: Search,
    bg: '#FFFFFF',
    fg: '#0F0F0F',
    payload: '{\n  "query": "trend_signals",\n  "sources": 12,\n  "cached": false,\n  "status": "200 OK"\n}',
  },
  {
    id: 'supabase',
    label: 'Supabase Memory',
    sub: 'Vector + SQL Storage',
    x: 660,
    y: 122,
    Icon: Database,
    bg: '#FFFFFF',
    fg: '#0F0F0F',
    payload: '{\n  "table": "agent_runs",\n  "action": "upsert",\n  "rows": 1,\n  "latency": "24ms"\n}',
  },
  {
    id: 'action',
    label: 'Auto Reply / Ticket',
    sub: 'n8n · Email · Slack',
    x: 660,
    y: 216,
    Icon: MailCheck,
    bg: '#FFD60A',
    fg: '#0F0F0F',
    payload: '{\n  "ticket_id": "#DV-4092",\n  "dispatched": true,\n  "channel": "email+slack",\n  "sla": "instant"\n}',
  },
]

const EDGES = [
  { id: 'e1', d: 'M 250 158 C 295 158, 295 158, 340 158' },
  { id: 'e2', d: 'M 550 158 C 605 158, 605 66, 660 66' },
  { id: 'e3', d: 'M 550 158 C 605 158, 605 160, 660 160' },
  { id: 'e4', d: 'M 550 158 C 605 158, 605 254, 660 254' },
]

export default function AutomationsSection({ experiences, projects, onDemoClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const [hoveredId, setHoveredId] = useState(null)

  const hoveredNode = NODES.find(n => n.id === hoveredId)
  const autoProject = projects.find(p => (p.title || '').toLowerCase().includes('devisgon'))

  return (
    <section
      id="automations"
      ref={ref}
      className="relative overflow-hidden border-b-2 border-[#0F0F0F] bg-[#F5F2EB] py-20 sm:py-24 bg-line-grid"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48]">
              <span className="inline-block h-2.5 w-2.5 rounded-sm border border-[#0F0F0F] bg-[#FF5A5F]" />
              04 / Automations &amp; Multi-Agent Pipelines
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0F0F0F] sm:text-5xl">
              Workflows that{' '}
              <span className="relative inline-block">
                <span className="relative z-10">run themselves</span>
                <span className="absolute bottom-1 left-0 right-0 z-0 h-3.5 bg-[#FDA4AF]" aria-hidden="true" />
              </span>
              .
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#42413B] sm:text-base">
            Hover any node below to pause the packet flow and inspect its live JSON payload. Inspired by the production{' '}
            <strong className="text-[#0F0F0F]">Devisgon AI Email Router &amp; Research Pipeline</strong>.
          </p>
        </div>

        {/* Interactive n8n Workflow Canvas */}
        <div className="relative mt-10 overflow-x-auto rounded-3xl border-2 border-[#0F0F0F] bg-[#FFFFFF] p-4 shadow-[8px_8px_0_#0F0F0F] sm:p-6">
          {/* Top toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0F0F0F]/10 pb-3">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] font-bold text-[#0F0F0F]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              workflow: devisgon_ai_router.json
            </div>
            <div className="font-mono-tech text-[10px] font-semibold text-[#5C5B54]">
              {hoveredId ? `PAUSED · inspecting "${hoveredId}"` : 'RUNNING · hover a node to inspect JSON'}
            </div>
          </div>

          <div className="relative mx-auto h-[320px] min-w-[880px] max-w-[920px] bg-dot-grid rounded-2xl border border-[#0F0F0F]/10">
            {/* Self-Drawing Bezier Wires + Packet Flow Pulses */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 920 320">
              {EDGES.map((edge, idx) => (
                <g key={edge.id}>
                  <motion.path
                    d={edge.d}
                    fill="none"
                    stroke="#0F0F0F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 0.9, delay: idx * 0.14, ease: 'easeInOut' }}
                  />
                  {/* Traveling coral/gold packet dot */}
                  {inView && !hoveredId && (
                    <circle
                      r="6"
                      fill={['#FF5A5F', '#FFD60A', '#10B981', '#2563EB'][idx % 4]}
                      stroke="#0F0F0F"
                      strokeWidth="1.5"
                    >
                      <animateMotion
                        dur={`${1.8 + idx * 0.25}s`}
                        repeatCount="indefinite"
                        path={edge.d}
                      />
                    </circle>
                  )}
                </g>
              ))}
            </svg>

            {/* Nodes */}
            {NODES.map((node, idx) => {
              const Icon = node.Icon
              const isHot = hoveredId === node.id
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: isHot ? 1.05 : 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    position: 'absolute',
                    left: node.x,
                    top: node.y,
                    width: 210,
                    background: node.bg,
                    color: node.fg,
                    boxShadow: isHot ? '6px 6px 0 #FFD60A, 8px 8px 0 #0F0F0F' : '4px 4px 0 #0F0F0F',
                    zIndex: isHot ? 30 : 10,
                  }}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-[#0F0F0F] p-3.5 transition-shadow"
                >
                  {/* Input / output connector dots */}
                  {idx !== 0 && (
                    <span className="absolute -left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#0F0F0F] bg-[#FFD60A]" />
                  )}
                  {idx < 2 && (
                    <span className="absolute -right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#0F0F0F] bg-white" />
                  )}

                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0F0F0F]"
                    style={{ background: node.fg === '#FFD60A' ? 'rgba(255,214,10,0.16)' : '#F5F2EB', color: node.fg }}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold leading-tight">{node.label}</div>
                    <div className="truncate font-mono-tech text-[10px] opacity-80">{node.sub}</div>
                  </div>
                </motion.div>
              )
            })}

            {/* Crisp dark-mode JSON inspection tooltip */}
            {hoveredNode && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="pointer-events-none absolute z-40 w-[235px] rounded-xl border-2 border-[#FFD60A] bg-[#0F0F0F] p-3 text-[#F5F2EB] shadow-[5px_5px_0_rgba(15,15,15,0.45)]"
                style={{
                  left: Math.min(660, hoveredNode.x),
                  top: hoveredNode.y > 165 ? hoveredNode.y - 122 : hoveredNode.y + 84,
                }}
              >
                <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[10px] font-bold text-[#FFD60A]">
                  <span>PAYLOAD · {hoveredNode.id}</span>
                  <span>● LIVE</span>
                </div>
                <pre className="m-0 overflow-hidden font-mono-tech text-[10px] leading-relaxed text-[#E9E7DE]">
                  {hoveredNode.payload}
                </pre>
              </motion.div>
            )}
          </div>

          {autoProject && (
            <div className="mt-5 grid items-center gap-4 border-t-2 border-[#0F0F0F]/10 pt-4 md:grid-cols-[240px_1fr]">
              {autoProject.image && (
                <button
                  type="button"
                  onClick={() => onDemoClick(autoProject)}
                  className="group/img block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#0F0F0F] bg-[#F5F2EB]"
                  title="Zoom workflow visual"
                >
                  <img
                    src={autoProject.image}
                    alt={autoProject.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.04]"
                  />
                </button>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono-tech text-[11px] leading-relaxed text-[#4B4A43]">
                  <strong className="block text-sm text-[#0F0F0F]">{autoProject.title}</strong>
                  21→11 nodes · 4 client builds · Groq 70B + Tavily + n8n + Supabase
                </div>
                <div className="flex items-center gap-2">
                  {autoProject.demoUrl && (
                    <button
                      type="button"
                      onClick={() => onDemoClick(autoProject)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0F0F0F] bg-[#FFD60A] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-[#FFD60A]"
                    >
                      Architecture Preview <ArrowUpRight size={13} />
                    </button>
                  )}
                  {autoProject.githubLink && (
                    <a
                      href={autoProject.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#0F0F0F] bg-white px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
                    >
                      <Github size={13} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Experience 2x2 Grid */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#0F0F0F]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#0F0F0F]" />
            Career &amp; Engineering Experience
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#0F0F0F] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#0F0F0F]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-[#0F0F0F] bg-[#FFD60A] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-[#0F0F0F]">
                      {exp.period}
                    </span>
                    <span className="font-mono-tech text-[10px] font-semibold text-[#5C5B54]">
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0F0F0F]">
                    {exp.role}{' '}
                    <span className="font-medium text-[#5C5B54]">@ {exp.company}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#42413B]">{exp.desc}</p>
                  <ul className="mt-3 space-y-1.5 pl-4 text-xs leading-relaxed text-[#3D3C36] list-disc">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#0F0F0F]/10 pt-3">
                  {exp.tech.map(t => (
                    <TechBadge key={t} name={t} />
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
