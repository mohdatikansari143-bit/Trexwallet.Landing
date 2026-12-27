import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DiscordLogo, TG, TelegramLogo, XLogo, YouTubeLogo } from './FinalCTA'

export { TG }

export default function Navbar({ onOpenShare }: { onOpenShare: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.2 }}
      >
        <a href="#top" className="brand" aria-label="Trex Wallet home">
          <img
            src={`${import.meta.env.BASE_URL}Coin.png`}
            alt=""
            width={38}
            height={38}
            className="brand-coin"
            onError={(e) => {
              e.currentTarget.src = `${import.meta.env.BASE_URL}logo.svg`
            }}
          />
          <span>TREX WALLET</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#games">Games</a>
          <a href="#platforms">Platforms</a>
          <button type="button" className="nav-share-link" onClick={onOpenShare}>
            Share
          </button>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="btn-coin sm hide-sm"
            data-magnetic
            onClick={onOpenShare}
            aria-label="Share website"
          >
            <span>Share ↗</span>
          </button>

          <a className="btn-coin btn-coin--silver sm" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
            <span>Launch</span>
          </a>

          {/* 3-line top menu */}
          <button
            type="button"
            className={`menu-lines ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
          >
            <motion.aside
              className="nav-drawer"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-links">
                <a href="#top" onClick={closeMenu}>00 — Home</a>
                <a href="#about" onClick={closeMenu}>01 — Ecosystem</a>
                <a href="#games" onClick={closeMenu}>02 — 500+ Games</a>
                <a href="#platforms" onClick={closeMenu}>03 — Official Platforms</a>
              </div>
              <div className="drawer-actions">
                <button
                  type="button"
                  className="btn-coin sm"
                  onClick={() => {
                    closeMenu()
                    onOpenShare()
                  }}
                >
                  <span>Share Website ↗</span>
                </button>
                <a className="btn-coin btn-coin--silver sm" href={TG.app} target="_blank" rel="noreferrer" onClick={closeMenu}>
                  <span>Open Telegram App</span>
                </a>
              </div>
              <div className="drawer-socials">
                <a href={TG.community} target="_blank" rel="noreferrer" aria-label="Telegram"><TelegramLogo /></a>
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><XLogo /></a>
                <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord"><DiscordLogo /></a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><YouTubeLogo /></a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
