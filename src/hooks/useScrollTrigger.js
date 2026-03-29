import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Runs a GSAP setup function inside gsap.context for automatic cleanup.
 * Use for ScrollTrigger timelines tied to global scroll.
 */
export function useScrollTriggerEffect(setup, deps = []) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      setup()
    })
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export { gsap, ScrollTrigger }
