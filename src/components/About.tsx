export default function About() {
  return (
    <section className="about" id="about">
      <p className="eyebrow" data-reveal>01 — WHAT IS TREX</p>
      <h2 data-split>Built dark. Built instant.</h2>
      <div className="about-grid">
        <div className="about-copy">
          <p className="lead" data-reveal>
            Trex Wallet brings a full-scale gaming arcade directly inside Telegram—no app store delays, no heavy installs. Pick a category, launch in one tap, and climb global boards.
          </p>
          <div className="pillars" data-reveal>
            <div className="pillar-card">
              <strong>01 / Instant Launch</strong>
              <p>Play full 60FPS HTML5 &amp; WebGL games right inside your Telegram chat.</p>
            </div>
            <div className="pillar-card">
              <strong>02 / Six Core Genres</strong>
              <p>Switch seamlessly between Action, Racing, Arcade, Puzzle, Strategy &amp; Cards.</p>
            </div>
            <div className="pillar-card">
              <strong>03 / Cross-Platform Sync</strong>
              <p>Carry your Trex profile and high scores across iOS, Android, and Desktop.</p>
            </div>
          </div>
        </div>
        <div className="about-words" aria-hidden="true">
          <span data-parallax="-10">WALLET</span>
          <span className="out" data-parallax="8">ARCADE</span>
          <span data-parallax="-6">ARENA</span>
        </div>
      </div>
    </section>
  )
}
