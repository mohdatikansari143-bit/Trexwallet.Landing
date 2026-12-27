import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const TG = {
  app: 'https://t.me/Trexwalletcombot',
  community: 'https://t.me/TrexwalletCoin'
}

const MENU = [
  { label: 'Service', href: '#about', number: '01' },
  { label: 'Games', href: '#games', number: '02' },
  { label: 'Social media post', href: '#social', number: '03' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <motion.header
      className="nav"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <a href="#top" className="brand" aria-label="Trex Wallet home" onClick={closeMenu}>
        <img
          src={`${import.meta.env.BASE_URL}Coin.png`}
          alt=""
          width={38}
          height={38}
          className="brand-coin"
          onError={(e) => { e.currentTarget.src = `${import.meta.env.BASE_URL}logo.svg` }}
        />
        <span>TREX <b>WALLET</b></span>
      </a>

      <a className="nav-launch" href={TG.app} target="_blank" rel="noreferrer">
        LAUNCH APP <span aria-hidden="true">↗</span>
      </a>

      <button
        className={`menu-toggle ${open ? 'is-open' : ''}`}
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="trex-navigation"
        onClick={() => setOpen(value => !value)}
      >
        <span /><span /><span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="trex-navigation"
            className="nav-menu"
            aria-label="Main navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <span className="nav-menu-label">EXPLORE TREX</span>
            {MENU.map(item => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                <span className="nav-menu-number">{item.number}</span>
                <span>{item.label}</span>
                <span className="nav-menu-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
            <a className="nav-menu-launch" href={TG.app} target="_blank" rel="noreferrer" onClick={closeMenu}>
              OPEN TREX WALLET <span aria-hidden="true">↗</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
