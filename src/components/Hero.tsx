import type { MutableRefObject } from 'react'
import { motion } from 'framer-motion'
import Coin3D from './Coin3D'
import { TG } from './Navbar'

const LINES = ['PLAY.', 'EARN.', 'EXPLORE.']

export default function Hero({
  onReady,
  scrollProgress
}: {
  onReady: () => void
  scrollProgress: MutableRefObject<number>
}) {
  return (
    <section className="hero" id="top">
      <div className="hero-coin">
        <Coin3D onReady={onReady} scrollProgress={scrollProgress} />
      </div>
      <p className="eyebrow">TREX WALLET ®</p>
      <h1 aria-label="Play. Earn. Explore.">
        {LINES.map((w, i) => (
          <span className="line" key={w} aria-hidden="true">
            <motion.span
              className={i === 1 ? 'g' : ''}
              initial={{ y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <div className="hero-foot">
        <p className="lead">500+ games. Real rewards. One wallet inside Telegram — tap in, play, and cash out in USDT.</p>
        <a className="btn" data-magnetic href={TG.app} target="_blank" rel="noreferrer">Launch Trex Wallet ↗</a>
        <div className="scroll" aria-hidden="true"><i />SCROLL</div>
      </div>
    </section>
  )
              }
