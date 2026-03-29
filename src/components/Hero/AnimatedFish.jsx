/**
 * Clownfish — orange #FF6B35, white stripes, black outlines
 * @param {Object} props
 * @param {string} [props.className]
 */
export function FishClownfish({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 56"
      width="120"
      height="56"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="clownBody" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="100%" stopColor="#E85D2C" />
        </linearGradient>
      </defs>
      <path
        d="M8 28 Q20 12 48 14 Q78 10 102 24 Q108 28 102 32 Q78 46 48 42 Q20 44 8 28"
        fill="url(#clownBody)"
        stroke="#1a1a1a"
        strokeWidth="1.4"
      />
      <path d="M38 16 L38 40" stroke="#1a1a1a" strokeWidth="2.2" />
      <path d="M56 14 L56 42" stroke="#1a1a1a" strokeWidth="2.2" />
      <path d="M72 15 L72 41" stroke="#1a1a1a" strokeWidth="2.2" />
      <path
        d="M102 24 L118 18 L114 28 L118 38 L102 32"
        fill="#FF6B35"
        stroke="#1a1a1a"
        strokeWidth="1.2"
      />
      <ellipse cx="22" cy="26" rx="5" ry="4" fill="#fff" stroke="#1a1a1a" strokeWidth="1" />
      <circle cx="24" cy="26" r="2" fill="#1a1a1a" />
      <path
        d="M48 18 Q42 8 38 4"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="1.5"
        className="origin-bottom"
        style={{ animation: 'fin-sway 2.2s ease-in-out infinite' }}
      />
    </svg>
  )
}

/**
 * Blue Tang — bright blue #4ECDC4, yellow tail
 * @param {Object} props
 * @param {string} [props.className]
 */
