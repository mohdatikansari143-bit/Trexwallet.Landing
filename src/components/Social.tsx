import { useState } from 'react'

const BASE = import.meta.env.BASE_URL
const REELS = [
  { title: 'TREX gameplay', handle: 'TREX COMMUNITY', src: `${BASE}media/trex-reel-01.mp4`, poster: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85' },
  { title: 'Arcade highlights', handle: 'TREX COMMUNITY', src: `${BASE}media/trex-reel-02.mp4`, poster: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85' },
  { title: 'Player moments', handle: 'TREX COMMUNITY', src: `${BASE}media/trex-reel-03.mp4`, poster: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=85' },
]
const POSTS = [
  { title: 'PLAY TOGETHER', text: 'Share your best moments, discover new games and connect with other players.', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1100&q=85', tag: 'COMMUNITY' },
  { title: 'SHOW YOUR SKILLS', text: 'Turn a great run, a close finish or a new personal best into a moment worth sharing.', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1100&q=85', tag: 'PLAYER STORIES' },
  { title: 'STAY IN THE LOOP', text: 'Follow updates, activities and highlights from across the TREX community.', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85', tag: 'UPDATES' },
]

export default function Social() {
  const [activeReel, setActiveReel] = useState(0)
  const reel = REELS[activeReel]
  return (
    <section className="social" id="social">
      <div className="section-topline"><p className="eyebrow">04 / THE COMMUNITY</p><span className="section-index">REELS · POSTS · PEOPLE</span></div>
      <div className="social-heading"><div><p className="section-kicker">MORE THAN JUST A WALLET</p><h2 data-split>THE FEED<br /><span className="type-outline">IS YOURS.</span></h2></div><p className="social-lead">A space for game clips, player stories and community updates. Watch highlights and discover what other players are sharing.</p></div>
      <div className="social-feature">
        <div className="reel-stage">
          <div className="reel-video-wrap">
            <video key={reel.src} className="production-reel" controls playsInline preload="metadata" poster={reel.poster}>
              <source src={reel.src} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
            <span className="reel-label">VIDEO / {String(activeReel + 1).padStart(2, '0')}</span>
          </div>
          <div className="reel-info"><div><span className="section-kicker">{reel.handle}</span><h3>{reel.title}</h3></div><div className="reel-switcher" aria-label="Select reel">{REELS.map((item, index) => <button key={item.src} className={activeReel === index ? 'selected' : ''} onClick={() => setActiveReel(index)} aria-label={`Play reel ${index + 1}`}>{String(index + 1).padStart(2, '0')}</button>)}</div></div>
        </div>
        <aside className="reel-side-note"><span className="side-note-index">01 — WATCH</span><p>Short-form videos from the TREX gaming community.</p><span className="side-note-line" /></aside>
      </div>
      <div className="posts-header"><div><p className="section-kicker">FROM THE COMMUNITY</p><h3>POSTS &amp; STORIES</h3></div><span className="section-index">02 — DISCOVER</span></div>
      <div className="community-grid">
        {POSTS.map((post, index) => <article className="community-post" key={post.title}><div className="community-image"><img src={post.image} alt={post.title} loading="lazy" /><span>{post.tag}</span></div><div className="community-copy"><span className="post-index">0{index + 1}</span><div><h4>{post.title}</h4><p>{post.text}</p></div></div></article>)}
      </div>
      <p className="social-note">To publish your own content, use the posting features available in the TREX app.</p>
    </section>
  )
}
