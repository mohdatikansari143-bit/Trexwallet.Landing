import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const TG = {
  app: 'https://t.me/Trexwalletcombot',
  community: 'https://t.me/TrexwalletCoin'
}

const SITE_URL = 'https://trexwallet.in/'
const SHARE_TEXT = 'Check out Trex Wallet — 500+ instant games in one metallic Telegram hub!'

export function TelegramLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161-1.97 9.281c-.146.658-.537.818-1.084.508l-3-2.211-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z" />
    </svg>
  )
}

export function TonLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19.011 9.201L12.66 19.316a.857.857 0 0 1-1.453-.005L4.98 9.197a1.8 1.8 0 0 1-.266-.943a1.856 1.856 0 0 1 1.881-1.826h10.817c1.033 0 1.873.815 1.873 1.822c0 .334-.094.664-.274.951ZM6.51 8.863l4.633 7.144V8.143H6.994c-.48 0-.694.317-.484.72Zm6.347 7.144l4.633-7.144c.214-.403-.005-.72-.484-.72h-4.149v7.864Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function XLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function DiscordLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function YouTubeLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

export function InstagramLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  )
}

export function AppleLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

export function AndroidLogo({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.523 15.341a1.02 1.02 0 1 1 0-2.04 1.02 1.02 0 0 1 0 2.04m-11.046 0a1.02 1.02 0 1 1 0-2.04 1.02 1.02 0 0 1 0 2.04m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.137 8.95a11.35 11.35 0 0 0-5.137-1.182c-1.86 0-3.612.426-5.137 1.182L4.84 5.446a.417.417 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.76h24c-.344-4.102-2.689-7.574-6.118-9.439" />
    </svg>
  )
}

export function WebGlobeLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
      <path d="M2.5 12h19M4.5 7.5h15M4.5 16.5h15" />
    </svg>
  )
}

export function WhatsAppLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.484.813 3.156 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-1.984 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.109-1.344-5.141-4.469-5.297-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.625.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
    </svg>
  )
}

export function ShareModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Trex Wallet — Play. Compete. Explore.',
          text: SHARE_TEXT,
          url: SITE_URL
        })
        onClose()
      } catch {
        // user dismissed
      }
    } else {
      handleCopy()
    }
  }

  const encodedUrl = encodeURIComponent(SITE_URL)
  const encodedText = encodeURIComponent(SHARE_TEXT)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card share-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <p className="eyebrow">SHARE TREX WALLET</p>
                <h3 id="share-title">Invite players anywhere.</h3>
              </div>
              <button className="btn-coin-icon" onClick={onClose} aria-label="Close share dialog">
                <span>✕</span>
              </button>
            </div>

            <div className="share-link-box">
              <code>{SITE_URL}</code>
              <button className="btn-coin sm" onClick={handleCopy}>
                <span>{copied ? 'Copied ✓' : 'Copy Link'}</span>
              </button>
            </div>

            <div className="share-grid">
              <a
                className="share-tile"
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
                target="_blank"
                rel="noreferrer"
              >
                <TelegramLogo />
                <span>Telegram</span>
              </a>
              <a
                className="share-tile"
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`}
                target="_blank"
                rel="noreferrer"
              >
                <XLogo />
                <span>X (Twitter)</span>
              </a>
              <a
                className="share-tile"
                href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppLogo />
                <span>WhatsApp</span>
              </a>
              <button className="share-tile" onClick={handleNativeShare}>
                <span className="share-glyph">↗</span>
                <span>Device Share</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const OFFICIAL_PLATFORMS = [
  { name: 'Telegram Mini App', tag: 'Official Bot', href: TG.app, icon: <TelegramLogo size={26} /> },
  { name: 'Telegram Channel', tag: 'Community', href: TG.community, icon: <TelegramLogo size={26} /> },
  { name: 'TON Network', tag: 'Ecosystem', href: 'https://ton.org', icon: <TonLogo size={26} /> },
  { name: 'X (Twitter)', tag: 'Announcements', href: 'https://x.com', icon: <XLogo size={24} /> },
  { name: 'Discord', tag: 'Tournaments', href: 'https://discord.com', icon: <DiscordLogo size={26} /> },
  { name: 'YouTube', tag: 'Gameplay Clips', href: 'https://youtube.com', icon: <YouTubeLogo size={26} /> },
  { name: 'Instagram', tag: 'Visuals', href: 'https://instagram.com', icon: <InstagramLogo size={24} /> },
  {
    name: 'iOS & Android',
    tag: 'Mobile Ready',
    href: TG.app,
    icon: (
      <div className="dual-icon">
        <AppleLogo size={20} />
        <AndroidLogo size={20} />
      </div>
    )
  },
  { name: 'Web Portal', tag: 'trexwallet.in', href: SITE_URL, icon: <WebGlobeLogo size={24} /> }
]

export function PlatformsSection({ onOpenShare }: { onOpenShare: () => void }) {
  return (
    <section className="platforms" id="platforms">
      <div className="platforms-head">
        <div>
          <p className="eyebrow" data-reveal>03 — OFFICIAL PLATFORMS</p>
          <h2 data-split>Everywhere you play.</h2>
        </div>
        <div className="share-banner" data-reveal>
          <p>Bring your squad into the arena—share the official Trex Wallet web hub in one tap.</p>
          <button type="button" className="btn-coin btn-coin--silver" data-magnetic onClick={onOpenShare}>
            <span>Share Website ↗</span>
          </button>
        </div>
      </div>

      <div className="platforms-grid" data-reveal>
        {OFFICIAL_PLATFORMS.map((p) => (
          <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="platform-card">
            <div className="platform-icon-coin">{p.icon}</div>
            <div>
              <strong>{p.name}</strong>
              <small>{p.tag}</small>
            </div>
            <span className="platform-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default function FinalCTA({ onOpenShare }: { onOpenShare: () => void }) {
  return (
    <section className="cta">
      <p className="eyebrow" data-reveal>04 — READY TO PLAY</p>
      <h2 data-split>Your next move starts here.</h2>
      <div className="cta-btns" data-reveal>
        <a className="btn-coin" data-magnetic href={TG.app} target="_blank" rel="noreferrer">
          <span>Join Trex Wallet ↗</span>
        </a>
        <a className="btn-coin btn-coin--silver" data-magnetic href={TG.community} target="_blank" rel="noreferrer">
          <span>Telegram Community ↗</span>
        </a>
        <button type="button" className="btn-coin" data-magnetic onClick={onOpenShare}>
          <span>Share Site ↗</span>
        </button>
      </div>
    </section>
  )
}
