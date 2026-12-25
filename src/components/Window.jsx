import { useEffect, useRef } from 'react'
import { motion, useDragControls } from 'framer-motion'
import { Minus, X } from 'lucide-react'
import { PixelIcon } from './DesktopIcon'

export default function Window({ app, win, index, z, mobile, bounds, onClose, onMinimise, onFocus, children }) {
  const drag = useDragControls()
  const ref = useRef(null)
  useEffect(() => { if (!win.min) ref.current.focus({ preventScroll: true }) }, [win.min])
  return (
    <motion.section ref={ref} tabIndex={-1} className="window" aria-label={app.label}
      style={{ zIndex: z, left: mobile ? 0 : 150 + index * 34, top: mobile ? 0 : 28 + index * 28, pointerEvents: win.min ? 'none' : 'auto' }}
      drag={mobile ? 'y' : true} dragConstraints={mobile ? { top: 0, bottom: 0 } : bounds} dragControls={drag} dragListener={false} dragMomentum={false} dragElastic={mobile ? { top: 0, bottom: 0.6 } : 0}
      onDragEnd={(e, info) => mobile && info.offset.y > 120 && onClose()}
      initial={mobile ? { y: '100%' } : { opacity: 0, scale: 0.94 }}
      animate={win.min ? { opacity: 0, scale: 0.7, transitionEnd: { visibility: 'hidden' } } : { opacity: 1, scale: 1, visibility: 'visible', ...(mobile && { y: 0 }) }}
      exit={mobile ? { y: '100%' } : { opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
      onPointerDownCapture={onFocus} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <header onPointerDown={(e) => !e.target.closest('button') && drag.start(e)}>
        <PixelIcon id={app.id} size={14} /><h2>{app.label}</h2>
        <button className="min" onClick={onMinimise} aria-label="Minimise"><Minus size={14} /></button>
        <button onClick={onClose} aria-label="Close"><X size={14} /></button>
      </header>
      <div className="body">{children}</div>
      <p className="foot">{app.hint}<span>{mobile ? 'Swipe the title bar down to close' : 'Esc to close'}</span></p>
    </motion.section>
  )
}
