import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import data from '../data/portfolio'
export default function ProjectsWindow() {
  const [p, setP] = useState(null)
  if (p) return (<>
    <button className="btn" onClick={() => setP(null)}><ArrowLeft size={14} />All projects</button>
    <h3>{p.name}</h3><p>{p.description}</p>
    <div className="shots">{p.images.map((n) => <a key={n} href={`projects/${n}.jpg`} target="_blank" rel="noreferrer"><img src={`projects/${n}.jpg`} alt={`${p.name}: ${n.split('-')[1]} screen`} /></a>)}</div>
    <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
    {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">View code on GitHub</a>}
    {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">{p.demoLabel || 'Open live demo'}</a>}
  </>)
  return (
    <div className="grid">{data.projects.map((x) => (
      <button key={x.name} className="card" onClick={() => setP(x)}>
        {x.images[0] && <img src={`projects/${x.images[0]}.jpg`} alt="" />}<b>{x.name}</b><span>{x.blurb}</span><small>{x.tech.join(', ')}</small>
      </button>))}
    </div>
  )
}
