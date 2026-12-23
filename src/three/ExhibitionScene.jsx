import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function makeScreenTexture() {
  const w = 1024, h = 512
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#04101f')
  g.addColorStop(0.45, '#0b2f5c')
  g.addColorStop(0.7, '#0d4a7a')
  g.addColorStop(1, '#04101f')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(80,221,245,0.20)'
  ctx.lineWidth = 1
  for (let x = 0; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke() }
  for (let y = 0; y < h; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }

  const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.5)
  rg.addColorStop(0, 'rgba(80,221,245,0.45)')
  rg.addColorStop(1, 'rgba(80,221,245,0)')
  ctx.fillStyle = rg
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = 'rgba(255,255,255,0.92)'
  ctx.font = '600 92px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('KME', w / 2, h / 2 + 10)
  ctx.font = '400 26px system-ui, sans-serif'
  ctx.fillStyle = 'rgba(221,230,242,0.7)'
  ctx.fillText('LIVE  ·  CONGRESS  ·  EXHIBITION', w / 2, h / 2 + 78)

  const t = new THREE.CanvasTexture(c)
  t.needsUpdate = true
  return t
}

function Booth() {
  const root = useRef()
  const screen = useRef()
  const { camera, pointer } = useThree()
  const tex = useMemo(makeScreenTexture, [])

  useFrame((state, delta) => {
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 2))
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, -0.12 + pointer.x * 0.22 + scroll * 0.4, 0.05)
    }
    if (screen.current) {
      const m = screen.current.material
      if (m) m.emissiveIntensity = 0.85 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08
    }
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 7.6 + pointer.x * 0.9, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 3.5 - pointer.y * 0.5, 0.05)
    camera.lookAt(0, 1.9, 0)
  })

  return (
    <group ref={root} position={[0.4, -0.4, 0]}>
      {/* stage */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[8.4, 0.12, 4.6]} />
        <meshStandardMaterial color={'#0a1524'} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.12, 2.3]}>
        <boxGeometry args={[8.4, 0.06, 0.06]} />
        <meshBasicMaterial color={'#50DDF5'} />
      </mesh>

      {/* LED wall */}
      <mesh ref={screen} position={[0, 2.35, -1.7]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial map={tex} emissiveMap={tex} emissive={'#ffffff'} emissiveIntensity={0.9} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.35, -1.76]}>
        <boxGeometry args={[8.3, 4.3, 0.08]} />
        <meshStandardMaterial color={'#050a12'} metalness={0.8} roughness={0.5} />
      </mesh>

      {/* truss */}
      {[-4.05, 4.05].map((x) => (
        <mesh key={`v${x}`} position={[x, 2.1, 1.1]}>
          <cylinderGeometry args={[0.035, 0.035, 4.2, 8]} />
          <meshStandardMaterial color={'#9fb2c8'} metalness={1} roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 4.18, 1.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 8.1, 8]} />
        <meshStandardMaterial color={'#9fb2c8'} metalness={1} roughness={0.35} />
      </mesh>

      {/* suspended light bars */}
      {[-2.6, 0, 2.6].map((x) => (
        <mesh key={`l${x}`} position={[x, 4.0, 0.4]}>
          <boxGeometry args={[1.6, 0.06, 0.18]} />
          <meshStandardMaterial color={'#dff6ff'} emissive={'#50DDF5'} emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
      ))}

      {/* exhibition towers */}
      {[[-3.1, 0.9], [3.1, 0.9]].map(([x, z], i) => (
        <group key={`t${i}`} position={[x, 0.12, z]}>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[1.1, 1.8, 1.1]} />
            <meshStandardMaterial color={'#0e1c30'} metalness={0.7} roughness={0.35} />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.1, 1.8, 1.1)]} />
            <lineBasicMaterial color={'#50DDF5'} transparent opacity={0.55} />
          </lineSegments>
        </group>
      ))}

      {/* registration counters */}
      {[-1.6, 1.6].map((x) => (
        <mesh key={`c${x}`} position={[x, 0.5, 1.85]}>
          <boxGeometry args={[1.5, 0.9, 0.6]} />
          <meshStandardMaterial color={'#122740'} metalness={0.4} roughness={0.6} />
        </mesh>
      ))}

      <ambientLight intensity={0.35} />
      <pointLight position={[0, 3.4, 3]} intensity={45} distance={18} color={'#9fd8ff'} />
      <pointLight position={[-4, 2, 2]} intensity={30} distance={14} color={'#1677FF'} />
      <pointLight position={[4, 1.6, 1]} intensity={22} distance={12} color={'#50DDF5'} />
      <spotLight position={[0, 6, 2]} angle={0.7} penumbra={0.8} intensity={40} distance={20} color={'#dff3ff'} />
    </group>
  )
}

export default function ExhibitionScene() {
  return (
    <Canvas
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [7.6, 3.5, 11.5], fov: 40, near: 0.1, far: 80 }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Booth />
    </Canvas>
  )
}
