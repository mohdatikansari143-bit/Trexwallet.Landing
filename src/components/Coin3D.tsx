import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { prefersReduced } from '../animations/ScrollAnimations'

type Pointer = MutableRefObject<{ x: number; y: number }>

function makeFace(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')!
  g.fillStyle = '#B6FF54'
  g.fillRect(0, 0, 512, 512)
  g.strokeStyle = '#151515'
  g.lineWidth = 16
  g.beginPath(); g.arc(256, 256, 238, 0, Math.PI * 2); g.stroke()
  g.lineWidth = 4
  g.beginPath(); g.arc(256, 256, 206, 0, Math.PI * 2); g.stroke()
  g.fillStyle = '#151515'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = '900 270px "Archivo Black", Impact, Arial Black, sans-serif'
  g.fillText('T', 256, 250)
  g.font = '900 40px "Archivo Black", Impact, Arial Black, sans-serif'
  g.fillText('TREX', 256, 408)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function Coin({ pointer }: { pointer: Pointer }) {
  const group = useRef<THREE.Group>(null)
  const tex = useMemo(makeFace, [])
  const reduce = useMemo(prefersReduced, [])
  const width = useThree((s) => s.viewport.width)
  useEffect(() => () => tex.dispose(), [tex])

  useFrame((state, dt) => {
    const o = group.current
    if (!o || reduce) return
    o.rotation.y += dt * 0.9
    o.rotation.x = THREE.MathUtils.damp(o.rotation.x, pointer.current.y * 0.4, 4, dt)
    o.position.x = THREE.MathUtils.damp(o.position.x, pointer.current.x * 0.45, 3, dt)
    o.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.12
  })

  const face = <meshStandardMaterial map={tex} metalness={0.45} roughness={0.35} />
  return (
    <group ref={group} scale={Math.min(1.15, width / 3.6)} rotation={[0.2, 0.6, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.22, 72, 1, true]} />
        <meshStandardMaterial color="#151515" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.111]}>
        <circleGeometry args={[1.5, 72]} />
        {face}
      </mesh>
      <mesh position={[0, 0, -0.111]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.5, 72]} />
        {face}
      </mesh>
    </group>
  )
}

export default function Coin3D({ onReady }: { onReady?: () => void }) {
  const pointer = useRef({ x: 0, y: 0 })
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
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-label="Rotating 3D Trex coin"
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#B6FF54" />
      <Coin pointer={pointer} />
    </Canvas>
  )
                         }
