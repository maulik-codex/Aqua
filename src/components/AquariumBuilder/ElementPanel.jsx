import { GripVertical, Plus } from 'lucide-react'
import { CATALOG } from './builderSvgs'

/**
 * @param {Object} props
 * @param {(category: string, itemId: string) => void} props.onAdd
 */
export default function ElementPanel({ onAdd }) {
  return (
    <aside
      className="w-full shrink-0 space-y-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md lg:w-72"
      aria-label="Aquarium elements palette"
    >
      {CATALOG.map((cat) => (
        <div key={cat.category}>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-ocean-teal">
            {cat.label}
          </h3>
          <ul className="mt-3 space-y-2">
            {cat.items.map((item) => {
              const Thumb = item.Thumb
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onAdd(cat.category, item.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-ocean-deep/40 p-2 text-left transition-colors hover:border-ocean-teal/40 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5">
                      <Thumb className="h-9 w-9" />
                    </span>
                    <span className="min-w-0 flex-1 font-body text-sm font-medium text-white">
                      {item.name}
                    </span>
                    <GripVertical className="h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
                    <Plus className="h-4 w-4 shrink-0 text-ocean-teal" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </aside>
  )
}
