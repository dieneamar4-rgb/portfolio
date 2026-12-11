import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

type Props = {
  isMobile: boolean
  reducedMotion: boolean
  active: boolean
  onReady?: () => void
}

/** Position normalisée de la souris (-1 → 1), partagée par la scène. */
const mouse = { x: 0, y: 0 }

function Core({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const wire = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!group.current || !wire.current) return
    if (!reducedMotion) {
      wire.current.rotation.x += delta * 0.12
      wire.current.rotation.y += delta * 0.18
    }
    // Parallaxe : la forme suit doucement la souris
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, mouse.x * 0.5, 3, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -mouse.y * 0.35, 3, delta)
  })

  return (
    <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.25, 12]} />
          <MeshDistortMaterial
            color="#5b21b6"
            emissive="#3b0f8a"
            emissiveIntensity={0.6}
            roughness={0.15}
            metalness={0.85}
            distort={0.38}
            speed={reducedMotion ? 0 : 1.8}
          />
        </mesh>
        <mesh ref={wire} scale={1.75}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.55} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Coquille sphérique autour de la scène
      const r = 6 + Math.random() * 14
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y += delta * 0.015
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, mouse.y * 0.1, 2, delta)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#c4b5fd" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

export default function HeroScene({ isMobile, reducedMotion, active, onReady }: Props) {
  useEffect(() => {
    if (isMobile) return
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [isMobile])

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
      frameloop={active ? 'always' : 'never'}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} intensity={60} color="#22d3ee" />
      <pointLight position={[-4, -2, 2]} intensity={50} color="#a855f7" />
      <directionalLight position={[0, 5, 5]} intensity={1} />
      <group position={isMobile ? [0, 1.55, -1.5] : [2.1, 0, 0]} scale={isMobile ? 0.62 : 0.95}>
        <Core reducedMotion={reducedMotion} />
      </group>
      <Particles count={isMobile ? 500 : 1800} reducedMotion={reducedMotion} />
      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.9} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  )
}
