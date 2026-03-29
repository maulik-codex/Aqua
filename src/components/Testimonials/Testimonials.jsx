import { useState } from 'react'
import { motion as M, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const REVIEWS = [
  {
    quote:
      'Our reef peninsula is the centerpiece of our home. Lighting and flow feel like a public aquarium.',
    name: 'Maya Chen',
    role: 'Marine setup · 180 gal',
    stars: 5,
  },
  {
    quote:
      'They translated a vague “jungle vibe” into a vivarium our dart frogs actually thrive in.',
    name: 'Jordan Ellis',
    role: 'Vivarium · 48×24×36',
    stars: 5,
  },
  {
    quote:
      'Maintenance plan and plant list made the first three months stress-free.',
    name: 'Sam Rivera',
    role: 'Planted freshwater · 75 gal',
    stars: 5,
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const n = REVIEWS.length
  const prev = () => setI((x) => (x - 1 + n) % n)
  const next = () => setI((x) => (x + 1) % n)

  return (
    <section
      id="testimonials"
      className="bg-gradient-to-b from-[#0d1f4a] to-ocean-deep py-16 sm:py-20"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2
          id="testimonials-heading"
          className="font-heading text-center text-2xl font-bold text-white sm:text-3xl"
        >
          Client stories
        </h2>
        <div className="relative mt-10">
          <AnimatePresence mode="wait">
            <M.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md"
            >
              <div className="flex justify-center gap-0.5 text-ocean-sand" aria-label={`${REVIEWS[i].stars} out of 5 stars`}>
                {Array.from({ length: REVIEWS[i].stars }).map((_, si) => (
                  <Star key={si} className="h-5 w-5 fill-current text-ocean-sand" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 font-body text-lg leading-relaxed text-white/90">
                “{REVIEWS[i].quote}”
              </p>
              <footer className="mt-6">
                <cite className="font-heading not-italic text-base font-semibold text-ocean-teal">
                  {REVIEWS[i].name}
                </cite>
                <p className="mt-1 font-body text-sm text-white/60">{REVIEWS[i].role}</p>
              </footer>
            </M.blockquote>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/20 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/20 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
