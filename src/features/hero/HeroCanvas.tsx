import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, PerformanceMonitor, useCursor } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useRef, useState } from 'react'

function GlowCrystal({ quality = 'high' as 'high' | 'low' }) {
  const mesh = useRef<any>(null)
  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const last = useRef<{ x: number; y: number } | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const [active, setActive] = useState(false)
  const moved = useRef(false)
  const { gl } = useThree()
  useCursor(hovered || dragging)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!mesh.current) return
    if (!dragging) {
      const slow = quality === 'low' ? 0.0012 : 0.0025
      mesh.current.rotation.x = 0.15 + Math.sin(t * 0.3) * (quality === 'low' ? 0.01 : 0.02)
      mesh.current.rotation.y += slow
    }
    const base = active ? 1.05 : 1
    mesh.current.scale.setScalar(base + (hovered ? 0.02 : 0))
  })

  const onDown = (e: any) => {
    e.stopPropagation()
    setDragging(true)
    const p = { x: e.clientX, y: e.clientY }
    last.current = p
    start.current = p
    moved.current = false
    // capture on canvas element to ensure consistent events
    gl.domElement.setPointerCapture?.(e.pointerId)
    // prevent text selection while dragging
    document.body.style.userSelect = 'none'
  }
  const onUp = (e: any) => {
    setDragging(false)
    document.body.style.userSelect = ''
    last.current = null
    try { gl.domElement.releasePointerCapture?.(e.pointerId) } catch {}
    // treat as click if movement was small
    if (!moved.current) {
      setActive((s) => !s)
    }
  }
  const onMove = (e: any) => {
    if (!dragging || !mesh.current || !last.current) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    last.current = { x: e.clientX, y: e.clientY }
    mesh.current.rotation.y += dx * 0.005
    mesh.current.rotation.x += dy * 0.005
    if (start.current && !moved.current) {
      const mx = e.clientX - start.current.x
      const my = e.clientY - start.current.y
      if (Math.hypot(mx, my) > 5) moved.current = true
    }
  }

  const color = hovered || active ? 0xff6abf : 0xff4fad
  return (
    <Float speed={quality === 'low' ? 0.6 : 1} rotationIntensity={quality === 'low' ? 0.25 : 0.4} floatIntensity={quality === 'low' ? 0.4 : 0.6}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerMove={onMove}
        onPointerCancel={onUp}
      >
        <icosahedronGeometry args={[1.35, 0]} />
        <meshPhysicalMaterial color={color} roughness={0.25} transmission={0.75} thickness={0.55} metalness={0.1} clearcoat={0.5} emissive={color} emissiveIntensity={active ? 0.25 : 0.08} />
      </mesh>
    </Float>
  )
}

export default function HeroCanvas({ quality, onQuality }: { quality: 'high' | 'low'; onQuality: (q: 'high' | 'low') => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={quality === 'low' ? [1, 1.25] : [1, 1.6]}
      gl={{ antialias: false, powerPreference: 'low-power', alpha: true, stencil: false }}
    >
      <PerformanceMonitor
        onDecline={() => onQuality('low')}
        onIncline={() => onQuality('high')}
      />
      <color attach="background" args={[0x0f0f12]} />
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 4, 4]} intensity={45} color={0xff4fad} distance={9} />
      <GlowCrystal quality={quality} />
      {quality === 'high' && (
        <EffectComposer>
          <Bloom intensity={0.5} luminanceThreshold={0.18} luminanceSmoothing={0.45} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
