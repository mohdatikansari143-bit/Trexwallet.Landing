import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { prefersReduced } from '../animations/ScrollAnimations'

type Pointer = MutableRefObject<{ x: number; y: number }>
type ScrollRef = MutableRefObject<number>

const COIN_RADIUS = 1.48
const COIN_THICKNESS = 0.24

function drawFallbackCoin(g: CanvasRenderingContext2D, size: number) {
  const c = size / 2

  const rimGrad = g.createLinearGradient(0, 0, size, size)
  rimGrad.addColorStop(0, '#ffffff')
  rimGrad.addColorStop(0.28, '#8d94a0')
  rimGrad.addColorStop(0.55, '#1b1e24')
  rimGrad.addColorStop(0.8, '#dce1ea')
  rimGrad.addColorStop(1, '#4b505a')
  g.fillStyle = rimGrad
  g.fillRect(0, 0, size, size)

  g.strokeStyle = '#090a0d'
  g.lineWidth = size * 0.022
  g.beginPath()
  g.arc(c, c, size * 0.445, 0, Math.PI * 2)
  g.stroke()

  const coreGrad = g.createRadialGradient(c, c * 0.65, size * 0.04, c, c, size * 0.42)
  coreGrad.addColorStop(0, '#22262f')
  coreGrad.addColorStop(0.45, '#0b0c10')
  coreGrad.addColorStop(1, '#040507')
  g.fillStyle = coreGrad
  g.beginPath()
  g.arc(c, c, size * 0.405, 0, Math.PI * 2)
  g.fill()

  g.strokeStyle = '#cfd5df'
  g.lineWidth = size * 0.015
  g.beginPath()
  g.arc(c, c, size * 0.408, 0, Math.PI * 2)
  g.stroke()

  const metalT = g.createLinearGradient(size * 0.25, size * 0.25, size * 0.75, size * 0.78)
  metalT.addColorStop(0, '#ffffff')
  metalT.addColorStop(0.45, '#b6becb')
  metalT.addColorStop(0.75, '#727985')
  metalT.addColorStop(1, '#eff3f9')
  g.fillStyle = metalT

  g.beginPath()
  g.moveTo(size * 0.19, size * 0.27)
  g.lineTo(size * 0.47, size * 0.27)
  g.lineTo(size * 0.37, size * 0.41)
  g.lineTo(size * 0.29, size * 0.41)
  g.closePath()
  g.fill()

  g.beginPath()
  g.moveTo(size * 0.81, size * 0.27)
  g.lineTo(size * 0.53, size * 0.27)
  g.lineTo(size * 0.63, size * 0.41)
  g.lineTo(size * 0.71, size * 0.41)
  g.closePath()
  g.fill()

  g.beginPath()
  g.moveTo(size * 0.5, size * 0.275)
  g.lineTo(size * 0.6, size * 0.39)
  g.lineTo(size * 0.6, size * 0.64)
  g.lineTo(size * 0.5, size * 0.775)
  g.lineTo(size * 0.4, size * 0.64)
  g.lineTo(size * 0.4, size * 0.39)
  g.closePath()
  g.fill()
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
      const pad = -size * 0.032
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

function StudioEnvironment() {
  const { gl, scene } = useThree()

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.85

    return () => {
      scene.environment = null
      envTex.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return null
}

function CameraRig() {
  const camera = useThree((s) => s.camera)
  useEffect(() => {
    camera.lookAt(0, 0, 0)
  }, [camera])
  return null
}

function MetallicDust() {
  const pointsRef = useRef<THREE.Points>(null)
  const reduce = useMemo(prefersReduced, [])

  const positions = useMemo(() => {
    const arr = new Float32Array(140 * 3)
    for (let i = 0; i < 140; i++) {
      const r = 2.1 + Math.random() * 2.1
      const theta = Math.random() * Math.PI * 2
      const phi = (Math.random() - 0.5) * Math.PI * 0.75
      arr[i * 3] = Math.cos(theta) * Math.cos(phi) * r
      arr[i * 3 + 1] = Math.sin(phi) * r * 0.65
      arr[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r
    }
    return arr
  }, [])

  useFrame((_, dt) => {
    if (reduce || !pointsRef.current) return
    pointsRef.current.rotation.y += dt * 0.12
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={140} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.48} sizeAttenuation />
    </points>
  )
}

function OrbitalRings({ pointer }: { pointer: Pointer }) {
  const ring1 = useRef<THREE.Mesh>(null)
  const ring2 = useRef<THREE.Mesh>(null)
  const reduce = useMemo(prefersReduced, [])

  useFrame((state, dt) => {
    if (reduce) return
    const t = state.clock.elapsedTime
    if (ring1.current) {
      ring1.current.rotation.z += dt * 0.25
      ring1.current.rotation.x = THREE.MathUtils.damp(ring1.current.rotation.x, 1.18 + pointer.current.y * 0.18, 4, dt)
    }
    if (ring2.current) {
      ring2.current.rotation.z -= dt * 0.18
      ring2.current.rotation.y = THREE.MathUtils.damp(ring2.current.rotation.y, Math.sin(t * 0.4) * 0.2 + pointer.current.x * 0.2, 4, dt)
    }
  })

  return (
    <>
      <mesh ref={ring1} rotation={[1.18, 0.35, 0]}>
        <torusGeometry args={[2.08, 0.012, 16, 120]} />
        <meshStandardMaterial color="#e6ecf5" metalness={0.95} roughness={0.15} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2} rotation={[-0.95, -0.45, 0]}>
        <torusGeometry args={[2.34, 0.008, 16, 120]} />
        <meshStandardMaterial color="#949dad" metalness={0.9} roughness={0.25} transparent opacity={0.32} />
      </mesh>
    </>
  )
}

function SingleHeroCoin({
  pointer,
  scrollProgress
}: {
  pointer: Pointer
  scrollProgress: ScrollRef
}) {
  const groupRef = useRef<THREE.Group>(null)
  const tex = useMemo(makeCoinTexture, [])
  const reduce = useMemo(prefersReduced, [])
  const width = useThree((s) => s.viewport.width)

  useEffect(() => () => tex.dispose(), [tex])

  useFrame((state, dt) => {
    const g = groupRef.current
    if (!g) return
    const p = reduce ? 0 : scrollProgress.current
    const t = state.clock.elapsedTime

    if (!reduce) {
      g.position.y = Math.sin(t * 1.5) * 0.07 + p * 0.2
    }

    const targetRotY = (reduce ? 0 : t * 0.5) + pointer.current.x * 0.5 + p * Math.PI * 2.2
    const targetRotX = 0.12 + pointer.current.y * 0.28 + p * 0.35

    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRotY, 5, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetRotX, 5, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -pointer.current.x * 0.08, 5, dt)
  })

  const sceneScale = Math.min(1.04, Math.max(0.66, width / 5.2))

  return (
    <group scale={sceneScale}>
      <MetallicDust />
      <OrbitalRings pointer={pointer} />
      <group ref={groupRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[COIN_RADIUS, COIN_RADIUS, COIN_THICKNESS, 96, 1, true]} />
          <meshStandardMaterial color="#d8dfe9" metalness={0.96} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0, COIN_THICKNESS / 2]}>
          <torusGeometry args={[COIN_RADIUS - 0.025, 0.042, 20, 96]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, -COIN_THICKNESS / 2]}>
          <torusGeometry args={[COIN_RADIUS - 0.025, 0.042, 20, 96]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, COIN_THICKNESS / 2 + 0.002]}>
          <circleGeometry args={[COIN_RADIUS, 96]} />
          <meshStandardMaterial map={tex} metalness={0.55} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, -(COIN_THICKNESS / 2 + 0.002)]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[COIN_RADIUS, 96]} />
          <meshStandardMaterial map={tex} metalness={0.55} roughness={0.22} />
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
      dpr={[1, 2]}
      camera={{ position: [0, 0.08, 5.5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={() => onReady?.()}
      aria-label="Interactive 3D Trex metallic coin"
    >
      <StudioEnvironment />
      <CameraRig />
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 6]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, -4, 3]} intensity={1.1} color="#9bb0ce" />
      <SingleHeroCoin pointer={pointer} scrollProgress={scrollProgress ?? fallbackScroll} />
    </Canvas>
  )
}
