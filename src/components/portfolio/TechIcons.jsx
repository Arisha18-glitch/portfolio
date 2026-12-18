/* Real brand-inspired SVG icons (crisp, offline-safe, authentic brand colors) */

export function PythonIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#3776AB" d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6.1S3 6.1 3 10.6s2.7 4.3 2.7 4.3h1.6v-2.1s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.4S17.6 2 11.9 2zm-1.7 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"/>
      <path fill="#FFD43B" d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.3v-.6h5.9S21 17.9 21 13.4s-2.7-4.3-2.7-4.3h-1.6v2.1s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v3.2S6.4 22 12.1 22zm1.7-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"/>
    </svg>
  )
}

export function PyTorchIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EE4C2C" d="M17.3 7.5l-1.5 1.5a5.5 5.5 0 11-7.8 0L12.6 4.4V2L6.5 8.1a7.8 7.8 0 1011 0l-.2-.6z"/>
      <circle cx="15.1" cy="5.6" r="1.4" fill="#EE4C2C"/>
    </svg>
  )
}

export function HuggingFaceIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#FFD21E" stroke="#1E1E1E" strokeWidth="1.2"/>
      <circle cx="9" cy="10" r="1.2" fill="#1E1E1E"/>
      <circle cx="15" cy="10" r="1.2" fill="#1E1E1E"/>
      <circle cx="7.6" cy="12.2" r="1.1" fill="#FF9D0B" opacity="0.7"/>
      <circle cx="16.4" cy="12.2" r="1.1" fill="#FF9D0B" opacity="0.7"/>
      <path d="M8.7 13.8a3.6 3.6 0 006.6 0" fill="none" stroke="#1E1E1E" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export function GeminiIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4285F4"/>
          <stop offset="50%" stopColor="#9B72CB"/>
          <stop offset="100%" stopColor="#D96570"/>
        </linearGradient>
      </defs>
      <path fill="url(#gemGrad)" d="M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10z"/>
    </svg>
  )
}

export function OllamaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="14" rx="6.5" ry="6.8" fill="#FFFFFF" stroke="#0F0F0F" strokeWidth="1.6"/>
      <ellipse cx="8.6" cy="6.6" rx="1.6" ry="3.4" transform="rotate(-12 8.6 6.6)" fill="#FFFFFF" stroke="#0F0F0F" strokeWidth="1.5"/>
      <ellipse cx="15.4" cy="6.6" rx="1.6" ry="3.4" transform="rotate(12 15.4 6.6)" fill="#FFFFFF" stroke="#0F0F0F" strokeWidth="1.5"/>
      <circle cx="9.6" cy="12.8" r="1" fill="#0F0F0F"/>
      <circle cx="14.4" cy="12.8" r="1" fill="#0F0F0F"/>
      <path d="M10.4 15.8c.9.8 2.3.8 3.2 0" fill="none" stroke="#0F0F0F" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export function ReactIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#00D8FF"/>
      <g fill="none" stroke="#00B8D9" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8"/>
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>
      </g>
    </svg>
  )
}

export function FastAPIIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#009688"/>
      <path fill="#FFFFFF" d="M12.8 5.5L7.6 13h4.1l-.5 5.5 5.2-7.5h-4.1l.5-5.5z"/>
    </svg>
  )
}

export function PostgresIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#336791"/>
      <path fill="#FFFFFF" d="M8.5 8.5c0-1.4 1.6-2.5 3.5-2.5s3.5 1.1 3.5 2.5v3.8c0 2.6-1.4 4.7-3.5 4.7s-3.5-2.1-3.5-4.7V8.5z"/>
      <circle cx="10.7" cy="9.8" r=".8" fill="#336791"/>
      <circle cx="13.3" cy="9.8" r=".8" fill="#336791"/>
      <path d="M12 12v4.8" stroke="#336791" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

export function SupabaseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#3ECF8E" d="M13.3 21.4c-.5.6-1.5.2-1.5-.6v-7.5H20c1 0 1.5 1.1.9 1.9l-7.6 6.2z"/>
      <path fill="#249361" d="M10.7 2.6c.5-.6 1.5-.2 1.5.6v7.5H4c-1 0-1.5-1.1-.9-1.9l7.6-6.2z"/>
    </svg>
  )
}

