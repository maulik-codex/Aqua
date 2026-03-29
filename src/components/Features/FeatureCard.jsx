import { motion as M } from 'framer-motion'

/**
 * @param {Object} props
 * @param {import('react').ElementType} props.icon - Lucide (or similar) icon component
 * @param {string} props.title
 * @param {string} props.description
 */
export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <M.article
      className="feature-card group rounded-2xl border border-white/15 p-6 opacity-0 sm:p-8"
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      whileHover={{ y: -10, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
    >
      <M.div
        className="mb-4 inline-flex rounded-xl bg-ocean-teal/20 p-3 text-ocean-teal"
        whileHover={{ scale: 1.08, rotate: [0, -6, 6, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </M.div>
      <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-white/75 sm:text-base">
        {description}
      </p>
    </M.article>
  )
}
