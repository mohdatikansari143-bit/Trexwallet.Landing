import { DiscordLogo, InstagramLogo, TG, TelegramLogo, XLogo, YouTubeLogo } from './FinalCTA'

export default function Footer({ onOpenShare }: { onOpenShare: () => void }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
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
        </div>

        <div className="footer-socials" aria-label="Official channels">
          <a href={TG.community} target="_blank" rel="noreferrer" aria-label="Telegram"><TelegramLogo size={18} /></a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><XLogo size={17} /></a>
          <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord"><DiscordLogo size={18} /></a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><YouTubeLogo size={18} /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramLogo size={17} /></a>
        </div>
      </div>

      <div className="footer-links">
        <a href="#about">About</a>
        <a href="#trending">Trending</a>
        <a href="#categories">Categories</a>
        <a href="#games">Games</a>
        <a href="#platforms">Platforms</a>
        <button type="button" className="footer-btn-link" onClick={onOpenShare}>Share Website</button>
        <a href={TG.community} target="_blank" rel="noreferrer">Telegram Community</a>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} Trex Wallet. All rights reserved.</p>
    </footer>
  )
}
