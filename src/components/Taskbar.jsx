import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { PixelIcon } from './DesktopIcon'
import data from '../data/portfolio'

export default function Taskbar({ manager, apps, sound, toggleSound }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  return (
    <footer className="taskbar">
      <button className="home" onClick={manager.clear}>Desktop</button>
      <nav aria-label="Open windows">
        {manager.wins.map(({ id }) => (
          <button key={id} className={manager.active === id ? 'on' : ''}
            onClick={() => (manager.active === id ? manager.minimise(id) : manager.focus(id))}>
            <PixelIcon id={id} size={12} />{apps.find((a) => a.id === id).label}
          </button>
        ))}
      </nav>
      <span className="status"><i />{data.status}</span>
      <button onClick={toggleSound} aria-pressed={sound} aria-label="Sound effects">
        {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </button>
      <time>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</time>
    </footer>
  )
}
