import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import { Pill, useLabelTexture } from './bottleParts.jsx'

export const CONFIGS = [
  { key: 'ambre', name: 'Ambre (verre)', profile: 'std', mat: 'amber', lid: 'gold', labelDark: false },
  { key: 'clair', name: 'Verre clair', profile: 'std', mat: 'clear', lid: 'gold', labelDark: false },
  { key: 'depoli', name: 'Verre dépoli', profile: 'std', mat: 'frost', lid: 'gold', labelDark: false },
  { key: 'blanc', name: 'Blanc mat', profile: 'std', mat: 'white', lid: 'gold', labelDark: false },
  { key: 'noir', name: 'Noir premium', profile: 'std', mat: 'black', lid: 'gold', labelDark: true },
  { key: 'vert', name: 'Verre vert', profile: 'std', mat: 'green', lid: 'gold', labelDark: false },
  { key: 'kraft', name: 'Terre / kraft', profile: 'wide', mat: 'kraft', lid: 'wood', labelDark: false },
  { key: 'elance', name: 'Ambre élancé', profile: 'tall', mat: 'amber', lid: 'gold', labelDark: false },
]

const BASE = [
  [0.001, -0.98], [0.72, -0.98], [0.9, -0.9], [0.95, -0.72], [0.95, 0.5],
  [0.93, 0.66], [0.7, 0.86], [0.52, 0.98], [0.5, 1.12], [0.53, 1.2], [0.53, 1.28],
]
const SCALE = { std: [1, 1], tall: [0.82, 1.18], wide: [1.18, 0.82] }

function useProfileGeometry(profile) {
  return useMemo(() => {
    const [xs, ys] = SCALE[profile] || SCALE.std
    const pts = BASE.map(([x, y]) => new THREE.Vector2(x * xs, y * ys))
    return new THREE.LatheGeometry(pts, 96)
  }, [profile])
}

function usePills() {
  return useMemo(() => {
    const rows = [{ y: -0.72, n: 5, rad: 0.55 }, { y: -0.48, n: 5, rad: 0.5 }, { y: -0.26, n: 4, rad: 0.44 }]
    const arr = []
    let s = 7
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
    rows.forEach((row) => {
      for (let i = 0; i < row.n; i++) {
        const a = (i / row.n) * Math.PI * 2 + rnd() * 0.8
        const rad = row.rad * (0.3 + rnd() * 0.6)
        arr.push({ position: [Math.cos(a) * rad, row.y, Math.sin(a) * rad], rotation: [rnd() * 3, rnd() * 3, rnd() * 3], scale: 0.9 + rnd() * 0.2, key: `${row.y}-${i}` })
      }
    })
    return arr
  }, [])
}

function GlassMaterial({ mat }) {
  const g = { transparent: true, roughness: 0.04, metalness: 0, ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.35 }
  if (mat === 'amber') return <meshPhysicalMaterial {...g} color="#c67d22" opacity={0.52} />
  if (mat === 'clear') return <meshPhysicalMaterial {...g} color="#eef3f0" opacity={0.18} />
  if (mat === 'frost') return <meshPhysicalMaterial {...g} color="#ece9e2" opacity={0.64} roughness={0.4} clearcoatRoughness={0.28} />
  if (mat === 'green') return <meshPhysicalMaterial {...g} color="#5f7f4a" opacity={0.5} />
  if (mat === 'white') return <meshStandardMaterial color="#f3efe7" roughness={0.5} metalness={0} envMapIntensity={1} />
  if (mat === 'black') return <meshStandardMaterial color="#26221c" roughness={0.42} metalness={0.15} envMapIntensity={1.1} />
  if (mat === 'kraft') return <meshStandardMaterial color="#b79a70" roughness={0.85} metalness={0} envMapIntensity={0.8} />
  return <meshStandardMaterial color="#cccccc" />
}

function LidMaterial({ lid }) {
  if (lid === 'gold') return <meshStandardMaterial color="#c69a4e" metalness={0.95} roughness={0.3} envMapIntensity={1.1} />
  if (lid === 'wood') return <meshStandardMaterial color="#6f5033" metalness={0.05} roughness={0.7} />
  if (lid === 'black') return <meshStandardMaterial color="#2a2622" metalness={0.3} roughness={0.4} />
  return <meshStandardMaterial color="#eae6dd" metalness={0.1} roughness={0.5} />
}

function VariantBottle({ config, labelLight, labelDark, transparentGlass }) {
  const geo = useProfileGeometry(config.profile)
  const pills = usePills()
  const [xs, ys] = SCALE[config.profile] || SCALE.std
  const topY = 1.28 * ys
  const lidR = 0.62 * xs
  const labelTex = config.labelDark ? labelDark : labelLight

  return (
    <group rotation={[0, 0.32, 0]}>
      {transparentGlass && pills.map((p) => (
        <Pill key={p.key} position={p.position} rotation={p.rotation} scale={p.scale} />
      ))}

      <mesh geometry={geo}>
        <GlassMaterial mat={config.mat} />
      </mesh>

      <group position={[0, topY + 0.06, 0]}>
        <mesh>
          <cylinderGeometry args={[lidR, lidR, 0.44, 64]} />
          <LidMaterial lid={config.lid} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[lidR * 1.02, lidR * 1.02, 0.34, 96, 1, true]} />
          <LidMaterial lid={config.lid} />
        </mesh>
      </group>

      <mesh position={[0, -0.02 * ys, 0]}>
        <cylinderGeometry args={[0.965 * xs, 0.965 * xs, 0.82 * ys, 64, 1, true, -1.12, 2.24]} />
        <meshStandardMaterial map={labelTex} roughness={0.55} side={THREE.FrontSide} emissive="#ffffff" emissiveMap={labelTex} emissiveIntensity={0.12} />
      </mesh>
    </group>
  )
}

export default function VariantScene({ config }) {
  const labelLight = useLabelTexture(false)
  const labelDark = useLabelTexture(true)
  const transparentGlass = ['amber', 'clear', 'frost', 'green'].includes(config.mat)

  return (
    <Canvas flat dpr={[1, 2]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0.15, 6.4], fov: 32 }} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} />
      <directionalLight position={[-5, 2, -3]} intensity={0.4} color="#fff4e0" />
      <VariantBottle config={config} labelLight={labelLight} labelDark={labelDark} transparentGlass={transparentGlass} />
      <Environment resolution={128}>
        <Lightformer intensity={2.2} form="rect" position={[0, 3, 1.5]} scale={[5, 5, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer intensity={2.4} form="rect" position={[-3.5, 0.5, 2.5]} scale={[1.3, 5, 1]} />
        <Lightformer intensity={2.4} form="rect" position={[3.5, 0.5, 2.5]} scale={[1.3, 5, 1]} />
        <Lightformer intensity={1} form="rect" position={[0, 0, -4]} scale={[6, 6, 1]} />
      </Environment>
      <ContactShadows position={[0, -1.15, 0]} opacity={0.24} scale={6} blur={2.6} far={3} color="#3a260a" />
    </Canvas>
  )
}

export function VariantsBoard() {
  return (
    <div className="board">
      {CONFIGS.map((c, i) => (
        <div className="cell" key={c.key}>
          <div className="cbox"><VariantScene config={c} /></div>
          <div className="cap"><b>{i + 1}.</b> {c.name}</div>
        </div>
      ))}
    </div>
  )
}
