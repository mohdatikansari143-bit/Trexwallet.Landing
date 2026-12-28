import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CATALOG_GAMES,
  CATEGORY_DECKS,
  CATEGORY_TABS,
  MOST_PLAYED_GAMES,
  NEW_RELEASES,
  QUICK_PLAY_GAMES,
  TRENDING_GAMES,
  type CatalogGame,
  type CategoryName
} from '../data/gamesData'
import { TG } from './FinalCTA'

const VIS_CARDS = 3
const PEEK_PX = 16
const SCALE_STEP = 0.05
const SWIPE_THRESHOLD = 45

function renderCategoryIcon(cat: CategoryName): React.ReactNode {
  switch (cat) {
    case 'All':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
          <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
      )
    case 'Endless':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
        </svg>
      )
    case 'Racing':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 3v18M5 4h12l-2.2 4L17 12H5" />
        </svg>
      )
    case 'Sports':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v5M8 21h8" />
        </svg>
      )
    case 'Shooter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="7" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Survival':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 4 6.5v5.5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6.5L12 3z" />
        </svg>
      )
    case 'Board':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M12 3v18M3 12h18" />
          <rect x="5" y="5" width="5" height="5" rx="0.6" fill="currentColor" stroke="none" />
          <rect x="14" y="14" width="5" height="5" rx="0.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Stick man':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="15" cy="4.5" r="2" fill="currentColor" stroke="none" />
          <path d="m7 17 3.5-4.5 2.5 2 3.5-5M10 9.5l3.5-1.5 3 2.5M13.5 14.5l2.5 5.5" />
        </svg>
      )
    case 'Fighting':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M9.5 14.5 21 3v3l-11.5 11.5M5 13l6 6M4 16l4 4" />
        </svg>
      )
    case 'Puzzle':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 4a2 2 0 1 1-4 0H6a2 2 0 0 0-2 2v4a2 2 0 1 1 0 4v4a2 2 0 0 0 2 2h4a2 2 0 1 1 4 0h4a2 2 0 0 0 2-2v-4a2 2 0 1 1 0-4V6a2 2 0 0 0-2-2h-4z" />
        </svg>
      )
    case 'Strategy':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17h16l-1.5-8.5-4 3.5L12 5.5 9.5 12l-4-3.5L4 17zM4 20.5h16" />
        </svg>
      )
    case 'Casual':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r="1.3" fill="currentColor" stroke="none" />
          <path d="M8.5 14.5a4.2 4.2 0 0 0 7 0" />
        </svg>
      )
  }
}

const resolvedImgCache = new Map<string, string>()

interface ImageCandidate {
  readonly src: string
  readonly referrerPolicy: React.HTMLAttributeReferrerPolicy
}

function buildPosterCandidates(img: string): ImageCandidate[] {
  const cached = resolvedImgCache.get(img)
  const list: ImageCandidate[] = []
  const push = (src: string, referrerPolicy: React.HTMLAttributeReferrerPolicy) => {
    if (!src || list.some((c) => c.src === src && c.referrerPolicy === referrerPolicy)) return
    list.push({ src, referrerPolicy })
  }

  if (cached) push(cached, 'no-referrer')
  push(img, 'no-referrer')
  push(img, 'strict-origin-when-cross-origin')
  if (img.startsWith('https://')) {
    push(`https://wsrv.nl/?url=${encodeURIComponent(img)}&w=600&output=webp`, 'no-referrer')
  }
  return list
}

