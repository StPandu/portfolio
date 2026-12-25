import { useState } from 'react'
import data from '../data/portfolio'
export default function ContactWindow() {
  const [copied, setCopied] = useState(false)
  const { email, github, linkedin, notion } = data.links
  return (<>
    <h3>Say hello</h3><p>I’m always glad to talk about internships and projects.</p><p>{email}</p>
    <a className="btn" href={`mailto:${email}`}>Send email</a>
    <button className="btn" onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}>{copied ? 'Address copied' : 'Copy address'}</button>
    {github && <a className="btn" href={github} target="_blank" rel="noreferrer">GitHub</a>}
    <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    <a className="btn" href={notion} target="_blank" rel="noreferrer">Notion portfolio</a>
  </>)
}
