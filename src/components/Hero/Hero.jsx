import { useEffect, useState } from 'react'
import { motion as M } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import WaterEffect from './WaterEffect'
import Bubbles from './Bubbles'
import Jellyfish from './Jellyfish'
import AnimatedFish from './AnimatedFish'

const easeSmooth = [0.4, 0, 0.2, 1]

/**
 * @param {Object} props
 * @param {() => void} [props.onPrimaryCta]
 * @param {() => void} [props.onSecondaryCta]
 */
export default function Hero({ onPrimaryCta, onSecondaryCta }) {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#0a2463]"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#247ba0]/80 via-[#1a936f]/25 to-[#0a2463]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,36,99,0.7) 0%, rgba(36,123,160,0.5) 100%)',
        }}
        aria-hidden="true"
      />

      <WaterEffect />
      <AnimatedFish compact={compact} />
      <Jellyfish compact={compact} />
      <Bubbles count={compact ? 12 : 18} />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
        <M.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeSmooth }}
          className="rounded-2xl border border-white/20 px-6 py-10 sm:px-10 sm:py-12"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <M.h1
            id="hero-heading"
            className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: easeSmooth }}
          >
            Dive Into Your Dream Aquarium
          </M.h1>
          <M.p
            className="mt-5 max-w-2xl font-body text-base leading-relaxed text-white/90 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: easeSmooth }}
          >
            Custom terrariums & aquariums designed for your unique ecosystem
          </M.p>
          <M.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: easeSmooth }}
          >
            <M.button
              type="button"
              onClick={onPrimaryCta}
              className="group relative overflow-hidden rounded-full bg-ocean-coral px-8 py-3.5 font-heading text-sm font-semibold text-white shadow-lg transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Start Building</span>
              <span
                className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-active:opacity-100"
                aria-hidden="true"
              />
            </M.button>
            <M.button
              type="button"
              onClick={onSecondaryCta}
              className="rounded-full border-2 border-white/40 bg-white/5 px-8 py-3.5 font-heading text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Collections
            </M.button>
          </M.div>
        </M.div>
      </div>

      <M.div
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="font-body text-xs tracking-wide">Scroll to explore</span>
        <ChevronDown className="animate-scroll-hint h-6 w-6" strokeWidth={2} />
      </M.div>
    </section>
  )
}
