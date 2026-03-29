import { useRef, useState, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

/**
 * Optional ambient loop: add `/ambient.mp3` in `public` for sound.
 * @param {Object} props
 * @param {(muted: boolean) => void} [props.onMuteChange] - Fires when mute state changes
 */
export default function SoundToggle({ onMuteChange }) {
  const [muted, setMuted] = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    onMuteChange?.(muted)
  }, [muted, onMuteChange])

  useEffect(() => {
    const a = audioRef.current
    if (!a || muted) return
    a.volume = 0.25
    const p = a.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }, [muted])

  return (
    <>
      <audio ref={audioRef} src="/ambient.mp3" loop preload="none" />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ocean-deep/90 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-ocean-medium/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-teal"
        aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
        aria-pressed={!muted}
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </>
  )
}
