import { useMemo } from 'react'

/**
 * @param {Object} props
 * @param {number} [props.count=18]
 */
export default function Bubbles({ count = 18 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 53.7) % 96 + 2}%`,
        size: 5 + (i % 4) * 4 + (i % 3) * 2,
        duration: 10 + (i % 8),
        delay: (i * 0.12) % 3.5,
        wobble: `${(i % 5) * 6 - 12}px`,
      })),
    [count]
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((b) => (
        <span
          key={b.id}
          className="absolute bottom-0 rounded-full will-change-transform"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            '--bx': b.wobble,
            animation: `bubble-rise ${b.duration}s cubic-bezier(0.4, 0, 0.2, 1) infinite`,
            animationDelay: `${b.delay}s`,
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95) 0%, rgba(136,212,171,0.35) 45%, rgba(36,123,160,0.25) 100%)',
            boxShadow: 'inset 0 0 6px rgba(255,255,255,0.5)',
          }}
        />
      ))}
    </div>
  )
}
