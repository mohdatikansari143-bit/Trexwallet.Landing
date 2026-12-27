import { useState } from 'react'
import { motion } from 'framer-motion'

export const TG = {
  app: 'https://t.me/Trexwalletcombot',
  community: 'https://t.me/TrexwalletCoin'
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <motion.header className="nav" initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.3 }}>
      <a href="#top" className="brand" aria-label="Trex Wallet home" onClick={closeMenu}>
        <img src={`${import.meta.env.BASE_URL}Coin.png`} alt="" width={36} height={36} className="brand-coin" onError={(e) => { e.currentTarget.src = `${import.meta.env.BASE_URL}logo.svg` }} />
        <span>TREX WALLET</span>
      </a>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
        <a href="#about" onClick={closeMenu}>About</a><a href="#games" onClick={closeMenu}>Games</a><a href="#earn" onClick={closeMenu}>Earn</a><a href="#social" onClick={closeMenu}>Social</a>
      </nav>
      <a className="btn neon sm" href={TG.app} target="_blank" rel="noreferrer">Launch ↗</a>
      <button className="nav-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span/><span/><span/></button>
    </motion.header>
  )
}
