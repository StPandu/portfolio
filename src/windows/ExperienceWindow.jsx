import data from '../data/portfolio'
export default function ExperienceWindow() {
  return (
    <ol className="timeline">{data.experience.map((e) => (
      <li key={e.title}><small>{e.when}</small><h3>{e.title}</h3><b>{e.org}</b><p>{e.text}</p></li>))}
    </ol>
  )
}
