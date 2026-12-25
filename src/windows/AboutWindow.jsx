import data from '../data/portfolio'
export default function AboutWindow() {
  return (<>
    <div className="profile">
      {data.photo ? <img src={data.photo} alt={data.name} /> : <div className="photo">Your photo</div>}
      <div><h3>{data.name}</h3><p>{data.role}</p></div>
    </div>
    {data.bio.map((p) => <p key={p}>{p}</p>)}
    <h4>Education</h4>
    {data.education.map((e) => <p key={e.school}><b>{e.course}</b><br />{e.school}, {e.years}<br /><small>Modules: {e.modules}</small></p>)}
    <h4>More</h4>
    {Object.entries(data.extras).map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}
  </>)
}