export function MongoIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#47A248" d="M12 2.5c2.2 3.1 4.8 6.1 4.8 10.2 0 3.7-2.2 6.5-4.2 7.5L12 22l-.6-1.8c-2-1-4.2-3.8-4.2-7.5 0-4.1 2.6-7.1 4.8-10.2z"/>
      <path fill="#B8C4C2" d="M12 2.5v19.5l.6-1.8c2-1 4.2-3.8 4.2-7.5 0-4.1-2.6-7.1-4.8-10.2z" opacity="0.28"/>
    </svg>
  )
}

export function RedisIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#DC382D" d="M12 4l9 4-9 4-9-4 9-4zm-9 8l9 4 9-4-9-2-9 2zm0 4l9 4 9-4-9-2-9 2z"/>
    </svg>
  )
}

export function N8nIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h4l2.5-4.5H19M11.5 12l2.5 4.5H19" fill="none" stroke="#EA4B71" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="5" cy="12" r="2.3" fill="#EA4B71"/>
      <circle cx="19" cy="7.5" r="2.3" fill="#EA4B71"/>
      <circle cx="19" cy="16.5" r="2.3" fill="#EA4B71"/>
      <circle cx="10" cy="12" r="1.9" fill="#FFFFFF" stroke="#EA4B71" strokeWidth="1.8"/>
    </svg>
  )
}

export function CloudflareIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F38020" d="M17.2 16.5H6.5a3.5 3.5 0 01-.5-7 5 5 0 019.6-1.2 4 4 0 014.4 4.1 3.9 3.9 0 01-2.8 4.1z"/>
      <path fill="#FAAE40" d="M18.6 16.5H13.5l1.2-4.3a3.1 3.1 0 013.9 4.3z"/>
    </svg>
  )
}

export function GitHubActionsIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#2088FF"/>
      <path d="M10 8.5l5.5 3.5L10 15.5v-7z" fill="#FFFFFF"/>
    </svg>
  )
}

export function MetaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="#0668E1" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"
        d="M4.5 14.5c0-3.2 1.8-6 3.7-6 2 0 3.2 2.4 3.8 3.6.6 1.2 1.8 3.6 3.8 3.6 1.9 0 3.7-2.8 3.7-6s-1.8-3.2-3.7-3.2c-1.8 0-2.9 1.6-3.8 3.4-.9 1.8-2 3.4-3.8 3.4-1.9 0-3.7-1.1-3.7 1.2z"/>
    </svg>
  )
}

export function ScikitIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10" cy="13.5" r="6" fill="#3499CD"/>
      <circle cx="16.5" cy="9.5" r="4.2" fill="#F89939"/>
    </svg>
  )
}

export function FlutterIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#45D1FD" d="M14.2 3L5.2 12l2.8 2.8L19.8 3h-5.6z"/>
      <path fill="#45D1FD" d="M14.2 11.4L9.4 16.2l2.8 2.8 2.8-2.8 4.8-4.8h-5.6z"/>
      <path fill="#02539A" d="M12.2 19l2.8 2.8h4.8L15 17l-2.8 2z"/>
    </svg>
  )
}

export function TypeScriptIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6"/>
      <text x="12" y="16.2" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">TS</text>
    </svg>
  )
}

export function JavaScriptIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E"/>
      <text x="12.5" y="16.5" textAnchor="middle" fill="#0F0F0F" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">JS</text>
    </svg>
  )
}

export function StreamlitIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#FF4B4B" d="M12 16L3.5 9.5l5.4 1.6L12 7l3.1 4.1 5.4-1.6L12 16z"/>
      <circle cx="12" cy="18.2" r="2" fill="#FF4B4B"/>
    </svg>
  )
}

export function SocketIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#010101"/>
      <path fill="#FFFFFF" d="M9.5 11.2l5.8-4.7-2.6 5.2h2.8l-5.8 4.8 2.6-5.3H9.5z"/>
    </svg>
  )
}

export function DockerIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#2496ED" d="M4 13h2.4v2.3H4V13zm3 0h2.4v2.3H7V13zm3 0h2.4v2.3H10V13zm3 0h2.4v2.3H13V13zm-3-3h2.4v2.3H10V10zm3 0h2.4v2.3H13V10zm-3-3h2.4v2.3H10V7zm10.2 5.4c-.6-.4-1.6-.6-2.4-.5-.2-.9-.8-1.6-1.6-2.1l-.4-.3-.3.4c-.5.8-.6 2.1-.1 3-.4.2-1 .4-1.6.4H2.5c-.2 2.4.5 4.8 2 6.4 1.4 1.5 3.6 2.3 6.2 2.3 4.8 0 8.5-2.3 10.3-6.6.8 0 2.3-.1 3-1.4l.1-.3-.4-.2c-.6-.3-1.8-.3-2.5-.1z"/>
    </svg>
  )
}

