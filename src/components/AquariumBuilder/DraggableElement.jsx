import { useRef, useMemo, useCallback, useEffect } from 'react'
import { GripVertical } from 'lucide-react'
import { CATALOG } from './builderSvgs'

function findThumb(itemKey) {
  for (const cat of CATALOG) {
    const it = cat.items.find((i) => i.id === itemKey)
    if (it) return it
  }
  return null
}

/**
 * @typedef {Object} TankItem
 * @property {string} id
 * @property {string} key
 * @property {string} category
 * @property {number} x
 * @property {number} y
 * @property {number} z
 * @property {number} scale
 */

/**
 * Pointer-based drag (no react-draggable / prop-types). Deltas are divided by `zoom`
 * because the tank lives inside a CSS `transform: scale(zoom)` wrapper.
 *
 * @param {Object} props
 * @param {TankItem} props.item
 * @param {number} props.zoom
 * @param {number} props.boundsWidth - Usable tank width (logical px)
 * @param {number} props.boundsHeight - Usable water column height (logical px)
 * @param {boolean} props.gridOn
 * @param {number} props.gridSize
 * @param {boolean} props.isSelected
 * @param {(id: string) => void} props.onSelect
 * @param {(id: string, x: number, y: number) => void} props.onPositionChange
 * @param {(id: string, x: number, y: number) => void} props.onDragStop
 * @param {boolean} [props.disabled]
 */
export default function DraggableElement({
  item,
  zoom,
  boundsWidth,
  boundsHeight,
  gridOn,
  gridSize,
  isSelected,
  onSelect,
  onPositionChange,
  onDragStop,
  disabled,
}) {
  const nodeRef = useRef(null)
  /** @type {React.MutableRefObject<{ pointerId: number; sx: number; sy: number; ix: number; iy: number } | null>} */
  const dragRef = useRef(null)
  const lastDragPos = useRef({ x: item.x, y: item.y })

  useEffect(() => {
    lastDragPos.current = { x: item.x, y: item.y }
  }, [item.x, item.y])

  const def = useMemo(() => findThumb(item.key), [item.key])
  const Thumb = def?.Thumb

  const snap = useCallback(
    (v) => (gridOn ? Math.round(v / gridSize) * gridSize : v),
    [gridOn, gridSize]
  )

  const pad = 20
  const minX = pad
  const minY = pad
  const maxX = Math.max(pad, boundsWidth - pad)
  const maxY = Math.max(pad, boundsHeight - pad)

  const clamp = useCallback(
    (x, y) => ({
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
    }),
    [minX, minY, maxX, maxY]
  )

  const solvePosition = useCallback(
    (clientX, clientY, d) => {
      const dx = (clientX - d.sx) / zoom
      const dy = (clientY - d.sy) / zoom
      let nx = snap(d.ix + dx)
      let ny = snap(d.iy + dy)
      return clamp(nx, ny)
    },
    [zoom, snap, clamp]
  )

  const onPointerDown = useCallback(
    (e) => {
      if (disabled) return
      if (e.button !== 0 && e.pointerType !== 'touch') return
      onSelect(item.id)
      e.currentTarget.setPointerCapture(e.pointerId)
      dragRef.current = {
        pointerId: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        ix: item.x,
        iy: item.y,
      }
    },
    [disabled, onSelect, item.id, item.x, item.y]
  )

  const onPointerMove = useCallback(
    (e) => {
      const d = dragRef.current
      if (!d || e.pointerId !== d.pointerId) return
      const { x, y } = solvePosition(e.clientX, e.clientY, d)
      lastDragPos.current = { x, y }
      onPositionChange(item.id, x, y)
    },
    [solvePosition, onPositionChange, item.id]
  )

  const endDrag = useCallback(
    (e) => {
      const d = dragRef.current
      if (!d || e.pointerId !== d.pointerId) return
      const { x, y } = solvePosition(e.clientX, e.clientY, d)
      lastDragPos.current = { x, y }
      dragRef.current = null
      try {
        e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
      onDragStop(item.id, x, y)
    },
    [solvePosition, onDragStop, item.id]
  )

  const onLostPointerCapture = useCallback(
    (e) => {
      const d = dragRef.current
      if (!d || e.pointerId !== d.pointerId) return
      dragRef.current = null
      const { x, y } = lastDragPos.current
      onDragStop(item.id, x, y)
    },
    [onDragStop, item.id]
  )

  const swayClass =
    item.category === 'fish'
      ? 'animate-[fin-sway_3s_ease-in-out_infinite]'
      : item.category === 'plants'
        ? 'animate-[plant-sway_4s_ease-in-out_infinite]'
        : ''

  return (
    <div
      ref={nodeRef}
      className={`absolute left-0 top-0 cursor-grab touch-none will-change-transform select-none active:cursor-grabbing ${
        isSelected ? 'ring-2 ring-ocean-coral ring-offset-2 ring-offset-transparent' : ''
      }`}
      style={{
        zIndex: item.z,
        transform: `translate(${item.x}px, ${item.y}px)`,
      }}
      role="button"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={onLostPointerCapture}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(item.id)
        }
      }}
      aria-label={`${def?.name ?? 'Element'} — drag to move`}
    >
      <div
        className={`relative flex flex-col items-center rounded-lg bg-white/5 p-1 shadow-md backdrop-blur-sm ${swayClass}`}
        style={{
          transform: `scale(${item.scale})`,
          transformOrigin: 'center center',
          touchAction: 'none',
        }}
      >
        <GripVertical
          className="absolute -left-1 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
          aria-hidden="true"
        />
        {Thumb ? <Thumb className="h-14 w-14 sm:h-16 sm:w-16" /> : null}
        {item.key === 'bubbler' ? (
          <div className="pointer-events-none absolute bottom-full left-1/2 flex -translate-x-1/2 flex-col gap-1 pb-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-2 w-2 rounded-full bg-white/40"
                style={{
                  animation: `bubble-rise ${3 + i}s linear infinite`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
