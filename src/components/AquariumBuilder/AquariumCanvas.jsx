import { forwardRef } from 'react'
import DraggableElement from './DraggableElement'
import { Trash2 } from 'lucide-react'

const W = 800
const H = 500
const SAND = 50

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
 * @param {Object} props
 * @param {TankItem[]} props.items
 * @param {number} props.zoom
 * @param {boolean} props.gridOn
 * @param {number} props.gridSize
 * @param {string} [props.selectedId]
 * @param {(id: string) => void} props.onSelect
 * @param {(id: string, x: number, y: number) => void} props.onPositionChange
 * @param {(id: string, x: number, y: number) => void} props.onDragStop
 * @param {React.RefObject<HTMLElement | null>} [props.trashRef]
 * @param {React.Ref<HTMLDivElement>} ref
 */
const AquariumCanvas = forwardRef(function AquariumCanvas(
  {
    items,
    zoom,
    gridOn,
    gridSize,
    selectedId,
    onSelect,
    onPositionChange,
    onDragStop,
    trashRef,
  },
  ref
) {
  return (
    <div
      className="mx-auto overflow-hidden rounded-xl"
      style={{
        width: W * zoom,
        height: H * zoom,
        boxShadow:
          '0 0 0 2px rgba(255,255,255,0.25), 0 0 40px rgba(10,36,99,0.45), inset 0 0 60px rgba(255,255,255,0.08)',
      }}
    >
      <div
        className="relative"
        style={{
          width: W,
          height: H,
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
        }}
      >
        <div
          ref={ref}
          className="relative overflow-hidden rounded-lg bg-gradient-to-b from-[#247ba0]/95 via-[#1a936f]/55 to-[#0a2463]"
          style={{
            width: W,
            height: H,
            backgroundImage: `
              linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 35%),
              linear-gradient(105deg, transparent 40%, rgba(136,212,171,0.08) 50%, transparent 60%)
            `,
            backgroundSize: '100% 100%, 200% 200%',
            animation: 'water-shimmer 14s linear infinite',
          }}
          data-aquarium-canvas
        >
          <svg
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="tankRay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
                <stop offset="100%" stopColor="rgba(36,123,160,0)" />
              </linearGradient>
            </defs>
            <rect width="100%" height="55%" fill="url(#tankRay)" />
          </svg>

          {gridOn ? (
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, white 1px, transparent 1px),
                  linear-gradient(to bottom, white 1px, transparent 1px)
                `,
                backgroundSize: `${gridSize}px ${gridSize}px`,
              }}
              aria-hidden="true"
            />
          ) : null}

          <div
            ref={trashRef}
            className="absolute left-1/2 top-2 z-[200] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-ocean-coral/90 px-4 py-2 font-body text-xs font-medium text-white shadow-lg"
            aria-label="Drop here to remove"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete zone
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gradient-to-t from-[#c9b896] to-[#f4e9cd]"
            style={{ height: SAND }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)`,
              }}
            />
          </div>

          <div
            className="pointer-events-none absolute inset-0 rounded-lg"
            style={{
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.2)',
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.05) 100%)',
            }}
            aria-hidden="true"
          />

          <div
            className="absolute left-0 right-0 top-0"
            style={{ height: H - SAND }}
          >
            {items.map((item) => (
              <DraggableElement
                key={item.id}
                item={item}
                zoom={zoom}
                boundsWidth={W}
                boundsHeight={H - SAND}
                gridOn={gridOn}
                gridSize={gridSize}
                isSelected={item.id === selectedId}
                onSelect={onSelect}
                onPositionChange={onPositionChange}
                onDragStop={onDragStop}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
})

export default AquariumCanvas
export { W, H, SAND }
