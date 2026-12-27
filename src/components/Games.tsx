import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Game = { title: string; category: string; description: string; image: string; status: string }

const GAMES: Game[] = [
  { title: 'Neon Rivals', category: 'ACTION', description: 'Fast rounds. Precision moves. Beat the leaderboard.', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85', status: 'ACTION' },
  { title: 'Drift District', category: 'RACING', description: 'Take the perfect line and own every corner.', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85', status: 'RACING' },
  { title: 'The Last Move', category: 'STRATEGY', description: 'Read the board. Think ahead. Make it count.', image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=1200&q=85', status: 'STRATEGY' },
  { title: 'Pixel Breaker', category: 'ARCADE', description: 'A fresh challenge built for quick sessions.', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85', status: 'ARCADE' },
]
const FILTERS = ['ALL', 'ACTION', 'RACING', 'STRATEGY', 'ARCADE']

export default function Games() {
  const [active, setActive] = useState('ALL')
  const games = useMemo(() => active === 'ALL' ? GAMES : GAMES.filter(game => game.category === active), [active])

  return (
    <section className="games" id="games">
      <div className="section-topline"><p className="eyebrow">02 / THE ARCADE</p><span className="section-index">GAME COLLECTION</span></div>
      <div className="games-heading">
        <div><p className="section-kicker">FIND YOUR NEXT CHALLENGE</p><h2 data-split>PLAY<br /><span className="type-outline">YOUR WAY.</span></h2></div>
        <p className="games-intro">A growing collection of quick-play experiences, competitive challenges and skill-based games — all in one place.</p>
      </div>
      <div className="game-filters" role="group" aria-label="Filter games">
        {FILTERS.map(filter => <button key={filter} className={`game-filter ${active === filter ? 'is-active' : ''}`} onClick={() => setActive(filter)}>{filter}</button>)}
      </div>
      <motion.div layout className="game-grid">
        <AnimatePresence mode="popLayout">
          {games.map((game, index) => (
            <motion.article className="game-card" key={game.title} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: .3, delay: index * .04 }}>
              <div className="game-poster"><img src={game.image} alt={`${game.title} game artwork`} loading="lazy" /><span className="poster-number">0{GAMES.indexOf(game) + 1}</span><span className="poster-category">{game.status}</span></div>
              <div className="game-card-copy"><div><h3>{game.title}</h3><p>{game.description}</p></div><span className="game-arrow" aria-hidden="true">↗</span></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="section-footnote">GAME AVAILABILITY AND FEATURES MAY VARY WITHIN THE TREX APP.</p>
    </section>
  )
}
