import { motion as M, AnimatePresence } from 'framer-motion'

/**
 * @param {Object} props
 * @param {boolean} props.visible - When true, full-screen loading overlay is shown
 */
export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible ? (
        <M.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ocean-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          <div className="relative h-40 w-28 overflow-hidden rounded-b-3xl border-2 border-white/25 bg-gradient-to-b from-ocean-medium/80 to-ocean-aqua/40 shadow-xl">
            <M.div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ocean-teal/90 to-ocean-medium/70"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: 'bottom' }}
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end gap-1 pb-4">
              {[0, 1, 2, 3].map((i) => (
                <M.span
                  key={i}
                  className="block h-2 w-2 rounded-full bg-white/50"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: [0, 1, 0] }}
                  transition={{
                    duration: 1.4,
                    delay: i * 0.15,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-8 font-heading text-sm font-medium tracking-wide text-ocean-teal">
            Loading your aquarium…
          </p>
        </M.div>
      ) : null}
    </AnimatePresence>
  )
}
