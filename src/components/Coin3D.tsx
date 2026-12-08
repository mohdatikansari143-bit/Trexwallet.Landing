import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { prefersReduced } from '../animations/ScrollAnimations'

type Pointer = MutableRefObject<{ x: number; y: number }>
type ScrollRef = MutableRefObject<number>

function drawFallbackCoin(g: CanvasRenderingContext2D) {
  const grad = g.createLinearGradient(0, 0, 512, 512)
  grad.addColorStop(0, '#f3f5f8')
  grad.addColorStop(0.5, '#9ea4ae')
  grad.addColorStop(1, '#1a1b1f')
  g.fillStyle = grad
  g.fillRect(0, 0, 512, 512)

  g.fillStyle = '#0d0e11'
  g.beginPath()
  g.arc(256, 256, 210, 0, Math.PI * 2)
  g.fill()

  g.strokeStyle = '#e5e9ef'
  g.lineWidth = 10
  g.beginPath()
  g.arc(256, 256, 224, 0, Math.PI * 2)
  g.stroke()

  g.fillStyle = '#dfe4ec'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = '900 240px "Archivo Black", Impact, Arial Black, sans-serif'
  g.fillText('T', 256, 266)
}

function makeCoinTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')!
  drawFallbackCoin(g)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8

  const loadImg = (src: string, fallbackSrc?: string) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      g.clearRect(0, 0, 512, 512)
      g.save()
      g.beginPath()
      g.arc(256, 256, 254, 0, Math.PI * 2)
      g.clip()
      // Slight scale crops out outer white corners of Coin.png cleanly
      const pad = -18
      g.drawImage(img, pad, pad, 512 - pad * 2, 512 - pad * 2)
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
    camera.lookAt(0, -0.15, 0)
  }, [camera])
  return null
}

function TableAndCoin({
  pointer,
  scrollProgress
}: {
  pointer: Pointer
  scrollProgress: ScrollRef
}) {
  const coinRef = useRef<THREE.Group>(null)
  const tableRef = useRef<THREE.Group>(null)
  const smoothScroll = useRef(0)
  const tex = useMemo(makeCoinTexture, [])
  const reduce = useMemo(prefersReduced, [])
  const width = useThree((s) => s.viewport.width)

  useEffect(() => () => tex.dispose(), [tex])

  useFrame((state, dt) => {
    const coin = coinRef.current
    const table = tableRef.current
    if (!coin || !table) return

    const targetP = reduce ? 1 : scrollProgress.current
    smoothScroll.current = THREE.MathUtils.damp(smoothScroll.current, targetP, 7, dt)
    const p = smoothScroll.current

    // 0 -> 0.85: coin lifts off the table and flips with scroll; >= 0.85: stops flipping & settles
    const t = Math.min(1, p / 0.85)
    const eased = 1 - Math.pow(1 - t, 2.2)

    // Coin position: rests flush on tabletop (-0.61), arcs upward while flipping, settles at (0.18)
    const baseY = -0.61 + Math.sin(t * Math.PI) * 1.32 + eased * 0.79
    const settleHover = t >= 0.99 ? Math.sin(state.clock.elapsedTime * 1.4) * 0.05 : 0
    coin.position.y = baseY + settleHover

    // Scroll-driven flip: starts lying flat on table (-PI/2), flips 2 full turns, stops upright (0)
    const flipX = -Math.PI / 2 + t * (Math.PI / 2 + Math.PI * 4)
    const flipY = Math.sin(t * Math.PI) * Math.PI * 2
    const pointerTiltX = pointer.current.y * 0.22 * t
    const pointerTiltY = pointer.current.x * 0.35 * t

    coin.rotation.x = flipX + pointerTiltX
    coin.rotation.y = flipY + pointerTiltY
    coin.position.x = THREE.MathUtils.damp(coin.position.x, pointer.current.x * 0.28 * t, 4, dt)

    // Table eases slightly downward as the coin rises and stops
    table.position.y = -0.05 - eased * 0.32
  })

  const sceneScale = Math.min(1.05, width / 3.9)

  return (
    <group scale={sceneScale}>
      {/* Luxury Black & Silver Display Table */}
      <group ref={tableRef} position={[0, -0.05, 0]}>
        {/* Main tabletop */}
        <mesh position={[0, -0.78, 0]}>
          <cylinderGeometry args={[2.15, 2.05, 0.14, 64]} />
          <meshStandardMaterial color="#141519" metalness={0.75} roughness={0.32} />
        </mesh>
        {/* Brushed silver beveled table rim */}
        <mesh position={[0, -0.71, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.12, 0.032, 16, 72]} />
          <meshStandardMaterial color="#d8dde5" metalness={0.95} roughness={0.18} />
        </mesh>
        {/* Inner silver inlay ring on tabletop */}
        <mesh position={[0, -0.708, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.38, 1.44, 64]} />
          <meshStandardMaterial color="#b4bac4" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Pedestal collar & center table leg */}
        <mesh position={[0, -0.92, 0]}>
          <cylinderGeometry args={[0.62, 0.45, 0.16, 48]} />
          <meshStandardMaterial color="#8f959f" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.75, 0]}>
          <cylinderGeometry args={[0.26, 0.36, 1.6, 40]} />
          <meshStandardMaterial color="#191b20" metalness={0.85} roughness={0.28} />
        </mesh>
      </group>

      {/* Trex Coin (Coin.png) */}
      <group ref={coinRef} position={[0, -0.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.18, 72, 1, true]} />
          <meshStandardMaterial color="#c4cad3" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.091]}>
          <circleGeometry args={[1.15, 72]} />
          <meshStandardMaterial map={tex} metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, -0.091]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[1.15, 72]} />
          <meshStandardMaterial map={tex} metalness={0.55} roughness={0.28} />
        </mesh>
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
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.45, 5.8], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-label="3D Trex coin resting on table and flipping on scroll"
    >
      <CameraRig />
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 5, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-4, 2, -2]} intensity={1.1} color="#c5ccd6" />
      <pointLight position={[-3, 1.5, 3.5]} intensity={24} color="#dfe5ee" />
      <TableAndCoin pointer={pointer} scrollProgress={scrollProgress ?? fallbackScroll} />
    </Canvas>
  )
}
