import data from '../data/portfolio'
export default function ResumeWindow() {
  return (<div className="resume"><div>
    <a className="btn" href={data.resume} target="_blank" rel="noreferrer">Open CV</a>
    <a className="btn" href={data.resume} download="Alexandru-Chiriac-CV.pdf">Download CV</a>
    </div><iframe className="pdf" src={data.resume} title="CV preview" />
  </div>)
}
