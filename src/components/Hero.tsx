import type { MutableRefObject } from 'react'
import { motion } from 'framer-motion'
import Coin3D from './Coin3D'
import { AndroidLogo, AppleLogo, TG, TelegramLogo, TonLogo, WebGlobeLogo } from './FinalCTA'

export default function Hero({
  onReady,
  scrollProgress,
  onOpenShare
}: {
  onReady: () => void
  scrollProgress: MutableRefObject<number>
  onOpenShare: () => void
}) {
  return (
    <section className="hero" id="top">
      <div className="hero-coin">
        <div className="coin-halo" aria-hidden="true" />
        <Coin3D onReady={onReady} scrollProgress={scrollProgress} />
      </div>

      <motion.div
        className="hero-content"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow">TREX WALLET ® — OBSIDIAN GAMING HUB</p>

        <h1 className="hero-3lines">
          <span>PLAY 500+ GAMES.</span>
          <span className="silver-line">COMPETE LIVE.</span>
          <span>ONE TREX WALLET.</span>
        </h1>

        <p className="lead hero-sub">
          Zero downloads. Instant WebGL &amp; arcade action across every category right inside Telegram.
        </p>

        <div className="hero-actions">
          <a className="btn-coin" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
            <span>Launch Trex Wallet ↗</span>
          </a>
          <a className="btn-coin btn-coin--silver" data-magnetic href="#games">
            <span>Explore Games</span>
          </a>
          <button type="button" className="btn-coin-icon" data-magnetic onClick={onOpenShare} aria-label="Share Trex Wallet website">
            <span>↗</span>
          </button>
        </div>

        <div className="hero-platforms" aria-label="Supported official platforms">
          <span>OFFICIAL ON</span>
          <div className="platform-pills">
            <span title="Telegram Mini App"><TelegramLogo size={16} /> Telegram</span>
            <span title="TON Network"><TonLogo size={16} /> TON</span>
            <span title="iOS via Telegram"><AppleLogo size={16} /> iOS</span>
            <span title="Android via Telegram"><AndroidLogo size={16} /> Android</span>
            <span title="Web Browser"><WebGlobeLogo size={16} /> Web</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
