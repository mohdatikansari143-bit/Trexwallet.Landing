type ReelDemo = {
  title: string
  handle: string
  duration: string
  likes: string
  scene: 'drift' | 'coin' | 'boss' | 'swap' | 'cards' | 'podium'
}

type PostDemo = {
  handle: string
  time: string
  caption: string
  likes: string
  badge: string
  scene: 'wallet' | 'trophy' | 'bracket' | 'puzzle' | 'runner' | 'drop'
}

const REELS: ReelDemo[] = [
  { title: 'Neon Drift Win', handle: '@kai_plays', duration: '0:18', likes: '1.4K', scene: 'drift' },
  { title: 'Coin Flip x10', handle: '@trex_pro', duration: '0:12', likes: '2.8K', scene: 'coin' },
  { title: 'Boss Speedrun', handle: '@mira_gg', duration: '0:24', likes: '940', scene: 'boss' },
  { title: '100 TREX → USDT', handle: '@leo_trades', duration: '0:15', likes: '3.1K', scene: 'swap' },
  { title: 'Card Clutch', handle: '@ace_club', duration: '0:21', likes: '765', scene: 'cards' },
  { title: 'Squad #1 Streak', handle: '@zara_win', duration: '0:19', likes: '1.9K', scene: 'podium' }
]

const POSTS: PostDemo[] = [
  { handle: '@arjun.eth', time: '2m', caption: 'Cashed out 25 USDT straight from Trex!', likes: '418', badge: '+25 USDT', scene: 'wallet' },
  { handle: '@nina.play', time: '14m', caption: 'Top 50 global arcade leaderboard today', likes: '629', badge: 'RANK #12', scene: 'trophy' },
  { handle: '@squad.gg', time: '1h', caption: 'Friday night Trex tournament lobby live', likes: '531', badge: 'LIVE CUP', scene: 'bracket' },
  { handle: '@dev_rex', time: '3h', caption: '5,000 TREX cleared in puzzle rush', likes: '394', badge: '+5K TREX', scene: 'puzzle' },
  { handle: '@sana.io', time: '5h', caption: 'New personal best on Cyber Runner', likes: '812', badge: '98,420 PT', scene: 'runner' },
  { handle: '@trex_hq', time: '6h', caption: 'Weekend coin drop pool is open now', likes: '1.2K', badge: 'AIRDROP', scene: 'drop' }
]

