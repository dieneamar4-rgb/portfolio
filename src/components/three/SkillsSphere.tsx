import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { allSkills } from '../../data/skills'

type Props = { reducedMotion: boolean; active: boolean; isMobile: boolean }

const RADIUS = 2.6
const tmp = new THREE.Vector3()

/** Répartit `n` points uniformément sur une sphère (spirale de Fibonacci). */
function fibonacciSphere(n: number, radius: number) {
  const points: THREE.Vector3[] = []
  const offset = 2 / n
  const increment = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = i * offset - 1 + offset / 2
    const r = Math.sqrt(1 - y * y)
    const phi = i * increment
    points.push(new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r).multiplyScalar(radius))
  }
  return points
}

/** Crée une texture de texte (canvas 2D) pour un label de la sphère. */
function makeLabelTexture(text: string, color: string) {
  const fontSize = 64
  const font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  ctx.font = font
  const pad = 24
  canvas.width = Math.ceil(ctx.measureText(text).width) + pad * 2
  canvas.height = fontSize + pad * 2
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = color
  ctx.shadowBlur = 18
  ctx.fillStyle = color
  ctx.fillText(text, canvas.width / 2, canvas.height / 2)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return { texture, aspect: canvas.width / canvas.height }
}

const LABEL_HEIGHT = 0.36

function Word({ position, name, color }: { position: THREE.Vector3; name: string; color: string }) {
  const sprite = useRef<THREE.Sprite>(null)
  const { texture, aspect } = useMemo(() => makeLabelTexture(name, color), [name, color])
  useEffect(() => () => texture.dispose(), [texture])

  // Les mots à l'arrière deviennent plus petits et transparents (profondeur)
  useFrame(() => {
    if (!sprite.current) return
    sprite.current.getWorldPosition(tmp)
    const depth = (tmp.z + RADIUS) / (RADIUS * 2) // 0 = derrière, 1 = devant
    const k = 0.7 + depth * 0.45
    sprite.current.scale.set(LABEL_HEIGHT * aspect * k, LABEL_HEIGHT * k, 1)
    ;(sprite.current.material as THREE.SpriteMaterial).opacity = 0.15 + depth * 0.85
  })

  return (
    <sprite ref={sprite} position={position}>
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </sprite>
  )
}

function Cloud({ spin }: { spin: boolean }) {
  const points = useMemo(() => fibonacciSphere(allSkills.length, RADIUS), [])
  const group = useRef<THREE.Group>(null)
  // Sur mobile (sans OrbitControls), la sphère tourne seule
  useFrame((_, delta) => {
    if (spin && group.current) group.current.rotation.y += delta * 0.25
  })
  return (
    <group ref={group}>
      {allSkills.map((s, i) => (
        <Word key={s.name} position={points[i]} name={s.name} color={s.color} />
      ))}
      <mesh>
        <icosahedronGeometry args={[RADIUS * 0.92, 2]} />
        <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

export default function SkillsSphere({ reducedMotion, active, isMobile }: Props) {
  // On attend les polices pour dessiner les labels avec JetBrains Mono
  const [fontsReady, setFontsReady] = useState(false)
  useEffect(() => {
    let alive = true
    document.fonts.load('500 64px "JetBrains Mono"').finally(() => alive && setFontsReady(true))
    return () => {
      alive = false
    }
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      {fontsReady && <Cloud spin={isMobile && !reducedMotion} />}
      {/* OrbitControls bloque le scroll tactile : desktop uniquement */}
      {!isMobile && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={1.2}
          enableDamping
          rotateSpeed={0.6}
        />
      )}
    </Canvas>
  )
}
