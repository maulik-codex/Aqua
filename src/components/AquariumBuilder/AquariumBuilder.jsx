import { useCallback, useRef, useState, useEffect } from 'react'
import { motion as M } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { toPng } from 'html-to-image'
import {
  Grid3X3,
  ZoomIn,
  ZoomOut,
  Trash2,
  Copy,
  Save,
  Sparkles,
  Eraser,
} from 'lucide-react'
import AquariumCanvas, { W, H, SAND } from './AquariumCanvas'
import ElementPanel from './ElementPanel'

const STORAGE_KEY = 'aquarium-design-v1'
const GRID = 20
const COLLISION_R = 48

function resolveCollisions(id, x, y, items) {
  let nx = x
  let ny = y
  const others = items.filter((i) => i.id !== id)
  for (let iter = 0; iter < 10; iter++) {
    let moved = false
    for (const o of others) {
      const d = Math.hypot(nx - o.x, ny - o.y)
      if (d < COLLISION_R && d > 0.01) {
        const ux = (nx - o.x) / d
        const uy = (ny - o.y) / d
        nx = o.x + ux * COLLISION_R
        ny = o.y + uy * COLLISION_R
        moved = true
      } else if (d < 0.01) {
        nx += COLLISION_R
        moved = true
      }
    }
    if (!moved) break
  }
  nx = Math.max(20, Math.min(W - 20, nx))
  ny = Math.max(20, Math.min(H - SAND - 20, ny))
  return { x: nx, y: ny }
}

function createItem(category, key) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    key,
    category,
    x: 120 + Math.random() * (W - 240),
    y: 80 + Math.random() * (H - SAND - 200),
    z: 10,
    scale: 1,
  }
}

/**
 * @param {Object} props
 * @param {() => void} [props.onBubblePop] - Optional sound/UI callback when adding or deleting tank items
 */
