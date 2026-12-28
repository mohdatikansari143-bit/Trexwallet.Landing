import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TG } from './FinalCTA'

type GameCategory = 'ALL' | 'ACTION' | 'RACING' | 'ARCADE' | 'PUZZLE' | 'STRATEGY'

interface GameItem {
  id: string
  title: string
  category: Exclude<GameCategory, 'ALL'>
  players: string
  rating: string
  mode: string
  accent: string
  description: string
  highlights: string[]
}

const CATEGORIES: GameCategory[] = ['ALL', 'ACTION', 'RACING', 'ARCADE', 'PUZZLE', 'STRATEGY']

const GAMES_DATA: GameItem[] = [
  {
    id: 'neon-runner',
    title: 'Cyber Dash 3D',
    category: 'ACTION',
    players: '42.8K live',
    rating: '4.9 ★',
    mode: 'Endless Runner',
    accent: 'linear-gradient(135deg, #1b2436 0%, #090c12 100%)',
    description: 'High-speed 3D obstacle dodging across dark chrome skylines with instant TREX coin multipliers.',
    highlights: ['60FPS WebGL Engine', 'Daily Sprint Tournaments', 'Instant Score Sync']
  },
  {
    id: 'apex-drift',
    title: 'Apex Night Drift',
    category: 'RACING',
    players: '29.4K live',
    rating: '4.8 ★',
    mode: 'Time Trial',
    accent: 'linear-gradient(135deg, #252036 0%, #090a10 100%)',
    description: 'Precision street drifting on wet obsidian circuits. Beat global ghost laps to climb weekly ranks.',
    highlights: ['Real-time Ghost Racing', 'Custom Titanium Cars', 'Cross-Platform Leaderboard']
  },
  {
    id: 'obsidian-arena',
    title: 'Obsidian Strike',
    category: 'ACTION',
    players: '38.1K live',
    rating: '4.9 ★',
    mode: 'PvP Arena',
    accent: 'linear-gradient(135deg, #1e282e 0%, #080b0e 100%)',
    description: 'Fast 90-second tactical arena battles built for one-thumb mobile play inside Telegram.',
    highlights: ['Zero Lag Matchmaking', 'Squad Lobbies', 'Ranked Seasons']
  },
  {
    id: 'quantum-blocks',
    title: 'Quantum Matrix',
    category: 'PUZZLE',
    players: '19.7K live',
    rating: '4.7 ★',
    mode: 'Logic Blitz',
    accent: 'linear-gradient(135deg, #23262f 0%, #0a0b0f 100%)',
    description: 'Minimalist spatial logic puzzles with escalating combo chains and rapid 2-minute rounds.',
    highlights: ['Adaptive Difficulty', 'Brain Streak Bonuses', 'Offline Practice Mode']
  },
  {
    id: 'hyper-breaker',
    title: 'Hyper Orbit',
    category: 'ARCADE',
    players: '24.3K live',
    rating: '4.8 ★',
    mode: 'Classic Reimagined',
    accent: 'linear-gradient(135deg, #292c34 0%, #0b0c10 100%)',
    description: '360-degree kinetic arcade deflection with metallic physics and boss wave encounters.',
    highlights: ['Haptic Feedback Ready', 'Combo Multiplier Orbs', 'Instant Replay']
  },
  {
    id: 'command-zero',
    title: 'Command Zero',
    category: 'STRATEGY',
    players: '16.5K live',
    rating: '4.9 ★',
    mode: 'Turn Tactical',
    accent: 'linear-gradient(135deg, #1c222b 0%, #07080c 100%)',
    description: 'Outsmart rivals on hexagonal tactical grids and capture energy nodes before the clock runs out.',
    highlights: ['1v1 Ranked Duels', 'Replay Analysis', 'Clan Wars Ready']
  }
]

export default function Games() {
  const [activeCategory, setActiveCategory] = useState<GameCategory>('ALL')
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null)

  const filteredGames =
    activeCategory === 'ALL'
      ? GAMES_DATA
      : GAMES_DATA.filter((g) => g.category === activeCategory)

  const handleTiltMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`
  }

  const handleTiltLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = ''
  }

  return (
    <section className="games" id="games">
      <div className="games-top">
        <div>
          <p className="eyebrow" data-reveal>02 — PLAY INSTANTLY</p>
          <h2 data-split>500+ Instant Games.</h2>
        </div>
        <div className="big-num" aria-hidden="true">500+</div>
      </div>

      <div className="cat-tabs" role="tablist" aria-label="Game categories">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              className={`cat-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {isActive && (
                <motion.span
                  layoutId="cat-pill"
                  className="cat-tab-bg"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="cat-tab-label">{cat}</span>
            </button>
          )
        })}
      </div>

      <div className="games-grid">
        {filteredGames.map((game) => (
          <article
            key={game.id}
            className="game-card"
            onPointerMove={handleTiltMove}
            onPointerLeave={handleTiltLeave}
            onClick={() => setSelectedGame(game)}
          >
            <div className="game-cover-wrap" style={{ background: game.accent }}>
              <div className="game-3d-emblem" aria-hidden="true">
                <span>{game.title.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className="game-cover-scrim" />
              <span className="game-badge">{game.category}</span>
              <span className="game-rating">{game.rating}</span>
              <span className="game-brand-pill">{game.mode}</span>
            </div>

            <div className="game-card-body">
              <div className="game-meta-row">
                <span className="live-dot" />
                <span>{game.players}</span>
                <span className="game-mode">60FPS WebGL</span>
              </div>
              <h3>{game.title}</h3>
              <p>{game.description}</p>

              <div className="game-card-foot">
                <a
                  href={TG.app}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Play Now ↗</span>
                </a>
                <button
                  type="button"
                  className="btn-secondary sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedGame(game)
                  }}
                >
                  <span>Details</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>ACTION • RACING • ARCADE • PUZZLE • STRATEGY • TOURNAMENTS •</span>
          <span>ACTION • RACING • ARCADE • PUZZLE • STRATEGY • TOURNAMENTS •</span>
        </div>
      </div>

      <AnimatePresence>
        {selectedGame && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              className="modal-card"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="game-modal-media" style={{ background: selectedGame.accent }}>
                <div className="game-3d-emblem large">
                  <span>{selectedGame.title.slice(0, 2).toUpperCase()}</span>
                </div>
                <button
                  type="button"
                  className="btn-icon modal-close-abs"
                  onClick={() => setSelectedGame(null)}
                  aria-label="Close game preview"
                >
                  <span>✕</span>
                </button>
              </div>
              <div className="game-modal-body">
                <div className="game-meta-row">
                  <span className="game-badge static">{selectedGame.category}</span>
                  <span className="game-brand-pill static">{selectedGame.mode}</span>
                  <span className="game-mode">{selectedGame.rating}</span>
                </div>
                <h3>{selectedGame.title}</h3>
                <p>{selectedGame.description}</p>
                <ul className="game-highlights">
                  {selectedGame.highlights.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <div className="game-modal-actions">
                  <a className="btn-primary" href={TG.app} target="_blank" rel="noreferrer">
                    <span>Launch in Telegram ↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