function ReelArt({ scene }: { scene: ReelDemo['scene'] }) {
  return (
    <svg className="demo-art" viewBox="0 0 180 120" aria-hidden="true">
      <defs>
        <linearGradient id={`rg-${scene}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3f5f8" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#8b929c" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#121316" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="180" height="120" rx="12" fill="#14161a" />
      <circle cx="138" cy="28" r="44" fill={`url(#rg-${scene})`} opacity="0.28" />
      {scene === 'drift' && (
        <>
          <path d="M12 104 Q72 60 168 38" stroke="#d9dee6" strokeWidth="3" fill="none" strokeDasharray="8 6" />
          <rect x="52" y="54" width="66" height="26" rx="8" fill="#d9dee6" transform="rotate(-12 85 67)" />
          <circle cx="64" cy="76" r="7" fill="#151515" stroke="#fff" strokeWidth="2" />
          <circle cx="104" cy="68" r="7" fill="#151515" stroke="#fff" strokeWidth="2" />
        </>
      )}
      {scene === 'coin' && (
        <>
          <circle cx="90" cy="58" r="34" fill="url(#rg-coin)" stroke="#f0f2f5" strokeWidth="3" />
          <text x="90" y="69" textAnchor="middle" fill="#111" fontSize="34" fontWeight="900">T</text>
          <path d="M36 96 Q90 12 144 96" stroke="#c7cdd6" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        </>
      )}
      {scene === 'boss' && (
        <>
          <rect x="28" y="18" width="124" height="10" rx="5" fill="#2a2d34" />
          <rect x="30" y="20" width="84" height="6" rx="3" fill="#e2e6ec" />
          <polygon points="90,38 118,84 62,84" fill="#cfd4dc" />
          <circle cx="90" cy="66" r="10" fill="#14161a" />
        </>
      )}
      {scene === 'swap' && (
        <>
          <circle cx="54" cy="60" r="24" fill="#e2e6ec" />
          <text x="54" y="67" textAnchor="middle" fill="#14161a" fontSize="22" fontWeight="900">T</text>
          <path d="M84 60 L102 60 M96 54 L103 60 L96 66" stroke="#f0f2f5" strokeWidth="2.5" fill="none" />
          <circle cx="128" cy="60" r="24" fill="#2d3138" stroke="#d5dae2" strokeWidth="2.5" />
          <text x="128" y="66" textAnchor="middle" fill="#f2f4f7" fontSize="18" fontWeight="800">$</text>
        </>
      )}
      {scene === 'cards' && (
        <>
          <rect x="44" y="28" width="44" height="64" rx="8" fill="#e3e7ed" transform="rotate(-12 66 60)" />
          <rect x="86" y="26" width="44" height="64" rx="8" fill="#282b31" stroke="#d5dae2" strokeWidth="2" transform="rotate(10 108 58)" />
          <text x="108" y="64" textAnchor="middle" fill="#f3f5f8" fontSize="22" fontWeight="800">♠</text>
        </>
      )}
      {scene === 'podium' && (
        <>
          <rect x="34" y="66" width="32" height="38" rx="4" fill="#4f545e" />
          <rect x="74" y="42" width="32" height="62" rx="4" fill="#e2e6ec" />
          <rect x="114" y="74" width="32" height="30" rx="4" fill="#2d3036" />
          <text x="90" y="34" textAnchor="middle" fill="#f2f4f7" fontSize="18" fontWeight="900">#1</text>
        </>
      )}
    </svg>
  )
}

function PostPhoto({ scene, badge }: { scene: PostDemo['scene']; badge: string }) {
  return (
    <div className="post-photo">
      <svg className="demo-art" viewBox="0 0 180 96" aria-hidden="true">
        <defs>
          <linearGradient id={`pg-${scene}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8ecf2" />
            <stop offset="50%" stopColor="#777d87" />
            <stop offset="100%" stopColor="#141519" />
          </linearGradient>
        </defs>
        <rect width="180" height="96" rx="10" fill={`url(#pg-${scene})`} opacity="0.24" />
        {scene === 'wallet' && (
          <>
            <rect x="26" y="20" width="128" height="58" rx="10" fill="#17191d" stroke="#d2d7df" strokeWidth="2" />
            <circle cx="52" cy="49" r="14" fill="#e4e8ee" />
            <text x="52" y="54" textAnchor="middle" fill="#151515" fontSize="15" fontWeight="900">T</text>
            <rect x="76" y="38" width="58" height="8" rx="4" fill="#d8dde5" />
            <rect x="76" y="52" width="36" height="6" rx="3" fill="#7c828c" />
          </>
        )}
        {scene === 'trophy' && (
          <>
            <path d="M68 24 H112 V48 C112 62 102 70 90 70 C78 70 68 62 68 48 Z" fill="#e5e9ef" />
            <rect x="85" y="70" width="10" height="12" fill="#b4bac4" />
            <rect x="72" y="80" width="36" height="6" rx="3" fill="#2a2d33" />
          </>
        )}
        {scene === 'bracket' && (
          <>
            <path d="M26 26 H66 V48 H96 M26 70 H66 V48 M154 26 H114 V48 H96 M154 70 H114 V48" stroke="#d8dde5" strokeWidth="2.5" fill="none" />
            <circle cx="96" cy="48" r="10" fill="#151515" stroke="#fff" strokeWidth="2" />
          </>
        )}
        {scene === 'puzzle' && (
          <>
            <rect x="44" y="16" width="26" height="26" rx="6" fill="#e2e6ec" />
            <rect x="76" y="16" width="26" height="26" rx="6" fill="#5e646e" />
            <rect x="108" y="16" width="26" height="26" rx="6" fill="#1a1c20" />
            <rect x="44" y="48" width="26" height="26" rx="6" fill="#2e3239" />
            <rect x="76" y="48" width="26" height="26" rx="6" fill="#e2e6ec" />
            <rect x="108" y="48" width="26" height="26" rx="6" fill="#9ca2ac" />
          </>
        )}
        {scene === 'runner' && (
          <>
            <path d="M10 78 L46 44 L78 62 L116 28 L170 78 Z" fill="#23262c" />
            <circle cx="116" cy="28" r="8" fill="#eef1f5" />
          </>
        )}
        {scene === 'drop' && (
          <>
            <circle cx="62" cy="44" r="18" fill="#e2e6ec" />
            <circle cx="96" cy="54" r="22" fill="#9ca2ac" stroke="#fff" strokeWidth="2" />
            <circle cx="126" cy="36" r="14" fill="#3a3e46" stroke="#d8dde5" strokeWidth="2" />
          </>
        )}
      </svg>
      <span className="photo-badge">{badge}</span>
    </div>
  )
}

function ReelsPhone() {
  return (
    <div className="phone" data-parallax="-10" aria-hidden="true">
      <div className="screen">
        <div className="feed">
          {[...REELS, ...REELS].map((item, i) => (
            <div className={`card reel-card c${i % 3}`} key={i}>
              <div className="reel-media">
                <ReelArt scene={item.scene} />
                <span className="play-pill">▶ {item.duration}</span>
              </div>
              <div className="card-meta">
                <strong>{item.title}</strong>
                <div className="card-row">
                  <small>{item.handle}</small>
                  <small>♥ {item.likes}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PostsPhone() {
  return (
    <div className="phone" data-parallax="10" aria-hidden="true">
      <div className="screen">
        <div className="feed">
          {[...POSTS, ...POSTS].map((item, i) => (
            <div className={`card post-card c${(i + 1) % 3}`} key={i}>
              <div className="post-head">
                <span className="avatar-dot">{item.handle[1].toUpperCase()}</span>
                <small>{item.handle}</small>
                <small className="post-time">{item.time}</small>
              </div>
              <PostPhoto scene={item.scene} badge={item.badge} />
              <div className="card-meta">
                <p className="post-cap">{item.caption}</p>
                <div className="card-row">
                  <small>✎ Post</small>
                  <small>♥ {item.likes}</small>
                </div>
              </div>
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
        <ReelsPhone />
        <PostsPhone />
      </div>
    </section>
  )
          }
