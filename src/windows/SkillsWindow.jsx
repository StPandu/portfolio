import { useState } from 'react'
import data from '../data/portfolio'
export default function SkillsWindow() {
  const [note, setNote] = useState('Hover or tap a skill to see how I use it.')
  return (<>
    {Object.entries(data.skills).map(([group, items]) => (
      <div key={group}><h4>{group}</h4>
        {Object.entries(items).map(([name, info]) => {
          const show = () => setNote(`${name}: ${info}`)
          return <button key={name} className="btn" onMouseEnter={show} onFocus={show} onClick={show}>{name}</button>
        })}
      </div>))}
    <p className="note" aria-live="polite">{note}</p>
  </>)
}
