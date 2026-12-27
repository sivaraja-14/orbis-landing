import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useInView, usePrefersReducedMotion } from '../hooks'

const POSITIONS: [number, number, number][] = [
  [-1.8, 0, 0.35],
  [-0.6, 0.16, -0.15],
  [0.6, 0.16, -0.15],
  [1.8, 0, 0.35],
]

function Station({
  index,
  position,
  active,
  reduced,
}: {
  index: number
  position: [number, number, number]
  active: number
  reduced: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const gem = useRef<THREE.Group>(null)
  const isActive = index === active
  const isDone = index < active
  const scaleVec = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const ease = 1 - Math.pow(0.001, Math.min(delta, 0.05))
    const target = isActive ? 1.16 + Math.sin(t * 2.2) * 0.02 : isDone ? 0.96 : 0.9
    group.current.scale.lerp(scaleVec.setScalar(target), ease)
    group.current.position.y = position[1] + (isActive && !reduced ? Math.sin(t * 1.6) * 0.05 : 0)
    const rotTarget = isActive && !reduced ? t * 0.4 : 0
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, rotTarget, 0.05)
    if (ring.current) ring.current.rotation.z = t * 0.6
    if (gem.current) {
      gem.current.rotation.y = reduced ? 0.5 : t * 0.9
      gem.current.rotation.x = Math.sin(t * 0.7) * 0.35
    }
  })

  return (
    <group position={position}>
      <group ref={group} scale={0.88}>
        <RoundedBox args={[0.86, 0.86, 0.86]} radius={0.15} smoothness={5}>
          <meshPhysicalMaterial
            color={isActive ? '#d4ff4f' : isDone ? '#3d4a16' : '#1b1f1b'}
            metalness={isActive ? 0.55 : 0.9}
            roughness={isActive ? 0.18 : 0.28}
            clearcoat={1}
            clearcoatRoughness={0.15}
            emissive={isActive ? '#9fd400' : '#000000'}
            emissiveIntensity={isActive ? 0.35 : 0}
            envMapIntensity={isActive ? 1.1 : isDone ? 1.0 : 0.7}
          />
        </RoundedBox>

        {isActive && (
          <>
            <mesh ref={ring} rotation={[0.95, 0.25, 0]}>
              <torusGeometry args={[0.74, 0.015, 12, 96]} />
              <meshBasicMaterial color="#d4ff4f" toneMapped={false} />
            </mesh>
            <pointLight color="#c8ff3a" intensity={26} distance={4.5} decay={2} />
          </>
        )}
      </group>

      <group ref={gem} position={[0, 0.02, 0.46]}>
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial
            color={isActive ? '#f3ffc9' : isDone ? '#9bb82f' : '#3b4038'}
            emissive={isActive ? '#d4ff4f' : isDone ? '#7c9228' : '#141613'}
            emissiveIntensity={isActive ? 2.6 : isDone ? 0.9 : 0.35}
            roughness={0.22}
            metalness={0.3}
            toneMapped={false}
          />
        </mesh>
      </group>

      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.32, 48]} />
        <meshBasicMaterial
          color={isActive ? '#d4ff4f' : '#585d53'}
          transparent
          opacity={isActive ? 0.9 : 0.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function Pulses({
  curve,
  reduced,
}: {
  curve: THREE.CatmullRomCurve3
  reduced: boolean
}) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const vec = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((mesh, index) => {
      if (!mesh) return
      const progress = (t * (reduced ? 0.015 : 0.085) + index / 6) % 1
      curve.getPointAt(progress, vec)
      mesh.position.copy(vec)
      const pulse = 0.75 + Math.sin(progress * Math.PI) * 0.45
      mesh.scale.setScalar(pulse)
    })
  })

  return (
    <>
      {Array.from({ length: 6 }).map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            refs.current[index] = node
          }}
        >
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#d4ff4f" toneMapped={false} />
        </mesh>
      ))}
    </>
  )
}

function Rig({ stage, reduced }: { stage: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        POSITIONS.map((p) => new THREE.Vector3(...p)),
        false,
        'catmullrom',
        0.45,
      ),
    [],
  )

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return
    const ease = 1 - Math.pow(0.002, Math.min(delta, 0.05))
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.current.x * 0.12, ease)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.27 + pointer.current.y * 0.06, ease)
  })

  return (
    <group ref={group} rotation={[0.27, 0, 0]}>
      <mesh>
        <tubeGeometry args={[curve, 96, 0.014, 8, false]} />
        <meshStandardMaterial color="#4c5147" metalness={0.7} roughness={0.35} envMapIntensity={0.8} />
      </mesh>
      <Pulses curve={curve} reduced={reduced} />
      {POSITIONS.map((position, index) => (
        <Station
          key={index}
          index={index}
          position={position}
          active={stage}
          reduced={reduced}
        />
      ))}
    </group>
  )
}

function PipelineContent({ stage, reduced }: { stage: number; reduced: boolean }) {
  const { size } = useThree()
  const fit = Math.min(1, Math.max(0.74, size.width / size.height / 1.38))

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 5, 5]} intensity={2.2} color="#fff7e6" />
      <directionalLight position={[-4, 1, 3]} intensity={1.1} color="#c8ff3a" />
      <group scale={fit}>
        <Rig stage={stage} reduced={reduced} />
      </group>
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={5}
          color="#f5f1e6"
          position={[0, 4, 3]}
          scale={[8, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#d4ff4f"
          position={[-4, 1, 2]}
          scale={[4, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color="#ff7a45"
          position={[4, -1, 2]}
          scale={[3, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[0, -3, 3]}
          scale={[9, 3, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  )
}

export default function PipelineScene({ stage }: { stage: number }) {
  const { ref, inView } = useInView<HTMLDivElement>('120px')
  const reduced = usePrefersReducedMotion()

  return (
    <div className="scene-root" ref={ref}>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 7.3], fov: 34 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <PipelineContent stage={stage} reduced={reduced} />
        </Suspense>
      </Canvas>
    </div>
  )
}