export function FishBlueTang({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 110 52" width="110" height="52" aria-hidden="true">
      <path
        d="M12 26 Q28 14 52 16 Q82 14 96 26 Q82 38 52 36 Q28 38 12 26"
        fill="#4ECDC4"
        stroke="#0a2463"
        strokeWidth="1.2"
      />
      <path
        d="M96 26 L108 18 L104 26 L108 34 L96 26"
        fill="#f4e9cd"
        stroke="#247ba0"
        strokeWidth="1"
      />
      <path d="M52 16 Q58 8 62 4" fill="none" stroke="#247ba0" strokeWidth="1.8" />
      <ellipse cx="26" cy="24" rx="5" ry="4" fill="#E8FFFC" stroke="#0a2463" strokeWidth="0.8" />
      <circle cx="28" cy="24" r="1.8" fill="#0a2463" />
      <path d="M38 20 L58 18" stroke="rgba(10,36,99,0.35)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Angelfish — black/yellow stripes, tall triangle
 * @param {Object} props
 * @param {string} [props.className]
 */
export function FishAngelfish({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 72 96" width="72" height="96" aria-hidden="true">
      <path
        d="M36 6 L62 78 L36 64 L10 78 Z"
        fill="#f4e9cd"
        stroke="#1a1a1a"
        strokeWidth="1.4"
      />
      <path d="M36 6 L36 64" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M24 32 L48 30" stroke="#1a1a1a" strokeWidth="1.8" />
      <path d="M20 50 L52 48" stroke="#1a1a1a" strokeWidth="1.8" />
      <path d="M16 68 L56 66" stroke="#1a1a1a" strokeWidth="1.8" />
      <circle cx="30" cy="22" r="4" fill="#fff" stroke="#1a1a1a" strokeWidth="1" />
      <circle cx="31" cy="22" r="1.8" fill="#1a1a1a" />
      <path d="M36 64 L36 88" stroke="#1a1a1a" strokeWidth="1.5" />
    </svg>
  )
}

/**
 * Goldfish — orange-gold gradient, flowing tail
 * @param {Object} props
 * @param {string} [props.className]
 */
export function FishGoldfish({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 130 60" width="130" height="60" aria-hidden="true">
      <defs>
        <linearGradient id="goldBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB347" />
          <stop offset="50%" stopColor="#FF8C42" />
          <stop offset="100%" stopColor="#E85D04" />
        </linearGradient>
      </defs>
      <path
        d="M14 30 Q32 16 56 18 Q88 14 98 28 Q104 30 98 34 Q88 46 56 42 Q32 44 14 30"
        fill="url(#goldBody)"
        stroke="#B45309"
        strokeWidth="1.2"
      />
      <path
        d="M98 28 Q112 20 124 30 Q112 40 98 34"
        fill="#FF9F45"
        stroke="#B45309"
        strokeWidth="1"
        opacity="0.95"
      />
      <path
        d="M100 26 Q118 30 122 34 Q118 38 100 32"
        fill="rgba(255,200,120,0.6)"
        stroke="none"
      />
      <ellipse cx="32" cy="28" rx="6" ry="5" fill="#FFF8E7" stroke="#B45309" strokeWidth="0.8" />
      <circle cx="35" cy="28" r="2.2" fill="#5c3d1e" />
    </svg>
  )
}

/**
 * Betta — deep blue / red, elaborate fins
 * @param {Object} props
 * @param {string} [props.className]
 */
export function FishBetta({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 140 72" width="140" height="72" aria-hidden="true">
      <defs>
        <linearGradient id="bettaBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="50%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="bettaFin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(239,68,68,0.85)" />
          <stop offset="100%" stopColor="rgba(30,58,95,0.5)" />
        </linearGradient>
      </defs>
      <path
        d="M18 36 Q40 20 72 22 Q100 20 118 36 Q100 52 72 50 Q40 52 18 36"
        fill="url(#bettaBody)"
        stroke="#0f172a"
        strokeWidth="1.2"
      />
      <path
        d="M72 22 Q88 4 108 8 Q96 24 72 28"
        fill="url(#bettaFin)"
        stroke="#7f1d1d"
        strokeWidth="0.8"
        style={{ animation: 'fin-sway 3s ease-in-out infinite' }}
      />
      <path
        d="M72 50 Q92 66 112 58 Q96 44 72 48"
        fill="url(#bettaFin)"
        stroke="#1e3a5f"
        strokeWidth="0.8"
        style={{ animation: 'fin-sway 2.6s ease-in-out infinite reverse' }}
      />
      <path
        d="M118 36 L132 28 L128 36 L132 44 L118 36"
        fill="#1e3a5f"
        stroke="#0f172a"
        strokeWidth="1"
      />
      <ellipse cx="42" cy="34" rx="5" ry="4" fill="#E0E7FF" stroke="#0f172a" strokeWidth="0.8" />
      <circle cx="44" cy="34" r="2" fill="#0f172a" />
    </svg>
  )
}

const FISH = {
  clown: FishClownfish,
  tang: FishBlueTang,
  angel: FishAngelfish,
  gold: FishGoldfish,
  betta: FishBetta,
}

const DEFAULT_CONFIG = [
  { type: 'clown', rtl: false, top: '22%', dur: 22, delay: 0, scale: 0.95, bob: '16px' },
  { type: 'tang', rtl: true, top: '38%', dur: 18, delay: -4, scale: 1, bob: '20px' },
  { type: 'angel', rtl: false, top: '52%', dur: 26, delay: -8, scale: 0.85, bob: '14px' },
  { type: 'gold', rtl: true, top: '66%', dur: 20, delay: -2, scale: 1.05, bob: '18px' },
  { type: 'betta', rtl: false, top: '78%', dur: 28, delay: -12, scale: 0.9, bob: '22px' },
]

const COMPACT_CONFIG = [
  { type: 'clown', rtl: false, top: '30%', dur: 24, delay: 0, scale: 0.9, bob: '16px' },
  { type: 'tang', rtl: true, top: '55%', dur: 20, delay: -5, scale: 0.95, bob: '18px' },
  { type: 'betta', rtl: false, top: '72%', dur: 26, delay: -9, scale: 0.85, bob: '14px' },
]

/**
 * @param {Object} props
 * @param {boolean} [props.compact] - Fewer fish on small viewports
 */
export default function AnimatedFish({ compact = false }) {
  const configs = compact ? COMPACT_CONFIG : DEFAULT_CONFIG

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {configs.map((cfg, i) => {
        const Cmp = FISH[cfg.type]
        /** SVG faces left; LTR swim goes right → flip so head leads. RTL swim goes left → no flip. */
        const faceSx = cfg.rtl ? 1 : -1
        return (
          <div
            key={`${cfg.type}-${i}`}
            className={cfg.rtl ? 'animate-fish-rtl' : 'animate-fish-ltr'}
            style={{
              position: 'absolute',
              top: cfg.top,
              left: 0,
              '--fish-dur': `${cfg.dur}s`,
              '--fish-y': '0px',
              '--fish-bob': cfg.bob,
              animationDelay: `${cfg.delay}s`,
            }}
          >
            <div
              className="animate-fish-body-roll inline-block"
              style={{
                '--fish-sx': faceSx,
                '--fish-sc': cfg.scale,
                '--fish-roll-dur': `${4.2 + (i % 4) * 0.75}s`,
                animationDelay: `${cfg.delay * 0.15}s`,
              }}
            >
              <Cmp
                className="block animate-fish-depth-pulse"
                style={{
                  animationDelay: `${i * 0.35 + Math.max(0, cfg.delay)}s`,
                  '--fish-pulse-dur': `${3.4 + (i % 5) * 0.45}s`,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
