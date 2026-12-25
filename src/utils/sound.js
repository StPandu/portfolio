let ctx
export function blip(freq = 600) {
  ctx ||= new AudioContext()
  const osc = ctx.createOscillator(), gain = ctx.createGain()
  osc.type = 'square'; osc.frequency.value = freq
  gain.gain.setValueAtTime(0.04, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)
  osc.connect(gain).connect(ctx.destination)
  osc.start(); osc.stop(ctx.currentTime + 0.08)
}
