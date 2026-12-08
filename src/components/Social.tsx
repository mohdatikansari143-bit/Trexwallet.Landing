const ITEMS = ['Reel', 'Post', 'Reel', 'Post', 'Reel', 'Post']

function Phone({ label, shift }: { label: string; shift: string }) {
  return (
    <div className="phone" data-parallax={shift} aria-hidden="true">
      <div className="screen">
        <div className="feed">
          {[...ITEMS, ...ITEMS].map((t, i) => (
            <div className={`card c${i % 3}`} key={i}>
              <span>{t === 'Reel' ? '▶' : '✎'} {label}</span>
              <small>♥ {(i % 6) * 137 + 120}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Social() {
  return (
    <section className="social" id="social">
      <p className="eyebrow" data-reveal>04 — SOCIAL</p>
      <h2 data-split>Reels. Posts. Your people.</h2>
      <p className="lead" data-reveal>Share clips, drop posts and build a community right next to your balance. Playing is better with friends.</p>
      <div className="phones">
        <Phone label="Reels" shift="-10" />
        <Phone label="Posts" shift="10" />
      </div>
    </section>
  )
}
