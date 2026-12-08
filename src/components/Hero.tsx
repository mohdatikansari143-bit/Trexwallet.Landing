import type { MutableRefObject } from 'react'
import { motion } from 'framer-motion'
import Coin3D from './Coin3D'
import { TG } from './Navbar'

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
      <motion.div
        className="hero-foot"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-copy">
          <p className="eyebrow">TREX WALLET ® — PLAY. EARN. EXPLORE.</p>
          <p className="lead">500+ games. Real rewards. One wallet inside Telegram.</p>
        </div>
        <div className="hero-actions">
          <a className="btn" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
            Launch Trex Wallet ↗
          </a>
          <div className="scroll" aria-hidden="true">
            <i />SCROLL
          </div>
        </div>
      </motion.div>
    </section>
  )
}
