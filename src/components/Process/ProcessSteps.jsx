import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Droplets, Ruler, Sparkles, Mountain, Eye } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    n: '01',
    title: 'Choose habitat type',
    text: 'Freshwater, marine, paludarium, or terrarium — we map the right foundation.',
    icon: Droplets,
  },
  {
    n: '02',
    title: 'Select or customize size',
    text: 'Standard footprints or bespoke dimensions to fit your space and stock.',
    icon: Ruler,
  },
  {
    n: '03',
    title: 'Get animal recommendations',
    text: 'Compatibility, bioload, and enrichment tailored to the species you love.',
    icon: Sparkles,
  },
  {
    n: '04',
    title: 'Design landscape',
    text: 'Hardscape, plants, and flow designed for health and jaw-dropping views.',
    icon: Mountain,
  },
  {
    n: '05',
    title: 'Visualize & order',
    text: 'Approve renders, refine details, and schedule delivery or install.',
    icon: Eye,
  },
]

export default function ProcessSteps() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray('.process-step')
      items.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -36 : 36 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    },
    { scope: ref }
  )

  return (
    <section
      id="process"
      ref={ref}
      className="relative bg-gradient-to-b from-ocean-deep to-[#0d1f4a] py-20 sm:py-28"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2
          id="process-heading"
          className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl"
        >
          How we build with you
        </h2>
        <p className="mt-3 font-body text-white/70">
          A clear path from idea to living installation.
        </p>
        <ol className="relative mt-14 space-y-10 border-l border-white/15 pl-8 sm:pl-10">
          {STEPS.map((s) => {
            const Icon = s.icon
            return (
              <li key={s.n} className="process-step relative opacity-0">
                <span className="absolute -left-[2.15rem] top-1 flex h-10 w-10 items-center justify-center rounded-full border border-ocean-teal/40 bg-ocean-medium/40 font-heading text-xs font-bold text-ocean-teal sm:-left-[2.6rem]">
                  {s.n}
                </span>
                <div className="flex gap-4">
                  <div className="hidden rounded-lg bg-white/5 p-2 text-ocean-teal sm:block">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white sm:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 font-body text-sm text-white/75 sm:text-base">{s.text}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