export function GroqIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#F55036"/>
      <path d="M12 7a5 5 0 105 5v-1.2h-4.6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function FirebaseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#FFCA28" d="M6.5 17.5L12 3l5.5 14.5L12 21l-5.5-3.5z"/>
      <path fill="#FFA000" d="M6.5 17.5L8.2 6l4.6 8.5-6.3 3z"/>
      <path fill="#F57C00" d="M17.5 17.5L15.6 8.5 12 14.5l5.5 3z"/>
    </svg>
  )
}

export function GitIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032"/>
      <circle cx="10.2" cy="10.2" r="1.4" fill="#FFFFFF"/>
      <circle cx="14.2" cy="14.2" r="1.4" fill="#FFFFFF"/>
      <circle cx="14.2" cy="9.8" r="1.2" fill="#FFFFFF"/>
      <path d="M10.2 10.2v4m0-4l4 4" stroke="#FFFFFF" strokeWidth="1.2"/>
    </svg>
  )
}

export function ShieldIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#10B981" stroke="#0F0F0F" strokeWidth="1.4" d="M12 2.8l7.5 3v6c0 4.8-3.2 8.2-7.5 9.6-4.3-1.4-7.5-4.8-7.5-9.6v-6l7.5-3z"/>
      <path d="M9 12.2l2 2.2 4.2-4.6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function getTechIcon(label, size = 14) {
  const k = String(label || '').toLowerCase()
  if (k.includes('python')) return <PythonIcon size={size} />
  if (k.includes('pytorch') || k.includes('lstm') || k.includes('cnn')) return <PyTorchIcon size={size} />
  if (k.includes('hugging')) return <HuggingFaceIcon size={size} />
  if (k.includes('gemini')) return <GeminiIcon size={size} />
  if (k.includes('ollama') || k.includes('mistral') || k.includes('phi-3') || k.includes('gemma')) return <OllamaIcon size={size} />
  if (k.includes('llama') || k.includes('qlora') || k.includes('peft') || k.includes('unsloth')) return <MetaIcon size={size} />
  if (k.includes('react') || k.includes('vite')) return <ReactIcon size={size} />
  if (k.includes('fastapi')) return <FastAPIIcon size={size} />
  if (k.includes('postgres')) return <PostgresIcon size={size} />
  if (k.includes('supabase')) return <SupabaseIcon size={size} />
  if (k.includes('mongo')) return <MongoIcon size={size} />
  if (k.includes('redis')) return <RedisIcon size={size} />
  if (k.includes('n8n') || k.includes('webhook')) return <N8nIcon size={size} />
  if (k.includes('cloudflare')) return <CloudflareIcon size={size} />
  if (k.includes('github action')) return <GitHubActionsIcon size={size} />
  if (k.includes('scikit') || k.includes('xgboost') || k.includes('optuna') || k.includes('pandas') || k.includes('numpy')) return <ScikitIcon size={size} />
  if (k.includes('flutter') || k.includes('dart')) return <FlutterIcon size={size} />
  if (k.includes('typescript')) return <TypeScriptIcon size={size} />
  if (k.includes('javascript')) return <JavaScriptIcon size={size} />
  if (k.includes('streamlit')) return <StreamlitIcon size={size} />
  if (k.includes('socket')) return <SocketIcon size={size} />
  if (k.includes('docker')) return <DockerIcon size={size} />
  if (k.includes('groq')) return <GroqIcon size={size} />
  if (k.includes('firebase') || k.includes('firestore')) return <FirebaseIcon size={size} />
  if (k === 'git' || k.includes('git &')) return <GitIcon size={size} />
  if (k.includes('mitre') || k.includes('cyber') || k.includes('wireshark')) return <ShieldIcon size={size} />
  return null
}

/* Color-aware reusable tech chip with real brand icon */
export function TechBadge({ name, variant = 'light' }) {
  const icon = getTechIcon(name, 14)
  const cls = variant === 'dark'
    ? 'inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-white'
    : 'inline-flex items-center gap-1.5 rounded-lg border border-[#0F0F0F]/20 bg-white px-2.5 py-1 font-mono-tech text-[10.5px] font-semibold text-[#0F0F0F] shadow-[1px_1px_0_rgba(15,15,15,0.08)] transition-transform hover:-translate-y-0.5 hover:border-[#0F0F0F]'
  return (
    <span className={cls}>
      {icon && <span className="flex shrink-0 items-center">{icon}</span>}
      <span>{name}</span>
    </span>
  )
}
