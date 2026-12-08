import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'

const CATS = [
  { n: 'ACTION', t: 'Fast reflexes. Fast rewards.' },
  { n: 'PUZZLE', t: 'Think slow, earn steady.' },
  { n: 'ARCADE', t: 'Classic loops, new high scores.' },
  { n: 'RACING', t: 'Floor it. Collect coins.' },
  { n: 'STRATEGY', t: 'Plan the move before the move.' },
  { n: 'CARDS', t: 'Quick hands, quiet wins.' }
]

export default function Games() {
  const [active, setActive] = useState(0)
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  useEffect(() => {
    if (!inView) return
    const c = animate(0, 500, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setCount(Math.round(v)) })
    return () => c.stop()
  }, [inView])

  return (
    <section className="games" id="games">
      <p className="eyebrow" data-reveal>02 — THE ARCADE</p>
      <div className="big-num" ref={ref}>{count}+</div>
      <h2 data-split>Games. Pick your lane.</h2>
      <div className="games-body">
        <ul className="cats">
          {CATS.map((c, i) => (
            <li key={c.n}>
              <button
                className={`cat ${i === active ? 'on' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {c.n}
              </button>
            </li>
          ))}
        </ul>
        <div className="preview" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className={`tile t${active % 3}`}
              initial={{ opacity: 0, rotate: -4, scale: 0.92 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 4, scale: 0.92 }}
              transition={{ duration: 0.35 }}
            >
              <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
              <strong>{CATS[active].n}</strong>
              <em>{CATS[active].t}</em>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...CATS, ...CATS, ...CATS, ...CATS].map((c, i) => <span key={i}>{c.n} ✦</span>)}
        </div>
      </div>
    </section>
  )
}
