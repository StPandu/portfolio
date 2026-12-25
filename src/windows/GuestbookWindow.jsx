import data from '../data/portfolio'
export default function GuestbookWindow() {
  const url = data.guestbookUrl
  return (<>
    <h3>Guestbook</h3><p>Leave a note about your visit.</p>
    <a className="btn" href={url || `mailto:${data.links.email}?subject=Guestbook`} {...(url && { target: '_blank', rel: 'noreferrer' })}>
      {url ? 'Sign on GitHub' : 'Sign by email'}</a>
  </>)
}
