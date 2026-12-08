import { TG } from './Navbar'

export default function FinalCTA() {
  return (
    <section className="cta">
      <h2 data-split>Your next move starts here.</h2>
      <div className="cta-btns" data-reveal>
        <a className="btn neon" data-magnetic href={TG.app} target="_blank" rel="noreferrer">Join Trex Wallet ↗</a>
        <a className="btn line" data-magnetic href={TG.community} target="_blank" rel="noreferrer">Telegram Community ↗</a>
      </div>
    </section>
  )
}
