/**
 * Animated SVG caustics + wavy refraction overlay for hero water realism.
 * @param {Object} props
 * @param {string} [props.className]
 */
export default function WaterEffect({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg className="animate-caustic-layer absolute -left-[10%] -top-[10%] h-[120%] w-[120%] opacity-40">
        <defs>
          <pattern
            id="causticPattern"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
            patternContentUnits="userSpaceOnUse"
          >
            <path
              d="M0 40 Q20 20 40 40 T80 40"
              fill="none"
              stroke="rgba(136,212,171,0.35)"
              strokeWidth="1.2"
            />
            <path
              d="M0 60 Q30 45 60 60 T100 60"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.8"
            />
            <ellipse cx="24" cy="22" rx="14" ry="6" fill="rgba(255,255,255,0.06)" />
            <ellipse cx="56" cy="58" rx="18" ry="8" fill="rgba(78,205,196,0.08)" />
          </pattern>
          <linearGradient id="causticFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="50%" stopColor="rgba(36,123,160,0.12)" />
            <stop offset="100%" stopColor="rgba(10,36,99,0)" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#causticPattern)" />
        <rect width="100%" height="100%" fill="url(#causticFade)" className="animate-caustic-wave" />
      </svg>

      <div
        className="absolute inset-0 mix-blend-soft-light opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(
            105deg,
            transparent 0px,
            transparent 40px,
            rgba(136,212,171,0.15) 40px,
            rgba(136,212,171,0.15) 42px
          )`,
        }}
      />
    </div>
  )
}
