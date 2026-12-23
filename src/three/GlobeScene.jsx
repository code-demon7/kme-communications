import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { offices } from '../data/site.js'

function latLonToVec3(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

const R = 1.75

function Atmosphere() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 vN; varying vec3 vP;
      void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vP = mv.xyz; gl_Position = projectionMatrix * mv; }
    `,
    fragmentShader: `
      varying vec3 vN; varying vec3 vP;
      void main(){
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(-vP))), 2.6);
        gl_FragColor = vec4(0.31, 0.87, 0.96, f * 0.7);
      }
    `
  }), [])
  return <mesh scale={1.16}><sphereGeometry args={[R, 48, 48]} /><primitive object={mat} attach="material" /></mesh>
}

function Markers({ active, onHover }) {
  const [hovered, setHovered] = useState(-1)
  return (
    <group>
      {offices.map((o, i) => {
        const p = latLonToVec3(o.lat, o.lon, R)
        const out = p.clone().normalize().multiplyScalar(0.16)
        const isOn = active === i || hovered === i
        return (
          <group key={o.city} position={p}>
            <mesh
              onPointerOver={(e) => { e.stopPropagation(); setHovered(i); onHover && onHover(i) }}
              onPointerOut={(e) => { e.stopPropagation(); setHovered(-1); onHover && onHover(-1) }}
            >
              <sphereGeometry args={[isOn ? 0.062 : 0.038, 16, 16]} />
              <meshBasicMaterial color={isOn ? '#ffffff' : '#50DDF5'} toneMapped={false} />
            </mesh>
            <mesh position={[out.x * 0.5, out.y * 0.5, out.z * 0.5]}>
              <cylinderGeometry args={[0.004, 0.004, 0.16, 6]} />
              <meshBasicMaterial color={'#50DDF5'} transparent opacity={isOn ? 0.95 : 0.45} />
            </mesh>
            <mesh position={[0, 0, 0]} scale={isOn ? 3.2 : 2.2}>
              <sphereGeometry args={[0.038, 12, 12]} />
              <meshBasicMaterial color={'#50DDF5'} transparent opacity={isOn ? 0.45 : 0.22} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function Globe({ active, onHover }) {
  const group = useRef()
  const { pointer } = useThree()
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.11
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -0.62 + pointer.y * 0.3, 0.05)
  })
  return (
    <group ref={group} rotation={[-0.62, -2.11, 0]}>
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshStandardMaterial color={'#0A1A2E'} emissive={'#071f33'} emissiveIntensity={0.6} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh scale={1.002}>
        <sphereGeometry args={[R, 24, 16]} />
        <meshBasicMaterial color={'#50DDF5'} wireframe transparent opacity={0.09} />
      </mesh>
      <Markers active={active} onHover={onHover} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 2, 4]} intensity={30} distance={14} color={'#9fd8ff'} />
      <pointLight position={[-4, -1, -3]} intensity={16} distance={14} color={'#1677FF'} />
    </group>
  )
}

export default function GlobeScene({ active = -1, onHover }) {
  return (
    <Canvas
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 7.4], fov: 34, near: 0.1, far: 60 }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Globe active={active} onHover={onHover} />
    </Canvas>
  )
}