const PosterImg = memo(({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => {
  const candidates = useMemo(() => buildPosterCandidates(src), [src])
  const [stage, setStage] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    setStage(0)
    setLoaded(false)
  }, [src])

  const current = candidates[stage]

  useEffect(() => {
    const im = imgRef.current
    if (!im || !current) return
    if (im.complete) {
      if (im.naturalWidth > 0) {
        resolvedImgCache.set(src, current.src)
        setLoaded(true)
      } else {
        setStage((s) => (s + 1 < candidates.length ? s + 1 : s))
      }
    }
  }, [current, candidates.length, src])

  if (!current) return null

  return (
    <img
      ref={imgRef}
      src={current.src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      referrerPolicy={current.referrerPolicy}
      className={`${className} ${loaded ? 'is-loaded' : ''}`}
      onLoad={() => {
        resolvedImgCache.set(src, current.src)
        setLoaded(true)
      }}
      onError={() => {
        setLoaded(false)
        setStage((prev) => prev + 1)
      }}
    />
  )
})
PosterImg.displayName = 'PosterImg'

const WREATH_SVG = (
  <svg className="mp-wreath" viewBox="0 0 36 36" aria-hidden="true">
    <path
      d="M10 27 C7 22 7 14 12 8 M7.5 23 C5.5 22 5.5 19.5 7.5 18.5 M6.5 18.5 C4.5 17.5 4.5 15 6.5 14 M7.5 14 C5.5 13 6.5 10.5 8.5 10.5 M10 10.5 C8 8.5 10 6.5 12 7.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M26 27 C29 22 29 14 24 8 M28.5 23 C30.5 22 30.5 19.5 28.5 18.5 M29.5 18.5 C31.5 17.5 31.5 15 29.5 14 M28.5 14 C30.5 13 29.5 10.5 27.5 10.5 M26 10.5 C28 8.5 26 6.5 24 7.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="18" cy="5.5" r="1.4" fill="currentColor" />
  </svg>
)

function deckTransform(pos: number, x = 0, y = 0, rot = 0): string {
  return `translate3d(${x}px, ${-PEEK_PX * pos + y}px, 0) rotate(${rot}deg) scale(${1 - SCALE_STEP * pos})`
}

export default function Games() {
  const [activeCategory, setActiveCategory] = useState<CategoryName>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [deckIndex, setDeckIndex] = useState(0)
  const [showAllGrid, setShowAllGrid] = useState(false)
  const [selectedGame, setSelectedGame] = useState<CatalogGame | null>(null)
  const [playingInline, setPlayingInline] = useState(false)

  const explorerRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const cardElsRef = useRef<Map<string, HTMLDivElement>>(new Map())
  const dragRef = useRef<{
    id: number
    x0: number
    y0: number
    cx: number
    cy: number
    t0: number
  } | null>(null)
  const rafRef = useRef(0)

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const catLower = activeCategory.toLowerCase()
    return CATALOG_GAMES.filter((g) => {
      const catMatch = activeCategory === 'All' || g.catsLower.includes(catLower)
      const qMatch = !q || g.title.toLowerCase().includes(q) || g.catsLower.includes(q)
      return catMatch && qMatch
    })
  }, [activeCategory, searchQuery])

  const safeDeckIdx = filteredGames.length ? deckIndex % filteredGames.length : 0
  const frontGame = filteredGames[safeDeckIdx] || null

  const visibleDeck = useMemo(() => {
    if (!filteredGames.length) return []
    const count = Math.min(filteredGames.length, VIS_CARDS)
    const out: { game: CatalogGame; pos: number }[] = []
    for (let pos = 0; pos < count; pos++) {
      out.push({
        game: filteredGames[(safeDeckIdx + pos) % filteredGames.length],
        pos
      })
    }
    return out
  }, [filteredGames, safeDeckIdx])

  const gridGames = showAllGrid ? filteredGames : filteredGames.slice(0, 8)

  const selectCategory = useCallback((cat: CategoryName, scrollIntoView = false) => {
    setActiveCategory(cat)
    setDeckIndex(0)
    setShowAllGrid(false)
    if (scrollIntoView && explorerRef.current) {
      explorerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const openGameModal = useCallback((title: string, cats: string, img: string, url: string) => {
    const tagList = cats
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3)

    setPlayingInline(false)
    setSelectedGame({
      id: `${title}-${url}`,
      title,
      cats,
      catsLower: cats.toLowerCase(),
      tagList: tagList.length ? tagList : ['Arcade'],
      firstCat: tagList[0] || 'Arcade',
      img,
      url
    })
  }, [])

  const handleNextCard = useCallback(() => {
    if (filteredGames.length < 2) return
    setDeckIndex((prev) => (prev + 1) % filteredGames.length)
  }, [filteredGames.length])

  const handlePrevCard = useCallback(() => {
    if (filteredGames.length < 2) return
    setDeckIndex((prev) => (prev - 1 + filteredGames.length) % filteredGames.length)
  }, [filteredGames.length])

  const setCardRef = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) cardElsRef.current.set(id, el)
    else cardElsRef.current.delete(id)
  }, [])

  const resetDeckTransforms = useCallback(() => {
    visibleDeck.forEach(({ game, pos }) => {
      const el = cardElsRef.current.get(game.id)
      if (!el) return
      el.classList.remove('is-dragging')
      el.style.transform = deckTransform(pos)
    })
  }, [visibleDeck])

  const applyDragFrame = useCallback(() => {
    rafRef.current = 0
    const d = dragRef.current
    if (!d) return
    const dx = (d.cx - d.x0) * 0.55
    let dy = d.cy - d.y0
    if (dy > 0) dy *= 0.2

    const top = visibleDeck[0]
    if (top) {
      const topEl = cardElsRef.current.get(top.game.id)
      if (topEl) {
        topEl.style.transform = deckTransform(0, dx, dy, dx * 0.04)
      }
    }
    const progress = Math.max(0, Math.min(1, -dy / (SWIPE_THRESHOLD * 2)))
    for (let i = 1; i < visibleDeck.length; i++) {
      const item = visibleDeck[i]
      const el = cardElsRef.current.get(item.game.id)
      if (el) el.style.transform = deckTransform(item.pos - progress * 0.4)
    }
  }, [visibleDeck])

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (filteredGames.length < 2 || !frontGame) return
      const topEl = cardElsRef.current.get(frontGame.id)
      if (!topEl || !topEl.contains(e.target as Node)) return
      dragRef.current = {
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        cx: e.clientX,
        cy: e.clientY,
        t0: performance.now()
      }
      visibleDeck.forEach(({ game }) => cardElsRef.current.get(game.id)?.classList.add('is-dragging'))
      try {
        stageRef.current?.setPointerCapture(e.pointerId)
      } catch {
        // ignore
      }
    },
    [filteredGames.length, frontGame, visibleDeck]
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current
      if (!d || e.pointerId !== d.id) return
      d.cx = e.clientX
      d.cy = e.clientY
      if (!rafRef.current) rafRef.current = requestAnimationFrame(applyDragFrame)
    },
    [applyDragFrame]
  )

  const onPointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current
      if (!d || e.pointerId !== d.id) return
      const dy = e.clientY - d.y0
      const dx = e.clientX - d.x0
      const velocity = -dy / Math.max(1, performance.now() - d.t0)
      dragRef.current = null
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      }
      visibleDeck.forEach(({ game }) => cardElsRef.current.get(game.id)?.classList.remove('is-dragging'))

      if (dy < -SWIPE_THRESHOLD || (dy < -12 && velocity > 0.35) || Math.abs(dx) > 70) {
        handleNextCard()
      }
      resetDeckTransforms()
    },
    [handleNextCard, resetDeckTransforms, visibleDeck]
  )

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section className="games" id="games">
      <div className="games-top">
        <div>
          <p className="eyebrow" data-reveal>02 — PLAY INSTANTLY</p>
          <h2 data-split>500+ Instant Games.</h2>
          <p className="lead" style={{ marginTop: 12 }}>
            Explore vertical poster hits, stacked category decks, and instant 60FPS HTML5 &amp; WebGL games right inside Trex Wallet.
          </p>
        </div>
        <div className="big-num" aria-hidden="true">500+</div>
      </div>

      {/* 1. TRENDING NOW — VERTICAL POSTERS WITH RANK NUMBERS */}
      <div className="hub-block" id="trending">
        <div className="hub-block-head">
          <div>
            <span className="hub-kicker">TRENDING NOW</span>
            <h3>Top 9 Vertical Spotlight</h3>
          </div>
          <span className="hub-pill">LIVE IN ARCADE</span>
        </div>

        <div className="trend-rail">
          {TRENDING_GAMES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="rank-item"
              onClick={() => openGameModal(item.name, item.genre, item.img, item.embed)}
            >
              <span className="rank-num" aria-hidden="true">{idx + 1}</span>
              <div className="rank-poster">
                <span className="poster-ph">{item.name.charAt(0)}</span>
                <PosterImg src={item.img} alt={item.name} />
                <div className="poster-meta">
                  <span className="poster-name">{item.name}</span>
                  <span className="poster-genre">{item.genre}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. CATEGORY STACKED POSTER DECKS */}
      <div className="hub-block" id="categories">
        <div className="hub-block-head">
          <div>
            <span className="hub-kicker">BROWSE BY DECK</span>
            <h3>Stacked Genre Collections</h3>
          </div>
          <button
            type="button"
            className="btn-secondary sm"
            onClick={() => selectCategory('All', true)}
          >
            <span>View All Genres ↓</span>
          </button>
        </div>

        <div className="cat-rail">
          {CATEGORY_DECKS.map((deck) => (
            <button
              key={deck.catKey}
              type="button"
              className={`cat-deck-card ${activeCategory === deck.catKey ? 'is-selected' : ''}`}
              onClick={() => selectCategory(deck.catKey, true)}
            >
              <div className="cat-deck-back" />
              <div className="cat-card-box">
                <div className="cat-card-blur" style={{ backgroundImage: `url('${deck.c1}')` }} />
                <div className="cat-card-tint" />
                <div className="cat-card-right">
                  <span className="cat-card-title">
                    {deck.name}
                    <br />
                    Games
                  </span>
                </div>
              </div>
              <div className="cat-posters" aria-hidden="true">
                <div className="cat-poster p-back2">
                  <PosterImg src={deck.c3} alt="" />
                </div>
                <div className="cat-poster p-back1">
                  <PosterImg src={deck.c2} alt="" />
                </div>
                <div className="cat-poster p-front">
                  <PosterImg src={deck.c1} alt="" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE CATEGORY EXPLORER + SWIPEABLE DECK */}
      <div className="hub-block" ref={explorerRef}>
        <div className="explorer-toolbar">
          <div>
            <span className="hub-kicker">INTERACTIVE CATALOG</span>
            <h3>{activeCategory === 'All' ? 'All Categories' : `${activeCategory} Games`} ({filteredGames.length})</h3>
          </div>
          <div className="explorer-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setDeckIndex(0)
              }}
              placeholder="Search games or genre..."
              aria-label="Search games"
            />
          </div>
        </div>

        <div className="cat-tabs" role="tablist" aria-label="Game categories">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.cat
            return (
              <button
                key={tab.cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cat-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => selectCategory(tab.cat)}
              >
                {isActive && (
                  <motion.span
                    layoutId="cat-pill"
                    className="cat-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="cat-tab-icon">{renderCategoryIcon(tab.cat)}</span>
                <span className="cat-tab-label">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {filteredGames.length === 0 ? (
          <div className="empty-games">
            <p>No games matched "{searchQuery}" in {activeCategory}.</p>
            <button
              type="button"
              className="btn-secondary sm"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All')
              }}
            >
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="explorer-layout">
            {/* LEFT: SWIPEABLE 3D CARD DECK */}
            <aside className="deck-panel">
              <div className="deck-panel-head">
                <span className="deck-badge">SWIPE OR SHUFFLE</span>
                <span className="deck-count">{safeDeckIdx + 1} / {filteredGames.length}</span>
              </div>

              <div
                className="deck-stage"
                ref={stageRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerEnd}
                onPointerCancel={onPointerEnd}
              >
                <div className="deck-stack">
                  {visibleDeck.map(({ game, pos }) => (
                    <div
                      key={game.id}
                      ref={(el) => setCardRef(game.id, el)}
                      className="deck-card"
                      style={{
                        zIndex: 50 - pos,
                        transform: deckTransform(pos),
                        pointerEvents: pos === 0 ? 'auto' : 'none'
                      }}
                    >
                      <div className="deck-shot">
                        <div className="deck-ph">{game.title.charAt(0).toUpperCase()}</div>
                        <PosterImg src={game.img} alt={game.title} />
                      </div>
                      <div className="deck-info">
                        <h4>{game.title}</h4>
                        <div className="deck-tags">
                          {game.tagList.map((tag, idx) => (
                            <span key={tag} className={`deck-tag ${idx === 0 ? 'main' : ''}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div
                        className="deck-dim"
                        style={{ opacity: Math.min(0.55, pos * 0.16) }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="deck-controls">
                <button type="button" className="btn-secondary sm" onClick={handlePrevCard} aria-label="Previous card">
                  <span>← Prev</span>
                </button>
                {frontGame && (
                  <button
                    type="button"
                    className="btn-primary sm"
                    onClick={() => openGameModal(frontGame.title, frontGame.cats, frontGame.img, frontGame.url)}
                  >
                    <span>Play Now ↗</span>
                  </button>
                )}
                <button type="button" className="btn-secondary sm" onClick={handleNextCard} aria-label="Shuffle next card">
                  <span>Shuffle →</span>
                </button>
              </div>
            </aside>

            {/* RIGHT: VERTICAL POSTER GRID */}
            <div className="poster-grid-wrap">
              <div className="poster-grid">
                {gridGames.map((game) => (
                  <article
                    key={game.id}
                    className="vposter-card"
                    onClick={() => openGameModal(game.title, game.cats, game.img, game.url)}
                  >
                    <div className="vposter-media">
                      <span className="poster-ph">{game.title.charAt(0)}</span>
                      <PosterImg src={game.img} alt={game.title} />
                      <div className="vposter-scrim" />
                      <span className="vposter-tag">{game.firstCat}</span>
                      <span className="vposter-play" aria-hidden="true">▶</span>
                    </div>
                    <div className="vposter-info">
                      <h4>{game.title}</h4>
                      <p>{game.tagList.join(' · ')}</p>
                    </div>
                  </article>
                ))}
              </div>

              {filteredGames.length > 8 && (
                <div className="grid-more-row">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowAllGrid((v) => !v)}
                  >
                    <span>
                      {showAllGrid
                        ? 'Show Fewer Games ↑'
                        : `Show All ${filteredGames.length} Games ↓`}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 4. MOST PLAYED TOP 10 & NEW RELEASES + QUICK PLAY */}
      <div className="hub-dual-grid">
        <div className="hub-panel">
          <div className="hub-panel-head">
            <div>
              <span className="hub-kicker">LEADERBOARD</span>
              <h3>Most Played Top 10</h3>
            </div>
            <span className="hub-pill">ALL-TIME HITS</span>
          </div>

          <div className="mp-grid">
            {MOST_PLAYED_GAMES.map((game, idx) => {
              const rank = idx + 1
              const badgeClass =
                rank <= 3 ? `mp-badge top-three rank-${rank}` : 'mp-badge other-ranks'
              return (
                <button
                  key={game.id}
                  type="button"
                  className="mp-row"
                  onClick={() => openGameModal(game.name, game.genre, game.cover, game.embed)}
                >
                  <div className={badgeClass}>
                    {rank <= 3 ? WREATH_SVG : null}
                    <span>{rank}</span>
                  </div>
                  <div className="mp-thumb">
                    <PosterImg src={game.cover} alt={game.name} />
                  </div>
                  <div className="mp-meta">
                    <strong>{game.name}</strong>
                    <small>{game.genre}</small>
                  </div>
                  <span className="mp-arrow">↗</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="hub-panel">
          <div className="hub-panel-head">
            <div>
              <span className="hub-kicker">UNDER 2 MINUTES</span>
              <h3>Quick Play &amp; New Releases</h3>
            </div>
            <span className="hub-pill">INSTANT</span>
          </div>

          <div className="qp-row">
            {QUICK_PLAY_GAMES.map((q) => (
              <button
                key={q.id}
                type="button"
                className="qp-item"
                onClick={() => openGameModal(q.name, q.genre, q.logo, q.embed)}
              >
                <div className="qp-logo">
                  <PosterImg src={q.logo} alt={q.name} />
                </div>
                <span>{q.name}</span>
              </button>
            ))}
          </div>

          <div className="nr-grid">
            {NEW_RELEASES.map((nr) => (
              <button
                key={nr.id}
                type="button"
                className="nr-card"
                onClick={() => openGameModal(nr.name, nr.sub, nr.banner, nr.embed)}
              >
                <div className="nr-banner">
                  <PosterImg src={nr.banner} alt={nr.name} />
                  <div className="nr-scrim" />
                  <span className="nr-live">{nr.players}</span>
                </div>
                <div className="nr-body">
                  <strong>{nr.name}</strong>
                  <small>{nr.sub}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>ENDLESS • RACING • SPORTS • SHOOTER • SURVIVAL • BOARD • STICK MAN • FIGHTING • PUZZLE • STRATEGY • CASUAL •</span>
          <span>ENDLESS • RACING • SPORTS • SHOOTER • SURVIVAL • BOARD • STICK MAN • FIGHTING • PUZZLE • STRATEGY • CASUAL •</span>
        </div>
      </div>

      {/* GAME PREVIEW & INLINE PLAYER MODAL */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedGame(null)
              setPlayingInline(false)
            }}
          >
            <motion.div
              className={`modal-card ${playingInline ? 'is-player' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="game-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {playingInline ? (
                <div className="inline-player-wrap">
                  <div className="inline-player-bar">
                    <strong>{selectedGame.title}</strong>
                    <div className="inline-player-actions">
                      <a
                        className="btn-secondary sm"
                        href={TG.app}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Telegram Hub ↗</span>
                      </a>
                      <button
                        type="button"
                        className="btn-icon sm"
                        onClick={() => {
                          setPlayingInline(false)
                          setSelectedGame(null)
                        }}
                        aria-label="Close game player"
                      >
                        <span>✕</span>
                      </button>
                    </div>
                  </div>
                  <iframe
                    src={selectedGame.url}
                    title={selectedGame.title}
                    className="inline-player-frame"
                    allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
                    allowFullScreen
                  />
                </div>
              ) : (
                <>
                  <div className="game-modal-media">
                    <PosterImg src={selectedGame.img} alt={selectedGame.title} />
                    <div className="vposter-scrim" />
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
                      {selectedGame.tagList.map((tag) => (
                        <span key={tag} className="game-badge static">{tag}</span>
                      ))}
                      <span className="game-mode">Instant WebGL / HTML5</span>
                    </div>
                    <h3 id="game-modal-title">{selectedGame.title}</h3>
                    <p>
                      Launch {selectedGame.title} directly in your browser with zero downloads, or open the full Trex Wallet Telegram Hub to track scores and compete globally.
                    </p>
                    <div className="game-modal-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setPlayingInline(true)}
                      >
                        <span>Play Now ▶</span>
                      </button>
                      <a
                        className="btn-secondary"
                        href={TG.app}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Open in Telegram ↗</span>
                      </a>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
