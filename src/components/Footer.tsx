import { TG } from './Navbar'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="#about">About</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href={TG.community} target="_blank" rel="noreferrer">Telegram Community</a>
      </div>
      <p>© {new Date().getFullYear()} Trex Wallet. All rights reserved.</p>
    </footer>
  )
}
