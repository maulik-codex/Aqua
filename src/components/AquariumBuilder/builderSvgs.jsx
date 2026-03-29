/* eslint-disable react-refresh/only-export-components -- palette exports CATALOG + thumbnails */
/* Compact inline SVG thumbnails for the builder palette & canvas */

export function ThumbClownfish({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 24" aria-hidden="true">
      <path
        d="M4 12 Q10 6 20 7 Q32 5 40 12 Q32 19 20 17 Q10 18 4 12"
        fill="#FF6B35"
        stroke="#222"
        strokeWidth="0.6"
      />
      <path d="M14 8 L14 16" stroke="#222" strokeWidth="0.8" />
      <path d="M20 7 L20 17" stroke="#222" strokeWidth="0.8" />
      <circle cx="9" cy="11" r="1.5" fill="#fff" />
    </svg>
  )
}

export function ThumbBlueTang({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 22" aria-hidden="true">
      <path
        d="M4 11 Q12 5 22 6 Q34 5 42 11 Q34 17 22 16 Q12 17 4 11"
        fill="#4ECDC4"
        stroke="#0a2463"
        strokeWidth="0.5"
      />
      <path d="M42 11 L46 8 L45 11 L46 14 Z" fill="#f4e9cd" />
    </svg>
  )
}

export function ThumbAngelfish({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 28 40" aria-hidden="true">
      <path d="M14 2 L24 34 L14 28 L4 34 Z" fill="#f4e9cd" stroke="#111" strokeWidth="0.8" />
      <path d="M14 2 L14 28" stroke="#111" strokeWidth="0.8" />
    </svg>
  )
}

export function ThumbGoldfish({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 52 24" aria-hidden="true">
      <path
        d="M4 12 Q14 5 26 6 Q38 5 44 12 Q38 19 26 18 Q14 19 4 12"
        fill="#FF8C42"
        stroke="#a65"
        strokeWidth="0.5"
      />
      <path d="M44 12 Q48 8 50 12 Q48 16 44 12" fill="#FFB347" />
    </svg>
  )
}

export function ThumbBetta({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 52 26" aria-hidden="true">
      <path
        d="M6 13 Q16 6 28 7 Q38 6 44 13 Q36 20 28 19 Q16 20 6 13"
        fill="#1e3a5f"
        stroke="#111"
        strokeWidth="0.5"
      />
      <path d="M28 7 Q34 2 40 4 Q36 9 28 8" fill="rgba(220,60,60,0.7)" />
    </svg>
  )
}

export function ThumbSeaweed({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 20 40" aria-hidden="true">
      <path
        d="M10 38 Q4 28 10 18 Q16 8 10 2"
        fill="none"
        stroke="#1a936f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M10 38 Q14 26 10 14"
        fill="none"
        stroke="#88d4ab"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ThumbCoral({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 40 36" aria-hidden="true">
      <path
        d="M20 34 L14 22 L8 26 L12 14 L4 18 L10 8 L20 12 L30 8 L36 18 L28 14 L32 26 L26 22 Z"
        fill="#ff6b6b"
        opacity="0.9"
      />
    </svg>
  )
}

export function ThumbAnubias({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 40 32" aria-hidden="true">
      <ellipse cx="20" cy="22" rx="14" ry="6" fill="#14532d" />
      <ellipse cx="14" cy="14" rx="10" ry="6" fill="#1a936f" transform="rotate(-25 14 14)" />
      <ellipse cx="26" cy="12" rx="9" ry="5" fill="#88d4ab" transform="rotate(20 26 12)" />
    </svg>
  )
}

export function ThumbJavaFern({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 36 40" aria-hidden="true">
      <path
        d="M18 36 L18 8 M10 30 Q8 18 18 10 M26 30 Q28 18 18 10 M14 34 Q12 22 18 14 M22 34 Q24 22 18 14"
        fill="none"
        stroke="#166534"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ThumbRock({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 40 28" aria-hidden="true">
      <path
        d="M8 22 Q6 14 14 10 Q22 6 32 12 Q36 18 30 24 Q20 26 8 22"
        fill="#64748b"
        stroke="#475569"
        strokeWidth="0.8"
      />
    </svg>
  )
}

export function ThumbDriftwood({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 20" aria-hidden="true">
      <path
        d="M4 14 Q16 6 28 12 Q38 8 44 10"
        fill="none"
        stroke="#7c5c3c"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ThumbCastle({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 32 36" aria-hidden="true">
      <rect x="8" y="16" width="16" height="18" fill="#94a3b8" stroke="#475569" strokeWidth="0.8" />
      <path d="M6 16 L16 6 L26 16 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
      <rect x="11" y="22" width="4" height="6" fill="#334155" />
      <rect x="19" y="22" width="4" height="6" fill="#334155" />
    </svg>
  )
}

export function ThumbShell({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 36 32" aria-hidden="true">
      <path
        d="M6 24 Q18 8 30 20 Q22 28 6 24"
        fill="#f4e9cd"
        stroke="#c9b896"
        strokeWidth="0.8"
      />
    </svg>
  )
}

export function ThumbBubbler({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 32 40" aria-hidden="true">
      <rect x="12" y="28" width="8" height="10" rx="2" fill="#64748b" />
      <circle cx="16" cy="10" r="3" fill="rgba(255,255,255,0.5)" className="animate-pulse" />
      <circle cx="14" cy="6" r="2" fill="rgba(255,255,255,0.35)" />
      <circle cx="18" cy="4" r="1.5" fill="rgba(255,255,255,0.3)" />
    </svg>
  )
}

export const CATALOG = [
  {
    category: 'fish',
    label: 'Fish',
    items: [
      { id: 'clown', name: 'Clownfish', Thumb: ThumbClownfish },
      { id: 'tang', name: 'Blue Tang', Thumb: ThumbBlueTang },
      { id: 'angel', name: 'Angelfish', Thumb: ThumbAngelfish },
      { id: 'gold', name: 'Goldfish', Thumb: ThumbGoldfish },
      { id: 'betta', name: 'Betta', Thumb: ThumbBetta },
    ],
  },
  {
    category: 'plants',
    label: 'Plants',
    items: [
      { id: 'seaweed', name: 'Seaweed', Thumb: ThumbSeaweed },
      { id: 'coral', name: 'Coral', Thumb: ThumbCoral },
      { id: 'anubias', name: 'Anubias', Thumb: ThumbAnubias },
      { id: 'javafern', name: 'Java Fern', Thumb: ThumbJavaFern },
    ],
  },
  {
    category: 'decor',
    label: 'Decorations',
    items: [
      { id: 'rock', name: 'Rocks', Thumb: ThumbRock },
      { id: 'driftwood', name: 'Driftwood', Thumb: ThumbDriftwood },
      { id: 'castle', name: 'Castle', Thumb: ThumbCastle },
      { id: 'shell', name: 'Shells', Thumb: ThumbShell },
      { id: 'bubbler', name: 'Bubbler', Thumb: ThumbBubbler },
    ],
  },
]
