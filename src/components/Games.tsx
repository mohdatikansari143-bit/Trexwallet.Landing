import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Game = { title: string; category: string; description: string; image: string; status: string }

// Official Steam library artwork for the named games (full-colour original key art).
const GAMES: Game[] = [
  {
    title: 'PUBG: BATTLEGROUNDS', category: 'ACTION',
    description: 'Drop in, gear up and fight to be the last squad standing.',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/library_600x900_2x.jpg', status: 'BATTLE ROYALE'
  },
  {
    title: 'APEX LEGENDS', category: 'ACTION',
    description: 'Choose your Legend and compete in a fast-paced squad arena.',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/library_600x900_2x.jpg', status: 'SQUAD ACTION'
  },
  {
    title: 'DOTA 2', category: 'STRATEGY',
    description: 'Build a strategy, master your hero and play as a team.',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900_2x.jpg', status: 'STRATEGY'
  },
  {
    title: 'COUNTER-STRIKE 2', category: 'COMPETITIVE',
    description: 'Precision, teamwork and tactical competitive play.',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900_2x.jpg', status: 'COMPETITIVE'
  },
]
const FILTERS = ['ALL', 'ACTION', 'STRATEGY', 'COMPETITIVE']

export default function Games() {
  const [active, setActive] = useState('ALL')
  const games = useMemo(() => active === 'ALL' ? GAMES : GAMES.filter(game => game.category === active), [active])

  return (
    <section className="games" id="games">
      <div className="section-topline"><p className="eyebrow">02 / THE ARCADE</p><span className="section-index">FEATURED GAME ARTWORK</span></div>
      <div className="games-heading">
        <div><p className="section-kicker">DISCOVER THE GAME WORLD</p><h2 data-split>PLAY<br /><span className="type-outline">YOUR WAY.</span></h2></div>
        <p className="games-intro">A showcase of iconic gaming worlds, competitive experiences and the artwork that brings every title to life.</p>
      </div>
      <div className="game-filters" role="group" aria-label="Filter games">
        {FILTERS.map(filter => <button key={filter} className={`game-filter ${active === filter ? 'is-active' : ''}`} onClick={() => setActive(filter)}>{filter}</button>)}
      </div>
      <motion.div layout className="game-grid">
        <AnimatePresence mode="popLayout">
          {games.map((game, index) => (
            <motion.article className="game-card" key={game.title} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: .3, delay: index * .04 }}>
              <div className="game-poster">
                <img src={game.image} alt={`${game.title} official game artwork`} loading="lazy" />
                <span className="poster-number">0{GAMES.indexOf(game) + 1}</span>
                <span className="poster-category">{game.status}</span>
              </div>
              <div className="game-card-copy"><div><h3>{game.title}</h3><p>{game.description}</p></div><span className="game-arrow" aria-hidden="true">↗</span></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="section-footnote">FEATURED GAME ARTWORK. GAME OWNERSHIP AND AVAILABILITY ARE SUBJECT TO EACH PUBLISHER.</p>
    </section>
  )
}
