import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import BootScreen from './components/BootScreen'
import Desktop from './components/Desktop'
export default function App() {
  const [booting, setBooting] = useState(true)
  return (
    <MotionConfig reducedMotion="user">
      <Desktop />
      <AnimatePresence>{booting && <BootScreen onDone={() => setBooting(false)} />}</AnimatePresence>
    </MotionConfig>
  )
}
