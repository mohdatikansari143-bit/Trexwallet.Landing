import type { MutableRefObject } from 'react'
import { motion } from 'framer-motion'
import Coin3D from './Coin3D'
import {
  AndroidLogo,
  AppleLogo,
  PlayStationLogo,
  SteamLogo,
  TG,
  TelegramLogo,
  TonLogo,
  XboxLogo
} from './FinalCTA'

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
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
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

        <div className="hero-platforms" aria-label="Official platforms and engines">
          <span>SUPPORTED ON</span>
          <div className="platform-pills">
            <span><TelegramLogo size={15} /> Telegram</span>
            <span><SteamLogo size={15} /> Steam</span>
            <span><PlayStationLogo size={15} /> PlayStation</span>
            <span><XboxLogo size={15} /> Xbox</span>
            <span><TonLogo size={15} /> TON</span>
            <span><AppleLogo size={15} /> iOS</span>
            <span><AndroidLogo size={15} /> Android</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
