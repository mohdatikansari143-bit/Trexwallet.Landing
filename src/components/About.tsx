export default function About() {
  return (
    <section className="about" id="about">
      <p className="eyebrow" data-reveal>01 — WHAT IS TREX</p>
      <h2 data-split>Built dark. Built instant.</h2>
      <div className="about-grid">
        <div className="about-copy">
          <p className="lead" data-reveal>
            Trex Wallet brings a full-scale gaming arcade directly inside Telegram—no app store delays, no heavy installs. Swipe through vertical poster decks, launch in one tap, and climb global boards.
          </p>
          <div className="pillars" data-reveal>
            <div className="pillar-card">
              <strong>01 / Instant Browser &amp; Telegram Launch</strong>
              <p>Play full 60FPS HTML5 &amp; WebGL titles directly inside Telegram or on the web with zero storage footprint.</p>
            </div>
            <div className="pillar-card">
              <strong>02 / 12 Curated Game Categories</strong>
              <p>Jump between Endless, Racing, Sports, Shooter, Survival, Board, Stick man, Fighting, Puzzle, Strategy, and Casual.</p>
            </div>
            <div className="pillar-card">
              <strong>03 / Swipeable Decks &amp; Top Rankings</strong>
              <p>Discover hits faster with ranked Top 9 spotlights, stacked genre decks, and under-2-minute Quick Play picks.</p>
            </div>
            <div className="pillar-card">
              <strong>04 / Cross-Platform Profile Sync</strong>
              <p>Carry your Trex coins, achievements, and high scores seamlessly across iOS, Android, and Desktop.</p>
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
