// 12x12 pixel art: each number is one row of bits. Add your own icons here.
const ART = {
  about: [0, 240, 264, 360, 264, 408, 240, 96, 1020, 2050, 2050, 4095],
  projects: [0, 1984, 2080, 4095, 2049, 2049, 2049, 2049, 2049, 2049, 4095, 0],
  experience: [240, 264, 4095, 2049, 2049, 2049, 4095, 2145, 2049, 2049, 4095, 0],
  skills: [360, 4095, 2049, 3837, 2565, 3429, 3429, 2565, 3837, 2049, 4095, 360],
  contact: [0, 4095, 3075, 2565, 2313, 2193, 2145, 2049, 2049, 4095, 0, 0],
  resume: [2032, 1048, 1044, 1054, 1026, 1274, 1026, 1274, 1026, 1138, 1026, 2046],
  guestbook: [2046, 1537, 1661, 1537, 1661, 1537, 1649, 1537, 1537, 2046, 72, 48],
}
export function PixelIcon({ id, size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      {ART[id].flatMap((row, y) => [...Array(12)].map((_, x) =>
        row & (2048 >> x) ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null))}
    </svg>
  )
}
export default function DesktopIcon({ app, onOpen }) {
  return (
    <button className="icon" onClick={() => onOpen(app.id)}>
      <span><PixelIcon id={app.id} size={36} /></span><b>{app.label}</b><em>{app.hint}</em>
    </button>
  )
}
