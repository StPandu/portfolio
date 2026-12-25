import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Window from './Window'

// Array order is opening order; z decides which window is in front.
export function useWindowManager() {
  const [wins, setWins] = useState([])
  const top = (list) => Math.max(0, ...list.map((w) => w.z)) + 1
  const focus = (id) => setWins((l) => l.map((w) => (w.id === id ? { ...w, z: top(l), min: false } : w)))
  const open = (id) => setWins((l) => l.some((w) => w.id === id)
    ? l.map((w) => (w.id === id ? { ...w, z: top(l), min: false } : w))
    : [...l, { id, z: top(l), min: false }])
  const close = (id) => setWins((l) => l.filter((w) => w.id !== id))
  const minimise = (id) => setWins((l) => l.map((w) => (w.id === id ? { ...w, min: true } : w)))
  const active = wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id
  const clear = () => setWins([])
  return { clear, wins, open, close, minimise, focus, active }
}

export default function WindowManager({ manager, apps, mobile, bounds }) {
  return (
    <AnimatePresence>
      {manager.wins.map((win, i) => {
        const app = apps.find((a) => a.id === win.id)
        return (
          <Window key={win.id} app={app} win={win} index={i} z={10 + win.z} mobile={mobile} bounds={bounds}
            onClose={() => manager.close(win.id)} onMinimise={() => manager.minimise(win.id)}
            onFocus={() => manager.active !== win.id && manager.focus(win.id)}>
            <app.Content />
          </Window>
        )
      })}
    </AnimatePresence>
  )
}
