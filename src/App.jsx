import { useCallback, useEffect, useState, lazy, Suspense } from 'react'
import { motion as M, AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import ProcessSteps from './components/Process/ProcessSteps'
import EcosystemShowcase from './components/EcosystemShowcase/EcosystemShowcase'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingScreen from './components/LoadingScreen'
import SoundToggle from './components/SoundToggle'
import { playBubblePop } from './utils/sounds'

const AquariumBuilder = lazy(() => import('./components/AquariumBuilder/AquariumBuilder'))

function scrollToId(id) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [ripples, setRipples] = useState([])
  const [soundOn, setSoundOn] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => {
      const min = 1200
      const start = performance.now()
      const done = () => {
        const elapsed = performance.now() - start
        setTimeout(() => setLoading(false), Math.max(0, min - elapsed))
      }
      if (document.readyState === 'complete') done()
      else window.addEventListener('load', done, { once: true })
    })
    return () => cancelAnimationFrame(t)
  }, [])

  const addRipple = useCallback((e) => {
    if (e.target.closest('button, a, input, textarea, select, [data-no-ripple]')) return
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }])
    window.setTimeout(() => {
      setRipples((r) => r.filter((x) => x.id !== id))
    }, 700)
  }, [])

  const bubbleInteraction = useCallback(() => playBubblePop(soundOn), [soundOn])

  return (
    <div
      className="min-h-screen bg-ocean-deep font-body text-white"
      onClick={addRipple}
      role="presentation"
    >
      <LoadingScreen visible={loading} />
      <SoundToggle onMuteChange={(m) => setSoundOn(!m)} />
      <Navigation />

      <main className="pt-14">
        <Hero
          onPrimaryCta={() => scrollToId('#builder')}
          onSecondaryCta={() => scrollToId('#ecosystems')}
        />
        <Features />
        <Suspense
          fallback={
            <div className="flex min-h-[320px] items-center justify-center bg-ocean-deep font-body text-ocean-teal">
              Loading builder…
            </div>
          }
        >
          <ErrorBoundary>
            <AquariumBuilder onBubblePop={bubbleInteraction} />
          </ErrorBoundary>
        </Suspense>
        <EcosystemShowcase />
        <ProcessSteps />
        <Testimonials />
        <Footer />
      </main>

      <AnimatePresence>
        {ripples.map((r) => (
          <M.span
            key={r.id}
            className="pointer-events-none fixed z-[90] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: r.x,
              top: r.y,
              background: 'radial-gradient(circle, rgba(36,123,160,0.45) 0%, transparent 70%)',
            }}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
