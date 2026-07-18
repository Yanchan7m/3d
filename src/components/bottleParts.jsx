import { useMemo } from 'react'
import * as THREE from 'three'

/* Two-tone supplement capsule — a smooth cylinder with rounded ends. */
export function Pill({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, colors }) {
  const r = 0.11
  const bodyH = 0.34
  const ivory = colors?.[0] || '#f6f0e2'
  const amber = colors?.[1] || '#dda255'
  const half = bodyH / 2
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* ivory half */}
      <mesh position={[0, half / 2, 0]}>
        <cylinderGeometry args={[r, r, half, 24]} />
        <meshStandardMaterial color={ivory} roughness={0.34} metalness={0} envMapIntensity={0.8} />
      </mesh>
      <mesh position={[0, half, 0]}>
        <sphereGeometry args={[r, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={ivory} roughness={0.34} metalness={0} envMapIntensity={0.8} />
      </mesh>
      {/* amber half (slightly wider so it "caps" the ivory, like a real capsule) */}
      <mesh position={[0, -half / 2, 0]}>
        <cylinderGeometry args={[r * 1.02, r * 1.02, half, 24]} />
        <meshStandardMaterial color={amber} roughness={0.3} metalness={0} envMapIntensity={0.9} />
      </mesh>
      <mesh position={[0, -half, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[r * 1.02, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={amber} roughness={0.3} metalness={0} envMapIntensity={0.9} />
      </mesh>
    </group>
  )
}

export function useLabelTexture(dark) {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 640
    const ctx = c.getContext('2d')
    ctx.fillStyle = dark ? '#221d15' : '#fbfaf6'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.textAlign = 'center'
    const cx = c.width / 2

    ctx.fillStyle = dark ? '#e8dcc4' : '#1b1815'
    ctx.font = '600 74px Georgia, serif'
    ctx.letterSpacing = '26px'
    ctx.fillText('R A C I N E', cx + 13, 188)

    ctx.strokeStyle = '#b0803a'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(cx - 44, 248)
    ctx.lineTo(cx + 44, 248)
    ctx.stroke()

    ctx.fillStyle = dark ? '#f3eee3' : '#1b1815'
    ctx.font = '500 110px Georgia, serif'
    ctx.letterSpacing = '2px'
    ctx.fillText('Trois Racines', cx, 384)

    ctx.fillStyle = dark ? '#a99a7d' : '#8a8375'
    ctx.font = '600 38px Helvetica, Arial, sans-serif'
    ctx.letterSpacing = '9px'
    ctx.fillText('CURCUMA · SHIITAKÉ · MACA', cx, 470)
    ctx.fillText('60 GÉLULES', cx, 542)

    const tex = new THREE.CanvasTexture(c)
    tex.anisotropy = 8
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [dark])
}

export function useBottleGeometry() {
  return useMemo(() => {
    const p = [
      [0.001, -0.98], [0.72, -0.98], [0.9, -0.9], [0.95, -0.72], [0.95, 0.5],
      [0.93, 0.66], [0.7, 0.86], [0.52, 0.98], [0.5, 1.12], [0.53, 1.2], [0.53, 1.28],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(p, 128)
  }, [])
}

function usePills(seed, rows) {
  return useMemo(() => {
    const arr = []
    let s = seed
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
    rows.forEach((row) => {
      for (let i = 0; i < row.n; i++) {
        const a = (i / row.n) * Math.PI * 2 + rnd() * 0.8
        const rad = row.rad * (0.3 + rnd() * 0.65)
        arr.push({
          position: [Math.cos(a) * rad, row.y + (rnd() - 0.5) * 0.1, Math.sin(a) * rad],
          rotation: [rnd() * Math.PI, rnd() * Math.PI, rnd() * Math.PI],
          scale: 0.9 + rnd() * 0.25,
          key: `${row.y}-${i}`,
        })
      }
    })
    return arr
  }, [seed, rows])
}

// Clear glass, well filled with distinct capsules (top stays a little clear).
const FULL_ROWS = [
  { y: -0.86, n: 7, rad: 0.66 },
  { y: -0.66, n: 7, rad: 0.7 },
  { y: -0.46, n: 7, rad: 0.68 },
  { y: -0.26, n: 6, rad: 0.62 },
  { y: -0.06, n: 6, rad: 0.56 },
  { y: 0.14, n: 5, rad: 0.48 },
  { y: 0.32, n: 4, rad: 0.38 },
]
const LIGHT_ROWS = [
  { y: -0.84, n: 7, rad: 0.66 },
  { y: -0.62, n: 6, rad: 0.64 },
  { y: -0.4, n: 6, rad: 0.58 },
  { y: -0.18, n: 5, rad: 0.5 },
  { y: 0.02, n: 4, rad: 0.42 },
]

/* A complete bottle: capsules + amber glass + metal lid + curved label.
   premium=true uses refractive MeshTransmissionMaterial (heavier, one hero bottle);
   premium=false uses a light translucent amber (cheap, good for several bottles). */
export function Bottle({ premium = false, dark = false, bg, labelTex, geometry, seed = 1, light = false }) {
  const pills = usePills(seed, light ? LIGHT_ROWS : FULL_ROWS)
  const glassColor = useMemo(() => new THREE.Color('#eef2ef'), [])

  return (
    <group>
      {pills.map((p) => (
        <Pill key={p.key} position={p.position} rotation={p.rotation} scale={p.scale} />
      ))}

      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={glassColor}
          transparent
          opacity={premium ? 0.22 : 0.2}
          transmission={0}
          roughness={0.03}
          metalness={0}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.03}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* metal lid */}
      <group position={[0, 1.34, 0]}>
        <mesh>
          <cylinderGeometry args={[0.62, 0.62, 0.44, 64]} />
          <meshStandardMaterial color="#c69a4e" metalness={0.95} roughness={0.3} envMapIntensity={1.1} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.635, 0.635, 0.34, 128, 1, true]} />
          <meshStandardMaterial color="#a87f34" metalness={0.9} roughness={0.5} envMapIntensity={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.55, 0.62, 0.05, 64]} />
          <meshStandardMaterial color="#d4ab60" metalness={0.95} roughness={0.25} envMapIntensity={1.2} />
        </mesh>
      </group>

      {/* curved front label */}
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[0.965, 0.965, 0.82, 64, 1, true, -1.12, 2.24]} />
        <meshStandardMaterial
          map={labelTex}
          roughness={0.55}
          metalness={0}
          side={THREE.FrontSide}
          envMapIntensity={0.4}
          emissive="#ffffff"
          emissiveMap={labelTex}
          emissiveIntensity={0.14}
        />
      </mesh>
    </group>
  )
}
