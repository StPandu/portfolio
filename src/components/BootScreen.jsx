import { useEffect } from 'react'
import { motion } from 'framer-motion'
import data from '../data/portfolio'

export default function BootScreen({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200)
    window.addEventListener('keydown', onDone)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onDone) }
  }, [])
  return (
    <motion.div className="boot" exit={{ opacity: 0 }} onClick={onDone}>
      <p>Starting {data.name}’s computer</p>
      <div className="bar"><motion.i initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2 }} /></div>
      <button>Skip</button>
    </motion.div>
  )
}
