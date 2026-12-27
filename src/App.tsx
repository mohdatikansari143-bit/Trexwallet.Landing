import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Games from './components/Games'
import FinalCTA, { PlatformsSection, ShareModal } from './components/FinalCTA'
import Footer from './components/Footer'
import WaterEffect from './components/WaterEffect'
import { initScrollAnimations } from './animations/ScrollAnimations'
import { initHeadings } from './animations/TextAnimations'
import { initCursor } from './animations/CursorAnimations'

export default function App() {
  const [ready, setReady] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const heroProgress = useRef(0)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 2800)
    if (!main.current || !cursor.current) return () => window.clearTimeout(t)

    const b = initScrollAnimations(main.current, heroProgress)
    const a = initHeadings(main.current)
    const c = initCursor(cursor.current)
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      window.clearTimeout(t)
      cancelAnimationFrame(raf)
      a()
      b()
      c()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!ready && (
          <motion.div className="loader" key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
            <span>TREX</span>
            <i />
          </motion.div>
        )}
      </AnimatePresence>

      <WaterEffect />
      <div className="cursor" ref={cursor} aria-hidden="true" />
      <Navbar onOpenShare={() => setShareOpen(true)} />

      <main ref={main}>
        <Hero
          onReady={() => setReady(true)}
          scrollProgress={heroProgress}
          onOpenShare={() => setShareOpen(true)}
        />
        <About />
        <Games />
        <PlatformsSection onOpenShare={() => setShareOpen(true)} />
        <FinalCTA onOpenShare={() => setShareOpen(true)} />
      </main>

      <Footer onOpenShare={() => setShareOpen(true)} />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </MotionConfig>
  )
}
