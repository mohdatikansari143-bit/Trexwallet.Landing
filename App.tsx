import { useEffect, useState } from "react";

const TELEGRAM_URL = "https://t.me/YOUR_TELEGRAM_BOT"; // Replace with your real Telegram Mini App/bot link.

function ArrowUpRight() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}

function Sparkle() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></svg>;
}

function GameIcon({ type }: { type: string }) {
  if (type === "chess") return <span className="game-symbol">♞</span>;
  if (type === "race") return <span className="game-symbol">⌁</span>;
  if (type === "puzzle") return <span className="game-symbol">▦</span>;
  return <span className="game-symbol">◈</span>;
}

const games = [
  { title: "Strategy", count: "Think ahead", type: "chess", tone: "lime" },
  { title: "Racing", count: "Feel the speed", type: "race", tone: "blue" },
  { title: "Puzzle", count: "Challenge your mind", type: "puzzle", tone: "purple" },
  { title: "Arcade", count: "Play for fun", type: "arcade", tone: "orange" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Trex Wallet home">
          <span className="brand-mark">T</span>
          <span>TREX<span className="brand-light">WALLET</span></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span /><span />
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#games" onClick={closeMenu}>Games</a>
          <a href="#rewards" onClick={closeMenu}>Rewards</a>
          <a href="#community" onClick={closeMenu}>Community</a>
        </nav>

        <a className="nav-cta" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
          Open Trex <ArrowUpRight />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" /> THE NEXT-GEN REWARDS EXPERIENCE</div>
            <h1>Play more.<br /><span>Earn different.</span></h1>
            <p className="hero-description">
              Step into Trex Wallet — your hub for games, digital rewards and a community that keeps moving.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                Launch Trex Wallet <ArrowUpRight />
              </a>
              <a className="button button-ghost" href="#features">Explore features <span className="down-arrow">↓</span></a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>T</span><span>✦</span><span>◈</span></div>
              <div><strong>Your next move starts here.</strong><small>Games · Rewards · Community</small></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Rotating 3D Trex coin illustration">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />
            <div className="coin-shadow" />
            <div className="coin-stage">
              <div className="coin">
                <div className="coin-side" />
                <div className="coin-face coin-front">
                  <div className="coin-inner">
                    <span className="coin-ring" />
                    <span className="coin-letter">T</span>
                    <span className="coin-stars">✦　✧　✦</span>
                    <span className="coin-caption">TREX WALLET</span>
                  </div>
                </div>
                <div className="coin-face coin-back">
                  <div className="coin-inner"><span className="coin-letter">T</span><span className="coin-caption">TREX</span></div>
                </div>
              </div>
            </div>
            <div className="float-card float-card-top"><span className="mini-icon">✦</span><div><small>YOUR REWARDS</small><strong>Keep moving</strong></div></div>
            <div className="float-card float-card-bottom"><span className="status-icon">↗</span><div><small>EXCHANGE RATE</small><strong>100 TREX = 1 USDT</strong></div></div>
            <div className="visual-label">TREX / DIGITAL ASSET <span>•</span> 001</div>
          </div>
          <div className="hero-bottom-line"><span>01 / DISCOVER TREX</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="stats-strip section-wrap reveal" aria-label="Trex Wallet highlights">
          <div className="stat-item"><strong>500<span>+</span></strong><small>GAMES TO EXPLORE</small></div>
          <div className="stat-divider" />
          <div className="stat-item"><strong>100 <span className="stat-word">TREX</span></strong><small>EQUALS 1 USDT</small></div>
          <div className="stat-divider" />
          <div className="stat-item"><strong>1<span> HUB</span></strong><small>GAMES · REWARDS · SOCIAL</small></div>
        </section>

        <section className="feature-section section-wrap" id="features">
          <div className="section-heading reveal">
            <div className="eyebrow"><span className="eyebrow-line" /> BUILT FOR YOUR NEXT MOVE</div>
            <h2>One wallet.<br /><span>More ways to play.</span></h2>
            <p>Everything you need for an engaging digital experience, brought together in one place.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-large reveal">
              <div className="card-topline"><span>01 / PLAY</span><span className="card-arrow"><ArrowUpRight /></span></div>
              <div className="feature-art game-art"><div className="game-orb orb-one">♞</div><div className="game-orb orb-two">✦</div><div className="game-orb orb-three">◈</div><div className="art-grid" /></div>
              <div className="feature-card-copy"><h3>Find your next game.</h3><p>Explore 500+ games across different genres. Pick a challenge and make every session count.</p></div>
            </article>
            <article className="feature-card reveal" id="rewards">
              <div className="card-topline"><span>02 / EARN</span><span className="card-arrow"><ArrowUpRight /></span></div>
              <div className="feature-art reward-art"><div className="reward-coin">T</div><div className="reward-glow" /><span className="reward-plus">+ TREX</span></div>
              <div className="feature-card-copy"><h3>Rewards that add up.</h3><p>Earn Trex Coins through activities and keep track of your rewards.</p></div>
            </article>
            <article className="feature-card reveal">
              <div className="card-topline"><span>03 / CONNECT</span><span className="card-arrow"><ArrowUpRight /></span></div>
              <div className="feature-art social-art"><div className="social-window"><div className="social-top"><i /><i /><i /></div><div className="social-content"><div className="social-avatar">T</div><div className="social-lines"><i /><i /></div><div className="social-image">✦</div><div className="social-actions">♡　↗　⌑</div></div></div></div>
              <div className="feature-card-copy"><h3>Stay in the loop.</h3><p>Discover posts, scroll through content and connect with the Trex community.</p></div>
            </article>
          </div>
        </section>

        <section className="games-section section-wrap" id="games">
          <div className="games-heading reveal">
            <div><div className="eyebrow"><span className="eyebrow-line" /> THE PLAYGROUND</div><h2>Choose your<br /><span>kind of fun.</span></h2></div>
            <p>From quick picks to brain-teasing challenges, there’s always something new to explore.</p>
          </div>
          <div className="games-grid">
            {games.map((game, index) => (
              <article className={`game-card ${game.tone} reveal`} key={game.title}>
                <div className="game-card-index">0{index + 1}</div>
                <div className="game-card-icon"><GameIcon type={game.type} /></div>
                <div><h3>{game.title}</h3><p>{game.count}</p></div>
                <span className="game-card-arrow"><ArrowUpRight /></span>
              </article>
            ))}
          </div>
          <div className="games-note reveal"><span className="pulse-dot" /> 500+ GAMES AND MORE TO DISCOVER</div>
        </section>

        <section className="exchange-section section-wrap reveal">
          <div className="exchange-panel">
            <div className="exchange-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> SIMPLE. CLEAR. TREX.</div>
              <h2>Your coins.<br /><span>Your rewards.</span></h2>
              <p>Trex Coins are the in-app reward unit. Understand the conversion at a glance.</p>
              <a className="text-link" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Explore Trex Wallet <ArrowUpRight /></a>
            </div>
            <div className="conversion">
              <div className="conversion-coin">T</div>
              <div className="conversion-equals">=</div>
              <div className="conversion-value"><strong>1</strong><span>USDT</span></div>
              <div className="conversion-caption">100 TREX COINS</div>
              <div className="conversion-footnote">Displayed conversion rate</div>
            </div>
          </div>
        </section>

        <section className="community-section section-wrap reveal" id="community">
          <div className="community-orb"><Sparkle /></div>
          <div className="eyebrow"><span className="pulse-dot" /> YOUR NEXT MOVE IS ONE TAP AWAY</div>
          <h2>Ready to enter<br /><span>the Trex universe?</span></h2>
          <p>Open Trex Wallet on Telegram and explore games, rewards and community features.</p>
          <a className="button button-primary button-large" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Join Trex Wallet <ArrowUpRight /></a>
          <div className="community-caption">PLAY • EARN • EXPLORE</div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">T</span><span>TREX<span className="brand-light">WALLET</span></span></a>
        <span className="footer-copy">© {new Date().getFullYear()} Trex Wallet. All rights reserved.</span>
        <div className="footer-links"><a href="#features">About</a><a href="#community">Community</a><a href={TELEGRAM_URL} target="_blank" rel="noreferrer">Telegram <ArrowUpRight /></a></div>
      </footer>
    </div>
  );
}

export default App;
