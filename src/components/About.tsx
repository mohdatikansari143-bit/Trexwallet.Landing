export default function About() {
  return (
    <section className="about" id="about">
      <p className="eyebrow" data-reveal>01 — WHAT IS TREX</p>
      <h2 data-split>One wallet. Endless play.</h2>
      <div className="about-grid">
        <p className="lead" data-reveal>
          Trex Wallet lives inside Telegram. Play games, finish tasks, share reels and posts — every move drops Trex Coins straight into your wallet.
        </p>
        <div className="about-words" aria-hidden="true">
          <span data-parallax="-12">WALLET</span>
          <span className="out" data-parallax="8">ARCADE</span>
          <span data-parallax="-6">SOCIAL</span>
        </div>
      </div>
    </section>
  )
}
