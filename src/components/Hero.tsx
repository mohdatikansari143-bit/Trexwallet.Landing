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
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-coin">
        <div className="coin-halo" aria-hidden="true" />
        <Coin3D onReady={onReady} scrollProgress={scrollProgress} />
      </div>

      <motion.div
        className="hero-content"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="hero-pill">TREX WALLET • DARK 3D TELEGRAM ARCADE</p>

        <h1 className="hero-3lines">
          <span>PLAY 500+ GAMES.</span>
          <span className="silver-line">EARN TREX COINS.</span>
          <span>ALL IN ONE HUB.</span>
        </h1>

        <p className="lead hero-sub">
          Zero downloads. Instant 60FPS WebGL &amp; HTML5 arcade across 12 genres, vertical game decks, and global leaderboards directly inside Telegram.
        </p>

        <div className="hero-stats" aria-label="Arcade highlights">
          <div className="hero-stat">
            <strong>500+</strong>
            <span>Instant Games</span>
          </div>
          <div className="hero-stat">
            <strong>12</strong>
            <span>Core Genres</span>
          </div>
          <div className="hero-stat">
            <strong>60FPS</strong>
            <span>WebGL Engine</span>
          </div>
          <div className="hero-stat">
            <strong>0 MB</strong>
            <span>App Installs</span>
          </div>
        </div>

        <div className="hero-actions">
          <a className="btn-primary" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
            <span>Launch Trex Wallet ↗</span>
          </a>
          <a className="btn-secondary" data-magnetic href="#games">
            <span>Explore Games</span>
          </a>
          <button
            type="button"
            className="btn-icon"
            data-magnetic
            onClick={onOpenShare}
            aria-label="Share Trex Wallet website"
          >
            <span>↗</span>
          </button>
        </div>

        <div className="hero-platforms" aria-label="Official platforms and engines">
          <span>SUPPORTED ECOSYSTEM</span>
          <div className="platform-pills">
            <span><TelegramLogo size={14} /> Telegram</span>
            <span><SteamLogo size={14} /> Steam</span>
            <span><PlayStationLogo size={14} /> PlayStation</span>
            <span><XboxLogo size={14} /> Xbox</span>
            <span><TonLogo size={14} /> TON</span>
            <span><AppleLogo size={14} /> iOS</span>
            <span><AndroidLogo size={14} /> Android</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
