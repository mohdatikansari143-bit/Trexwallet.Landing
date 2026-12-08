import { motion } from 'framer-motion'

// Replace with your real Telegram links.
export const TG = {
  app: 'https://t.me/TrexWallet',
  community: 'https://t.me/TrexWalletCommunity'
}

export default function Navbar() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.3 }}
    >
      <a href="#top" className="brand" aria-label="Trex Wallet home">
        <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width={36} height={36} />
        <span>TREX WALLET</span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        <a href="#about">About</a>
        <a href="#games">Games</a>
        <a href="#earn">Earn</a>
        <a href="#social">Social</a>
      </nav>
      <a className="btn neon sm" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
        Launch
      </a>
    </motion.header>
  )
}
