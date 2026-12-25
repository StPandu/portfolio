import { useEffect, useRef, useState } from 'react'
import DesktopIcon from './DesktopIcon'
import WindowManager, { useWindowManager } from './WindowManager'
import Taskbar from './Taskbar'
import apps from '../windows'
import data from '../data/portfolio'
import { blip } from '../utils/sound'

function useMobile() {
  const q = window.matchMedia('(max-width: 760px)')
  const [m, setM] = useState(q.matches)
  useEffect(() => { const f = () => setM(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])
  return m
}

export default function Desktop() {
  const manager = useWindowManager()
  const mobile = useMobile()
  const [sound, setSound] = useState(false)
  const bounds = useRef(null)
  // Links such as yoursite/#projects open that window directly.
  useEffect(() => {
    const route = () => { const id = location.hash.slice(1); if (apps.some((a) => a.id === id)) manager.open(id) }
    route(); window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])
  const open = (id) => { if (sound) blip(); manager.open(id) }
  const toggle = () => { if (!sound) blip(900); setSound(!sound) }
  return (
    <div className="desktop">
      <main ref={bounds}>
        <div className="hero"><h1>{data.name}</h1><p>{data.role}. {data.status}.</p>
          <nav aria-label="Shortcuts">
            <button className="btn primary" onClick={() => open('projects')}>View projects</button>
            <button className="btn" onClick={() => open('resume')}>Open CV</button>
            <button className="btn" onClick={() => open('contact')}>Contact me</button>
          </nav>
          <p className="help">{mobile ? 'Or tap any file below.' : 'Or click any icon to open it. Drag windows by their title bar.'}</p>
        </div>
        <div className="icons">{apps.map((a) => <DesktopIcon key={a.id} app={a} onOpen={open} />)}</div>
        <WindowManager manager={manager} apps={apps} mobile={mobile} bounds={bounds} />
      </main>
      <div className="ticker" aria-label={data.ticker}><p aria-hidden="true">{data.ticker}</p></div>
      <Taskbar manager={manager} apps={apps} sound={sound} toggleSound={toggle} />
    </div>
  )
}
