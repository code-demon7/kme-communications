import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function makeGlow() {
  const s = 128
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.22, 'rgba(190,245,255,0.9)')
  g.addColorStop(0.55, 'rgba(80,221,245,0.28)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  const t = new THREE.CanvasTexture(c)
  t.needsUpdate = true
  return t
}

function SignalNetwork() {
  const group = useRef()
  const core = useRef()
  const { camera, pointer } = useThree()

  const { nodePositions, linePositions } = useMemo(() => {
    const N = 150
    const R = 2.35
    const pts = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const th = golden * i
      const jitter = 0.86 + ((i * 37) % 13) / 46
      pts.push(new THREE.Vector3(Math.cos(th) * r * R * jitter, y * R * jitter, Math.sin(th) * r * R * jitter))
    }
    const positions = new Float32Array(N * 3)
    pts.forEach((p, i) => { positions[i * 3] = p.x; positions[i * 3 + 1] = p.y; positions[i * 3 + 2] = p.z })

    const edges = []
    for (let i = 0; i < N; i++) {
      let links = 0
      for (let j = i + 1; j < N && links < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.82) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
          links++
        }
      }
    }
    return { nodePositions: positions, linePositions: new Float32Array(edges) }
  }, [])

  const glow = useMemo(makeGlow, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
    if (group.current) {
      group.current.rotation.y += delta * 0.075
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.24 + scroll * 0.3, 0.045)
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, pointer.x * 0.14, 0.045)
    }
    if (core.current) {
      core.current.rotation.y -= delta * 0.18
      core.current.rotation.x += delta * 0.05
      core.current.position.y = Math.sin(t * 0.6) * 0.06
    }
    camera.position.z = 6.9 - scroll * 2.1
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.5, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -pointer.y * 0.35 + scroll * 0.5, 0.05)
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodePositions.length / 3} array={nodePositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial map={glow} size={0.17} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} color={'#9fe9ff'} />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color={'#50DDF5'} transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>

      <mesh ref={core}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshStandardMaterial color={'#12263c'} metalness={0.85} roughness={0.22} emissive={'#0d3552'} emissiveIntensity={0.55} flatShading />
      </mesh>

      <mesh scale={0.99}>
        <icosahedronGeometry args={[0.86, 1]} />
        <meshBasicMaterial color={'#50DDF5'} wireframe transparent opacity={0.22} />
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.7, i * 1.1, i * 0.4]}>
          <torusGeometry args={[1.35 + i * 0.3, 0.0045, 6, 140]} />
          <meshBasicMaterial color={i === 1 ? '#1677FF' : '#50DDF5'} transparent opacity={0.5} />
        </mesh>
      ))}

      <mesh>
        <sphereGeometry args={[2.9, 32, 32]} />
        <meshBasicMaterial color={'#1677FF'} transparent opacity={0.03} side={THREE.BackSide} />
      </mesh>

      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={55} distance={16} color={'#1677FF'} />
      <pointLight position={[-4, -2, 3]} intensity={38} distance={16} color={'#50DDF5'} />
      <pointLight position={[0, -4, -4]} intensity={26} distance={14} color={'#8fb6ff'} />
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6.9], fov: 42, near: 0.1, far: 60 }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <SignalNetwork />
    </Canvas>
  )
}