export default function AquariumBuilder({ onBubblePop }) {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: false })
  const canvasRef = useRef(null)
  const trashRef = useRef(null)

  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      /* ignore */
    }
    return []
  })
  const [zoom, setZoom] = useState(0.65)
  const [gridOn, setGridOn] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [saveStatus, setSaveStatus] = useState('')

  const persist = useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }, [])

  const nextZ = (prev) => prev.reduce((m, i) => Math.max(m, i.z), 10) + 1

  const addItem = useCallback(
    (category, key) => {
      setItems((prev) => {
        const item = { ...createItem(category, key), z: nextZ(prev) }
        const next = [...prev, item]
        persist(next)
        setSelectedId(item.id)
        return next
      })
      onBubblePop?.()
    },
    [persist, onBubblePop]
  )

  const handlePositionChange = useCallback((id, x, y) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, x, y } : i)))
  }, [])

  const handleDragStop = useCallback(
    (id, x, y) => {
      if (y < 72) {
        setItems((prev) => {
          const next = prev.filter((i) => i.id !== id)
          persist(next)
          return next
        })
        setSelectedId(null)
        onBubblePop?.()
        return
      }
      setItems((prev) => {
        const resolved = resolveCollisions(id, x, y, prev)
        const next = prev.map((i) => (i.id === id ? { ...i, ...resolved } : i))
        persist(next)
        return next
      })
    },
    [persist, onBubblePop]
  )

  const clearTank = useCallback(() => {
    setItems([])
    persist([])
    setSelectedId(null)
  }, [persist])

  const randomize = useCallback(() => {
    const keys = ['clown', 'tang', 'seaweed', 'rock', 'bubbler', 'coral']
    const next = keys.map((key, i) => {
      const category =
        key === 'seaweed' || key === 'coral' ? 'plants' : key === 'rock' || key === 'bubbler' ? 'decor' : 'fish'
      const base = createItem(category, key)
      base.x = 80 + (i * 110) % (W - 160)
      base.y = 100 + (i % 3) * 70
      base.z = 10 + i
      return base
    })
    setItems(next)
    persist(next)
  }, [persist])

  const duplicateSelected = useCallback(() => {
    if (!selectedId) return
    setItems((prev) => {
      const src = prev.find((i) => i.id === selectedId)
      if (!src) return prev
      const copy = {
        ...src,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        x: Math.min(W - 40, src.x + 40),
        y: Math.min(H - SAND - 40, src.y + 20),
        z: nextZ(prev),
      }
      const next = [...prev, copy]
      persist(next)
      setSelectedId(copy.id)
      return next
    })
  }, [selectedId, persist])

  const adjustScale = useCallback(
    (delta) => {
      if (!selectedId) return
      setItems((prev) => {
        const next = prev.map((i) =>
          i.id === selectedId ? { ...i, scale: Math.min(1.5, Math.max(0.6, i.scale + delta)) } : i
        )
        persist(next)
        return next
      })
    },
    [selectedId, persist]
  )

  const bringToFront = useCallback(
    (id) => {
      setItems((prev) => {
        const maxZ = prev.reduce((m, i) => Math.max(m, i.z), 10) + 1
        const next = prev.map((i) => (i.id === id ? { ...i, z: maxZ } : i))
        persist(next)
        return next
      })
      setSelectedId(id)
    },
    [persist]
  )

  const saveImage = useCallback(async () => {
    if (!canvasRef.current) return
    setSaveStatus('Saving…')
    try {
      const dataUrl = await toPng(canvasRef.current, { pixelRatio: 2, cacheBust: true })
      const a = document.createElement('a')
      a.href = dataUrl
      a.download = 'aquarium-design.png'
      a.click()
      setSaveStatus('Downloaded')
      setTimeout(() => setSaveStatus(''), 2500)
    } catch {
      setSaveStatus('Export failed')
      setTimeout(() => setSaveStatus(''), 2500)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (!selectedId || e.target.matches('input, textarea')) return
        e.preventDefault()
        setItems((prev) => {
          const next = prev.filter((i) => i.id !== selectedId)
          persist(next)
          return next
        })
        setSelectedId(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedId, persist])

  return (
    <section
      id="builder"
      ref={ref}
      className="relative bg-gradient-to-b from-ocean-deep to-[#071632] py-20 sm:py-28"
      aria-labelledby="builder-heading"
    >
      <M.div
        initial={{ opacity: 0, y: 56 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 24 }}
        transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        className="lg:sticky lg:top-4"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2
            id="builder-heading"
            className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl"
          >
            Interactive aquarium builder
          </h2>
          <p className="mt-3 max-w-2xl font-body text-white/70">
            Add species and décor, drag to arrange, and export your layout. Designs autosave in this
            browser.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGridOn((g) => !g)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal ${
                gridOn ? 'bg-ocean-teal text-ocean-deep' : 'border border-white/20 text-white hover:bg-white/10'
              }`}
            >
              <Grid3X3 className="h-4 w-4" aria-hidden="true" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1, z + 0.1))}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
              Zoom in
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.45, z - 0.1))}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
              Zoom out
            </button>
            <button
              type="button"
              onClick={duplicateSelected}
              disabled={!selectedId}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white hover:bg-white/10 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Duplicate
            </button>
            <button
              type="button"
              onClick={() => adjustScale(0.1)}
              disabled={!selectedId}
              className="rounded-full border border-white/20 px-3 py-2 font-body text-sm text-white hover:bg-white/10 disabled:opacity-40"
            >
              Size +
            </button>
            <button
              type="button"
              onClick={() => adjustScale(-0.1)}
              disabled={!selectedId}
              className="rounded-full border border-white/20 px-3 py-2 font-body text-sm text-white hover:bg-white/10 disabled:opacity-40"
            >
              Size −
            </button>
            <button
              type="button"
              onClick={randomize}
              className="inline-flex items-center gap-2 rounded-full border border-ocean-teal/40 bg-ocean-medium/30 px-4 py-2 font-body text-sm text-ocean-teal hover:bg-ocean-medium/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Randomize
            </button>
            <button
              type="button"
              onClick={clearTank}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
            >
              <Eraser className="h-4 w-4" aria-hidden="true" />
              Clear tank
            </button>
            <button
              type="button"
              onClick={saveImage}
              className="inline-flex items-center gap-2 rounded-full bg-ocean-coral px-4 py-2 font-body text-sm font-semibold text-white shadow-lg hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Save design
            </button>
            {saveStatus ? (
              <span className="font-body text-sm text-ocean-teal" role="status">
                {saveStatus}
              </span>
            ) : null}
          </div>

          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
            <ElementPanel onAdd={addItem} />
            <div className="min-w-0 flex-1">
              <AquariumCanvas
                ref={canvasRef}
                items={items}
                zoom={zoom}
                gridOn={gridOn}
                gridSize={GRID}
                selectedId={selectedId}
                onSelect={bringToFront}
                onPositionChange={handlePositionChange}
                onDragStop={handleDragStop}
                trashRef={trashRef}
              />
              <p className="mt-4 flex items-center gap-2 font-body text-xs text-white/50">
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Drag items to the top delete zone or press Delete to remove. Click palette items to add.
              </p>
            </div>
          </div>
        </div>
      </M.div>
    </section>
  )
}
