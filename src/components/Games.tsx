import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Game = {
  title: string
  category: string
  detail: string
  wiki: string
  steamImage?: string
}

const TREX_APP_URL = 'https://t.me/Trexwalletcombot'

// Game artwork is loaded from each game's Wikipedia page image where available.
// Steam library artwork is used as a fallback for titles that have a Steam release.
const GAMES: Game[] = [
  { title: 'Minecraft', category: 'ADVENTURE', detail: 'BUILD · EXPLORE · SURVIVE', wiki: 'Minecraft' },
  { title: 'Subway Surfers', category: 'ARCADE', detail: 'ENDLESS RUNNER', wiki: 'Subway_Surfers' },
  { title: 'Shadow Fight 2', category: 'ACTION', detail: 'FIGHTING · RPG', wiki: 'Shadow_Fight_2', steamImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/274190/library_600x900_2x.jpg' },
  { title: 'Squid Game', category: 'ACTION', detail: 'SURVIVAL · CHALLENGE', wiki: 'Squid_Game' },
  { title: 'Temple Run', category: 'ARCADE', detail: 'ENDLESS RUNNER', wiki: 'Temple_Run' },
  { title: 'Granny', category: 'HORROR', detail: 'STEALTH · SURVIVAL', wiki: 'Granny_(video_game)', steamImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/962400/library_600x900_2x.jpg' },
  { title: 'Bloxd.io', category: 'CASUAL', detail: 'BLOCKS · MULTIPLAYER', wiki: 'Bloxd.io' },
  { title: 'Hollow Knight', category: 'ADVENTURE', detail: 'METROIDVANIA · INDIE', wiki: 'Hollow_Knight', steamImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/367520/library_600x900_2x.jpg' },
]

const FILTERS = ['ALL', 'ACTION', 'ADVENTURE', 'ARCADE', 'HORROR', 'CASUAL']

type Artwork = { source: string; image?: string }

export default function Games() {
  const [active, setActive] = useState('ALL')
  const [artwork, setArtwork] = useState<Record<string, Artwork>>({})

  useEffect(() => {
    let cancelled = false

    async function loadArtwork() {
      const entries = await Promise.all(GAMES.map(async (game) => {
        try {
          const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(game.wiki)}`)
          if (!response.ok) throw new Error('Artwork unavailable')
          const data = await response.json()
          const image = data.thumbnail?.source || data.originalimage?.source || game.steamImage
          return [game.title, { source: 'wikipedia', image }] as const
        } catch {
          return [game.title, { source: 'fallback', image: game.steamImage }] as const
        }
      }))
      if (!cancelled) setArtwork(Object.fromEntries(entries))
    }

    loadArtwork()
    return () => { cancelled = true }
  }, [])

  const visibleGames = useMemo(
    () => active === 'ALL' ? GAMES : GAMES.filter((game) => game.category === active),
    [active],
  )

  return (
    <section className="games" id="games">
      <div className="games-topline">
        <p className="eyebrow">02 / THE ARCADE</p>
        <span className="games-topline-note">A HANDPICKED GAME COLLECTION</span>
      </div>

      <div className="games-heading">
        <div>
          <p className="games-kicker">FIND YOUR NEXT PLAY</p>
          <h2>PLAY YOUR<br /><span>FAVOURITE.</span></h2>
        </div>
        <p className="games-intro">From quick arcade runs to immersive adventures — explore popular gaming worlds, all from one place.</p>
      </div>

      <div className="games-filters" role="group" aria-label="Filter games by category">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`games-filter ${active === filter ? 'is-active' : ''}`}
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="games-grid">
        <AnimatePresence mode="popLayout">
          {visibleGames.map((game, index) => {
            const image = artwork[game.title]?.image || game.steamImage
            return (
              <motion.a
                layout
                key={game.title}
                className="games-card"
                href={TREX_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open TREX Wallet to play ${game.title}`}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.28, delay: index * 0.035 }}
              >
                <div className="games-poster">
                  {image ? (
                    <img src={image} alt={`${game.title} game artwork`} loading="lazy" onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }} />
                  ) : null}
                  <div className="games-poster-fallback" aria-hidden="true">
                    <span>{game.title}</span>
                    <small>{game.category}</small>
                  </div>
                  <span className="games-poster-tag">{game.category}</span>
                  <span className="games-poster-open" aria-hidden="true">↗</span>
                </div>
                <div className="games-card-info">
                  <div>
                    <h3>{game.title}</h3>
                    <p>{game.detail}</p>
                  </div>
                  <span className="games-card-arrow" aria-hidden="true">↗</span>
                </div>
              </motion.a>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <div className="games-bottomline">
        <span>08 SELECTED TITLES</span>
        <a href={TREX_APP_URL} target="_blank" rel="noopener noreferrer">EXPLORE TREX WALLET <span>↗</span></a>
      </div>
    </section>
  )
}
