import { useState, useEffect, useRef, useCallback } from 'react'
import { useInView } from 'framer-motion'
import { X } from 'lucide-react'

/* ─── Toast System ─── */
export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-msg">{t.message}</span>
          <button className="toast-close" onClick={() => removeToast(t.id)} aria-label="Close toast">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

export function useToast() {
  const [toasts, setToasts] = useState([])
  const add = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])
  const remove = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), [])
  return { toasts, add, remove }
}

/* ─── Demo Lightbox Modal ─── */
export function DemoModal({ isOpen, onClose, title, demoType, demoUrl }) {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="demo-modal-backdrop" onClick={onClose}>
      <div className="demo-modal" onClick={e => e.stopPropagation()}>
        <div className="demo-modal-header">
          <h3 className="demo-modal-title">{title}</h3>
          <span className="demo-modal-badge">{demoType === 'gif' ? 'GIF' : 'PREVIEW'}</span>
          <button className="demo-modal-close" onClick={onClose} aria-label="Close preview">
            <X size={18} />
          </button>
        </div>
        <div className="demo-modal-body">
          <img src={demoUrl} alt={`${title} demo`} className="demo-modal-img" />
        </div>
      </div>
    </div>
  )
}

/* ─── Cyber / Matrix Scramble Number Reveal ─── */
const SCRAMBLE_CHARS = '0123456789#$%'
export function ScrambleNumber({ value, className = '', duration = 950 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const target = String(value)

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const locked = Math.floor(progress * target.length)
      let out = ''
      for (let i = 0; i < target.length; i++) {
        const ch = target[i]
        if (i < locked || !/[0-9]/.test(ch)) {
          out += ch
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        }
      }
      setDisplay(out)
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setDisplay(target)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  )
}

/* ─── LLM Token-by-Token Streaming Text Reveal ─── */
export function TokenStreamText({ text, speed = 28, className = '', showBadge = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const tokens = useRef(text.split(/(\s+)/)).current
  const [count, setCount] = useState(0)
  const [tps, setTps] = useState(0)

  useEffect(() => {
    if (!inView) return
    setCount(0)
    const start = performance.now()
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setCount(i)
      const elapsedSec = Math.max(0.12, (performance.now() - start) / 1000)
      const realWords = tokens.slice(0, i).filter(t => t.trim().length > 0).length
      setTps(Math.min(148, Math.round(realWords / elapsedSec * 1.4)))
      if (i >= tokens.length) clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [inView, speed, tokens])

  const done = count >= tokens.length

  return (
    <div ref={ref} className={className}>
      {showBadge && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#FFD60A]">
          <span className={`inline-block h-1.5 w-1.5 rounded-full bg-[#FFD60A] ${done ? '' : 'animate-pulse'}`} />
          <span>{done ? `stream.complete · ${tps || 92} tok/s` : `streaming · ${tps || 84} tok/s`}</span>
        </div>
      )}
      <p className="m-0 leading-relaxed">
        {tokens.slice(0, count).join('')}
        <span
          className={`ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[2px] bg-[#FFD60A] align-baseline ${done ? 'animate-blink' : ''}`}
          style={{ border: '1px solid #0F0F0F' }}
        />
      </p>
    </div>
  )
}

/* ─── 3D Magnetic Tilt + Spotlight Card ─── */
export function MagneticCard({ children, className = '', onHoverChange, style = {} }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const handleMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
      active: true,
    })
  }

  const handleEnter = () => {
    setTilt(t => ({ ...t, active: true }))
    onHoverChange?.(true)
  }

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
    onHoverChange?.(false)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`magnetic-card relative overflow-hidden ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -3 : 0}px)`,
        transition: tilt.active ? 'transform 0.08s ease-out, box-shadow 0.2s ease' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease',
        boxShadow: tilt.active ? '7px 7px 0 #0F0F0F' : '3px 3px 0 #0F0F0F',
        ...style,
      }}
    >
      {/* Soft radial spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 214, 10, 0.22), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
