import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { prefersReduced } from '../animations/ScrollAnimations'

type Pointer = MutableRefObject<{ x: number; y: number }>
type ScrollRef = MutableRefObject<number>

const COIN_COUNT = 8
const RING_RADIUS = 1.75
const COIN_RADIUS = 0.52
const COIN_THICKNESS = 0.12

function drawFallbackCoin(g: CanvasRenderingContext2D, size: number) {
  const half = size / 2
  const grad = g.createLinearGradient(0, 0, size, size)
  grad.addColorStop(0, '#f3f5f8')
  grad.addColorStop(0.5, '#9ea4ae')
  grad.addColorStop(1, '#1a1b1f')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)

  g.fillStyle = '#0d0e11'
  g.beginPath()
  g.arc(half, half, half * 0.82, 0, Math.PI * 2)
  g.fill()

  g.strokeStyle = '#e5e9ef'
  g.lineWidth = size * 0.022
  g.beginPath()
  g.arc(half, half, half * 0.88, 0, Math.PI * 2)
  g.stroke()

  g.fillStyle = '#dfe4ec'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `900 ${size * 0.46}px "Archivo Black", Impact, Arial Black, sans-serif`
  g.fillText('T', half, half * 1.04)
}

function makeCoinTexture(): THREE.CanvasTexture {
  const size = 1024
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  drawFallbackCoin(g, size)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 16

  const loadImg = (src: string, fallbackSrc?: string) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      g.clearRect(0, 0, size, size)
      g.save()
      g.beginPath()
      g.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2)
      g.clip()
      const pad = -size * 0.036
      g.drawImage(img, pad, pad, size - pad * 2, size - pad * 2)
      g.restore()
      tex.needsUpdate = true
    }
    img.onerror = () => {
      if (fallbackSrc) loadImg(fallbackSrc)
    }
    img.src = src
  }

  loadImg(`${import.meta.env.BASE_URL}Coin.png`, `${import.meta.env.BASE_URL}coin.png`)
  return tex
}

function CameraRig() {
  const camera = useThree((s) => s.camera)
  useEffect(() => {
    camera.lookAt(0, 0, 0)
  }, [camera])
  return null
}

function OrbitingCoins({
  pointer,
  scrollProgress
}: {
  pointer: Pointer
  scrollProgress: ScrollRef
}) {
  const tiltGroupRef = useRef<THREE.Group>(null)
  const orbitRef = useRef<THREE.Group>(null)
  const coinRefs = useRef<Array<THREE.Group | null>>([])
  const tex = useMemo(makeCoinTexture, [])
  const reduce = useMemo(prefersReduced, [])
  const width = useThree((s) => s.viewport.width)

  useEffect(() => () => tex.dispose(), [tex])

  // Precompute ring coordinates & varied initial coin tilts like the reference video
  const coins = useMemo(
    () =>
      Array.from({ length: COIN_COUNT }, (_, i) => {
        const angle = (i / COIN_COUNT) * Math.PI * 2
        return {
          x: Math.cos(angle) * RING_RADIUS,
          z: Math.sin(angle) * RING_RADIUS,
          baseRotX: 0.45 + (i % 3) * 0.55,
          baseRotY: -angle + (i % 2 === 0 ? 0.35 : -0.35),
          baseRotZ: (i % 4) * 0.28
        }
      }),
    []
  )

  useFrame((_, dt) => {
    const tiltGroup = tiltGroupRef.current
    const orbit = orbitRef.current
    if (!tiltGroup || !orbit) return

    // Exact 1:1 scroll progress (jitna scroll karoge utna hi flip hoga)
    const p = reduce ? 0 : scrollProgress.current

    // Continuous smooth ring rotation (gol gol ghoomna)
    if (!reduce) {
      orbit.rotation.y += dt * 0.62
    }

    // Gentle pointer parallax + scroll-driven ring tilt
    tiltGroup.rotation.x = THREE.MathUtils.damp(
      tiltGroup.rotation.x,
      0.5 + p * 0.42 + pointer.current.y * 0.14,
      6,
      dt
    )
    tiltGroup.rotation.z = THREE.MathUtils.damp(
      tiltGroup.rotation.z,
      -0.24 + pointer.current.x * 0.12,
      6,
      dt
    )
    tiltGroup.position.y = 0.08 + p * 0.25

    // Scroll-driven flip on each coin strictly matching scroll progress
    const scrollFlip = p * Math.PI * 4
    coinRefs.current.forEach((coin, i) => {
      if (!coin) return
      const cfg = coins[i]
      coin.rotation.x = cfg.baseRotX + scrollFlip
      coin.rotation.y = cfg.baseRotY + p * Math.PI * 1.5
      coin.rotation.z = cfg.baseRotZ
    })
  })

  const sceneScale = Math.min(1.06, width / 4.75)

  return (
    <group scale={sceneScale}>
      <group ref={tiltGroupRef} rotation={[0.5, 0, -0.24]} position={[0, 0.08, 0]}>
        <group ref={orbitRef}>
          {coins.map((cfg, i) => (
            <group
              key={i}
              ref={(el) => {
                coinRefs.current[i] = el
              }}
              position={[cfg.x, 0, cfg.z]}
              rotation={[cfg.baseRotX, cfg.baseRotY, cfg.baseRotZ]}
            >
              {/* Machined metallic rim */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[COIN_RADIUS, COIN_RADIUS, COIN_THICKNESS, 64, 1, true]} />
                <meshStandardMaterial color="#cfd5df" metalness={0.95} roughness={0.18} />
              </mesh>
              {/* Beveled silver outer rings for detailing */}
              <mesh position={[0, 0, COIN_THICKNESS / 2]}>
                <torusGeometry args={[COIN_RADIUS - 0.012, 0.018, 12, 64]} />
                <meshStandardMaterial color="#eef1f6" metalness={0.96} roughness={0.15} />
              </mesh>
              <mesh position={[0, 0, -COIN_THICKNESS / 2]}>
                <torusGeometry args={[COIN_RADIUS - 0.012, 0.018, 12, 64]} />
                <meshStandardMaterial color="#eef1f6" metalness={0.96} roughness={0.15} />
              </mesh>
              {/* Front & back Coin.png faces */}
              <mesh position={[0, 0, COIN_THICKNESS / 2 + 0.001]}>
                <circleGeometry args={[COIN_RADIUS, 64]} />
                <meshStandardMaterial map={tex} metalness={0.58} roughness={0.24} />
              </mesh>
              <mesh position={[0, 0, -(COIN_THICKNESS / 2 + 0.001)]} rotation={[0, Math.PI, 0]}>
                <circleGeometry args={[COIN_RADIUS, 64]} />
                <meshStandardMaterial map={tex} metalness={0.58} roughness={0.24} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}

export default function Coin3D({
  onReady,
  scrollProgress
}: {
  onReady?: () => void
  scrollProgress?: ScrollRef
}) {
  const pointer = useRef({ x: 0, y: 0 })
  const fallbackScroll = useRef(0)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.35, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-label="Rotating 3D ring of Trex coins"
    >
      <CameraRig />
      <ambientLight intensity={1.25} />
      <directionalLight position={[4, 5, 6]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.4} color="#cbd4e2" />
      <pointLight position={[0, 2, 4]} intensity={22} color="#eef2f8" />
      <OrbitingCoins pointer={pointer} scrollProgress={scrollProgress ?? fallbackScroll} />
    </Canvas>
  )
}
