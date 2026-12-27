import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { prefersReduced } from '../animations/ScrollAnimations'

type ScrollRef = MutableRefObject<number>

function drawFallbackCoin(g: CanvasRenderingContext2D, size: number) {
  const half = size / 2
  const grad = g.createLinearGradient(0, 0, size, size)
  grad.addColorStop(0, '#ffffff')
  grad.addColorStop(0.45, '#bfc3ca')
  grad.addColorStop(1, '#33363d')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  g.fillStyle = '#101114'
  g.beginPath()
  g.arc(half, half, half * 0.82, 0, Math.PI * 2)
  g.fill()
  g.strokeStyle = '#f4f5f7'
  g.lineWidth = size * 0.025
  g.beginPath()
  g.arc(half, half, half * 0.88, 0, Math.PI * 2)
  g.stroke()
  g.fillStyle = '#ffffff'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `900 ${size * 0.46}px "Archivo Black", Impact, Arial Black, sans-serif`
  g.fillText('T', half, half * 1.04)
}

function makeCoinTexture(): THREE.CanvasTexture {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')!
  drawFallbackCoin(context, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 16

  const image = new Image()
  image.onload = () => {
    context.clearRect(0, 0, size, size)
    context.save()
    context.beginPath()
    context.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2)
    context.clip()
    context.drawImage(image, 0, 0, size, size)
    context.restore()
    texture.needsUpdate = true
  }
  image.onerror = () => { /* The drawn T coin remains as a reliable fallback. */ }
  image.src = `${import.meta.env.BASE_URL}Coin.png`
  return texture
}

function SingleCoin({ scrollProgress }: { scrollProgress: ScrollRef }) {
  const coinRef = useRef<THREE.Group>(null)
  const texture = useMemo(makeCoinTexture, [])
  const reduceMotion = useMemo(prefersReduced, [])
  const viewport = useThree(state => state.viewport)

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((_, delta) => {
    if (!coinRef.current) return
    const progress = reduceMotion ? 0 : scrollProgress.current
    if (!reduceMotion) coinRef.current.rotation.y += delta * 0.34
    coinRef.current.rotation.x = THREE.MathUtils.damp(
      coinRef.current.rotation.x,
      -0.12 + Math.sin(progress * Math.PI * 2) * 0.12,
      3,
      delta
    )
    coinRef.current.rotation.z = THREE.MathUtils.damp(
      coinRef.current.rotation.z,
      -0.06,
      3,
      delta
    )
    coinRef.current.position.y = THREE.MathUtils.damp(
      coinRef.current.position.y,
      0.04 + (reduceMotion ? 0 : Math.sin(performance.now() * 0.0007) * 0.055),
      3,
      delta
    )
  })

  const scale = Math.min(1.18, Math.max(0.76, viewport.width / 4.2))
  return (
    <group ref={coinRef} scale={scale} rotation={[-0.12, 0, -0.06]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.48, 1.48, 0.24, 96, 1, false]} />
        <meshStandardMaterial color="#aeb3bb" metalness={0.96} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.125]}>
        <torusGeometry args={[1.43, 0.045, 16, 96]} />
        <meshStandardMaterial color="#f7f8fa" metalness={0.98} roughness={0.16} />
      </mesh>
      <mesh position={[0, 0, -0.125]}>
        <torusGeometry args={[1.43, 0.045, 16, 96]} />
        <meshStandardMaterial color="#737984" metalness={0.98} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.126]}>
        <circleGeometry args={[1.405, 96]} />
        <meshStandardMaterial map={texture} metalness={0.42} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, -0.126]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.405, 96]} />
        <meshStandardMaterial map={texture} metalness={0.42} roughness={0.3} />
      </mesh>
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
  const fallbackScroll = useRef(0)
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-label="One large rotating three-dimensional TREX coin"
    >
      <ambientLight intensity={1.25} />
      <directionalLight position={[4, 5, 6]} intensity={2.7} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.25} color="#c9ced7" />
      <pointLight position={[0, 2, 4]} intensity={18} color="#ffffff" />
      <SingleCoin scrollProgress={scrollProgress ?? fallbackScroll} />
    </Canvas>
  )
}
