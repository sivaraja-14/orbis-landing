import { Suspense, useEffect, useRef, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useInView, usePrefersReducedMotion } from '../hooks'

type OrbitNode = {
  angle: number
  size: number
  color: string
  glow?: boolean
}

type OrbitDef = {
  radius: number
  tube: number
  color: string
  metalness: number
  roughness: number
  rotation: [number, number, number]
  speed: number
  arc?: number
  emissive?: string
  emissiveIntensity?: number
  envMapIntensity?: number
  nodes?: OrbitNode[]
}

const orbits: OrbitDef[] = [
  {
    radius: 1.36,
    tube: 0.065,
    color: '#e6e8dc',
    metalness: 1,
    roughness: 0.14,
    rotation: [1.2, 0.2, 0.35],
    speed: 0.3,
    envMapIntensity: 1.5,
    nodes: [
      { angle: 0.7, size: 0.13, color: '#f2efe2' },
      { angle: 2.7, size: 0.09, color: '#d4ff4f', glow: true },
      { angle: 4.6, size: 0.065, color: '#f2efe2' },
    ],
  },
  {
    radius: 1.74,
    tube: 0.095,
    color: '#202421',
    metalness: 0.92,
    roughness: 0.26,
    rotation: [0.42, 1.0, -0.15],
    speed: -0.2,
    nodes: [
      { angle: 1.2, size: 0.1, color: '#d4ff4f', glow: true },
      { angle: 3.9, size: 0.08, color: '#e8eadd' },
    ],
  },
  {
    radius: 2.02,
    tube: 0.02,
    color: '#0e1208',
    metalness: 0.3,
    roughness: 0.3,
    rotation: [1.32, -0.3, 0.95],
    speed: 0.1,
    emissive: '#d4ff4f',
    emissiveIntensity: 2.2,
  },
  {
    radius: 2.38,
    tube: 0.013,
    color: '#8b9084',
    metalness: 0.9,
    roughness: 0.28,
    rotation: [0.32, 1.28, 0.5],
    speed: 0.07,
    arc: Math.PI * 1.55,
    envMapIntensity: 1.2,
  },
  {
    radius: 2.55,
    tube: 0.013,
    color: '#1a0c06',
    metalness: 0.3,
    roughness: 0.3,
    rotation: [1.05, 0.55, -0.7],
    speed: -0.09,
    arc: Math.PI * 0.5,
    emissive: '#ff7a45',
    emissiveIntensity: 2,
  },
]

function Orbit({ def, reduced }: { def: OrbitDef; reduced: boolean }) {
  const spin = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!spin.current) return
    spin.current.rotation.z += delta * def.speed * (reduced ? 0.12 : 1)
  })

  return (
    <group rotation={def.rotation}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[def.radius, def.tube, 20, 220, def.arc ?? Math.PI * 2]} />
          <meshPhysicalMaterial
            color={def.color}
            metalness={def.metalness}
            roughness={def.roughness}
            emissive={def.emissive ?? '#000000'}
            emissiveIntensity={def.emissiveIntensity ?? 0}
            envMapIntensity={def.envMapIntensity ?? 1}
            toneMapped={!def.emissive}
          />
        </mesh>
        {def.nodes?.map((node, index) => (
          <group key={index} rotation={[0, 0, node.angle]}>
            <mesh position={[def.radius, 0, 0]}>
              <sphereGeometry args={[node.size, 24, 24]} />
              <meshStandardMaterial
                color={node.color}
                metalness={node.glow ? 0.25 : 1}
                roughness={node.glow ? 0.25 : 0.14}
                emissive={node.glow ? node.color : '#000000'}
                emissiveIntensity={node.glow ? 2.8 : 0}
                envMapIntensity={1.5}
                toneMapped={!node.glow}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

function Core({ reduced }: { reduced: boolean }) {
  const core = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!core.current) return
    const t = state.clock.elapsedTime
    if (!reduced) {
      core.current.rotation.y += delta * 0.24
      core.current.rotation.x += delta * 0.07
    }
    core.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.025)
  })

  return (
    <group ref={core}>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshPhysicalMaterial
          color="#edf4dc"
          metalness={0.95}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={2.2}
          iridescence={1}
          iridescenceIOR={1.8}
          iridescenceThicknessMinimum={120}
          iridescenceThicknessMaximum={520}
        />
      </mesh>
      <mesh scale={1.46}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial color="#d4ff4f" wireframe transparent opacity={0.16} toneMapped={false} />
      </mesh>
      <mesh scale={1.8} rotation={[0.4, 0.2, 0.3]}>
        <icosahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color="#d4ff4f" wireframe transparent opacity={0.07} toneMapped={false} />
      </mesh>
    </group>
  )
}

type Pointer = RefObject<{ x: number; y: number }>

function Gyroscope({ pointer, reduced }: { pointer: Pointer; reduced: boolean }) {
  const outer = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const safeDelta = Math.min(delta, 0.05)
    const ease = 1 - Math.pow(0.002, safeDelta)

    if (outer.current) {
      outer.current.rotation.y = THREE.MathUtils.lerp(
        outer.current.rotation.y,
        pointer.current.x * 0.42,
        ease,
      )
      outer.current.rotation.x = THREE.MathUtils.lerp(
        outer.current.rotation.x,
        -pointer.current.y * 0.24,
        ease,
      )
    }

    if (body.current) {
      body.current.position.y = reduced ? 0 : Math.sin(t * 0.8) * 0.06
      if (!reduced) {
        body.current.rotation.y = Math.sin(t * 0.16) * 0.3
        body.current.rotation.z = Math.sin(t * 0.11) * 0.07
      }
    }
  })

  return (
    <group ref={outer}>
      <group ref={body}>
        <Core reduced={reduced} />
        {orbits.map((orbit) => (
          <Orbit key={orbit.radius} def={orbit} reduced={reduced} />
        ))}
        <pointLight color="#d4ff4f" intensity={26} distance={6} decay={2} />
        <pointLight color="#ff7a45" intensity={16} distance={5} decay={2} position={[2.2, -1.6, 2]} />
      </group>
    </group>
  )
}

function Scene() {
  const pointer = useRef({ x: 0, y: 0 })
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} color="#fff8e8" />
      <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#c8ff3a" />
      <Gyroscope pointer={pointer} reduced={reduced} />
      <Sparkles
        count={70}
        scale={[7, 6, 4]}
        size={1.8}
        speed={reduced ? 0 : 0.25}
        opacity={0.5}
        color="#e9eddc"
        noise={0.6}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={6}
          color="#f6f2e8"
          position={[0, 4, 3]}
          scale={[9, 2.2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={5}
          color="#d4ff4f"
          position={[-4.5, 1.5, 2]}
          scale={4.5}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#ff7a45"
          position={[4.5, -1, 2]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#e9f5c9"
          position={[0, -4.5, 2]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={3}
          color="#ffffff"
          position={[0, 0, 5]}
          scale={2.5}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  )
}

export default function HeroScene() {
  const { ref, inView } = useInView<HTMLDivElement>('80px')

  return (
    <div className="scene-root" ref={ref}>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9.1], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
