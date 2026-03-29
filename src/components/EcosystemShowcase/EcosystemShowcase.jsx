import { useRef } from 'react'
import { motion as M, useMotionTemplate, useSpring, useTransform } from 'framer-motion'
import { Fish, Leaf, Amphora, Bird } from 'lucide-react'

const setups = [
  {
    title: 'Aquarium',
    tone: 'from-[#247ba0] to-[#0a2463]',
    icon: Fish,
    blurb: 'Reef-ready glass, circulation, and lighting tuned for coral or freshwater.',
  },
  {
    title: 'Terrarium',
    tone: 'from-[#1a936f] to-[#0f3d2e]',
    icon: Leaf,
    blurb: 'Humidity zones, drainage, and plant palettes for reptiles and botanicals.',
  },
  {
    title: 'Vivarium',
    tone: 'from-[#2d6a4f] to-[#1b4332]',
    icon: Amphora,
    blurb: 'Land-water edges for dart frogs, newts, and immersive planted walls.',
  },
  {
    title: 'Aviarium',
    tone: 'from-[#88d4ab] to-[#247ba0]',
    icon: Bird,
    blurb: 'Flight-friendly volume, safe materials, and natural perching light.',
  },
]

/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.tone - Tailwind gradient utility classes
 * @param {import('react').ElementType} props.icon - Lucide icon component
 * @param {string} props.blurb
 */
function TiltCard({ title, tone, icon: Icon, blurb }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 120, damping: 20 })
  const y = useSpring(0, { stiffness: 120, damping: 20 })

  const rotateX = useTransform(y, [-40, 40], [7, -7])
  const rotateY = useTransform(x, [-40, 40], [-10, 10])
  const shadowAlpha = useTransform(x, [-40, 0, 40], [0.35, 0.25, 0.35])
  const shadow = useMotionTemplate`0 20px 40px rgba(10, 36, 99, ${shadowAlpha})`

  function onMove(e) {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = e.clientX - (r.left + r.width / 2)
    const py = e.clientY - (r.top + r.height / 2)
    x.set((px / r.width) * 40)
    y.set((py / r.height) * 40)
  }

  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <M.article
      ref={ref}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-6 ${tone}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        boxShadow: shadow,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-white/85">{blurb}</p>
        </div>
        <div className="rounded-xl bg-white/10 p-2 text-white">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
      </div>
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
        aria-hidden="true"
      />
    </M.article>
  )
}

export default function EcosystemShowcase() {
  return (
    <section
      id="ecosystems"
      className="relative bg-ocean-deep py-20 sm:py-28"
      aria-labelledby="eco-heading"
      style={{ perspective: 1200 }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="eco-heading"
          className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl"
        >
          Ecosystem showcase
        </h2>
        <p className="mt-3 max-w-2xl font-body text-white/70">
          Parallax-friendly concepts — hover cards for a subtle 3D tilt.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {setups.map((s) => (
            <TiltCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
