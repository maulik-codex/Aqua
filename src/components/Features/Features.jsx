import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Palette, BookOpen, Leaf, Award } from 'lucide-react'
import FeatureCard from './FeatureCard'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Tailored habitats for your animals — layout, flow, and aesthetics in harmony.',
  },
  {
    icon: BookOpen,
    title: 'Expert Guidance',
    description: 'Species-specific recommendations for water, light, substrate, and companions.',
  },
  {
    icon: Leaf,
    title: 'Complete Ecosystems',
    description: 'Plants, hardscape, filtration, and maintenance plans for thriving enclosures.',
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'Premium glass, cabinetry, and supplies built to last in humid environments.',
  },
]

export default function Features() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('.feature-card')
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-ocean-deep py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="features-heading"
          className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl"
        >
          Why aquarists choose us
        </h2>
        <p className="mt-3 max-w-2xl font-body text-white/70">
          Thoughtful design, living systems, and support from first sketch to long-term care.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}
