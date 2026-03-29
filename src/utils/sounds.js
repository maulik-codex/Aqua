/** Short synthetic “bubble” for UI feedback when sound is enabled. */
export function playBubblePop(enabled) {
  if (!enabled) return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.value = 720
    o.connect(g)
    g.connect(ctx.destination)
    g.gain.setValueAtTime(0.06, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    o.start()
    o.stop(ctx.currentTime + 0.07)
  } catch {
    /* ignore */
  }
}
