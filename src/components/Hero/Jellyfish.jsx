import { useId } from 'react'

/**
 * @param {Object} props
 * @param {'mint'|'violet'|'rose'} props.variant
 * @param {number} props.drift
 * @param {number} props.duration
 * @param {number} props.delay
 * @param {string} props.left
 * @param {number} props.scale
 */
function JellyfishSingle({ variant, drift, duration, delay, left, scale }) {
  const rid = useId().replace(/:/g, '')
  const ids = {
    mint: `jfMint-${rid}`,
    violet: `jfViolet-${rid}`,
    rose: `jfRose-${rid}`,
  }
  const glowMap = {
    mint: '#88d4ab',
    violet: '#a78bfa',
    rose: '#f472b6',
  }
  const tentacleMap = {
    mint: 'rgba(136,212,171,0.55)',
    violet: 'rgba(167,139,250,0.5)',
    rose: 'rgba(244,114,182,0.5)',
  }
  const dome = `url(#${ids[variant]})`
  const glow = glowMap[variant]
  const tentacle = tentacleMap[variant]
  const tentacleCount = 7

  return (
    <div
      className="animate-jelly-float pointer-events-none absolute will-change-transform"
      style={{
        left,
        bottom: '-15vh',
        '--jf-drift': `${drift}px`,
        '--jf-dur': `${duration}s`,
        animationDelay: `${delay}s`,
        transform: `scale(${scale})`,
        filter: `drop-shadow(0 0 12px ${glow}) drop-shadow(0 0 24px ${glow})`,
      }}
      aria-hidden="true"
    >
      <svg width="90" height="140" viewBox="0 0 90 140" className="overflow-visible">
        <defs>
          <linearGradient id={ids.mint} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(200,255,220,0.85)" />
            <stop offset="100%" stopColor="rgba(26,147,111,0.35)" />
          </linearGradient>
          <linearGradient id={ids.violet} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(221,214,254,0.9)" />
            <stop offset="100%" stopColor="rgba(91,33,182,0.35)" />
          </linearGradient>
          <linearGradient id={ids.rose} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(254,205,211,0.9)" />
            <stop offset="100%" stopColor="rgba(190,24,93,0.35)" />
          </linearGradient>
        </defs>
        <g className="animate-jelly-pulse" style={{ transformOrigin: '45px 32px' }}>
          <ellipse cx="45" cy="32" rx="38" ry="28" fill={dome} opacity={0.72} />
          <ellipse cx="45" cy="26" rx="22" ry="10" fill="rgba(255,255,255,0.25)" />
        </g>
        {Array.from({ length: tentacleCount }).map((_, i) => (
          <path
            key={i}
            d={`M${18 + i * 9} 58 Q${20 + i * 9} 95 ${16 + i * 10} 132`}
            fill="none"
            stroke={tentacle}
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              animation: `tentacle-wave ${3.2 + i * 0.35}s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
              transformOrigin: `${18 + i * 9}px 58px`,
            }}
          />
        ))}
      </svg>
    </div>
  )
}

/**
 * @param {Object} props
 * @param {boolean} [props.compact]
 */
export default function Jellyfish({ compact = false }) {
  const configs = compact
    ? [
        { variant: 'mint', drift: 22, duration: 48, delay: 0, left: '18%', scale: 0.85 },
        { variant: 'rose', drift: -18, duration: 55, delay: 8, left: '72%', scale: 0.75 },
      ]
    : [
        { variant: 'mint', drift: 26, duration: 52, delay: 0, left: '12%', scale: 0.9 },
        { variant: 'violet', drift: -30, duration: 46, delay: 6, left: '48%', scale: 1 },
        { variant: 'rose', drift: 20, duration: 58, delay: 14, left: '78%', scale: 0.8 },
      ]

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {configs.map((c, i) => (
        <JellyfishSingle key={i} {...c} />
      ))}
    </div>
  )
}
