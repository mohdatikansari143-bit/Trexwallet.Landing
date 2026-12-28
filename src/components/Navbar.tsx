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
        transition={{ duration: 0.75, delay: 0.15 }}
      >
        <a href="#top" className="brand" aria-label="Trex Wallet home">
          <img
            src={`${import.meta.env.BASE_URL}Coin.png`}
            alt=""
            width={34}
            height={34}
            className="brand-coin"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <span>TREX WALLET</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#trending">Trending</a>
          <a href="#categories">Categories</a>
          <a href="#games">Games</a>
          <a href="#platforms">Platforms</a>
          <button type="button" className="nav-share-link" onClick={onOpenShare}>
            Share
          </button>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="btn-secondary sm hide-sm"
            data-magnetic
            onClick={onOpenShare}
            aria-label="Share website"
          >
            <span>Share ↗</span>
          </button>

          <a className="btn-primary sm" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
            <span>Launch App</span>
          </a>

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
                <a href="#trending" onClick={closeMenu}>02 — Trending Posters</a>
                <a href="#categories" onClick={closeMenu}>03 — Categories</a>
                <a href="#games" onClick={closeMenu}>04 — Games Explorer</a>
                <a href="#platforms" onClick={closeMenu}>05 — Platforms</a>
              </div>
              <div className="drawer-actions">
                <button
                  type="button"
                  className="btn-secondary sm"
                  onClick={() => {
                    closeMenu()
                    onOpenShare()
                  }}
                >
                  <span>Share Website ↗</span>
                </button>
                <a className="btn-primary sm" href={TG.app} target="_blank" rel="noreferrer" onClick={closeMenu}>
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
