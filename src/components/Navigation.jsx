import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#builder', label: 'Builder' },
  { href: '#ecosystems', label: 'Ecosystems' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Stories' },
  { href: '#contact', label: 'Contact' },
]

/**
 * @param {Object} props
 * @param {() => void} [props.onNavigate] - Called after a nav link is activated
 */
export default function Navigation({ onNavigate }) {
  const [open, setOpen] = useState(false)

  function go(href) {
    setOpen(false)
    onNavigate?.()
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ocean-deep/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#hero"
          className="font-heading text-lg font-bold text-white"
          onClick={(e) => {
            e.preventDefault()
            go('#hero')
          }}
        >
          Living Aquarium
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm text-white/80 transition-colors hover:text-ocean-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-ocean-deep/95 px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block font-body text-base text-white/90"
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
