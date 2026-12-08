import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Games from './components/Games'
import Rewards from './components/Rewards'
import Social from './components/Social'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import { initScrollAnimations } from './animations/ScrollAnimations'
import { initHeadings } from './animations/TextAnimations'
import { initCursor } from './animations/CursorAnimations'

export default function App() {
  const [ready, setReady] = useState(false)
  const main = useRef<HTMLElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 3500) // fallback if WebGL is slow/unavailable
    if (!main.current || !cursor.current) return () => window.clearTimeout(t)
    const a = initHeadings(main.current)
    const b = initScrollAnimations(main.current)
    const c = initCursor(cursor.current)
    return () => { window.clearTimeout(t); a(); b(); c() }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!ready && (
          <motion.div className="loader" key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <span>TREX</span>
            <i />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="cursor" ref={cursor} aria-hidden="true" />
      <Navbar />
      <main ref={main}>
        <Hero onReady={() => setReady(true)} />
        <About />
        <Games />
        <Rewards />
        <Social />
        <FinalCTA />
      </main>
      <Footer />
    </MotionConfig>
  )
}
