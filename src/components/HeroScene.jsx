import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'
import { Bottle, useBottleGeometry, useLabelTexture } from './bottleParts.jsx'

const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2) }
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/* One bottle that flies in from deep space, overshoots, then settles + idles. */
function ArrivingBottle({ index, target, labelTex, geo, dark }) {
  const g = useRef()
  const delay = index * 0.26
  const dur = 1.4

  useFrame((state) => {
    if (!g.current) return
    const e = state.clock.elapsedTime
    const lt = THREE.MathUtils.clamp((e - delay) / dur, 0, 1)
    const k = easeOutBack(lt)
    const kc = easeOutCubic(lt)
    const z = THREE.MathUtils.lerp(-20, target.z, k)
    const x = THREE.MathUtils.lerp(0, target.x, kc)
    const y = THREE.MathUtils.lerp(0.15, target.y, kc)
    const s = THREE.MathUtils.lerp(0.1, target.s, k)
    const settled = lt >= 1
    const bob = settled ? Math.sin(e * 0.9 + index) * 0.035 : 0
    const px = settled ? state.pointer.x * 0.2 : 0
    g.current.position.set(x, y + bob, z)
    const sc = Math.max(0.001, s)
    g.current.scale.setScalar(sc)
    g.current.rotation.y = THREE.MathUtils.lerp(-1.6, target.ry, kc) + px
  })

  return (
    <group ref={g}>
      <Bottle light dark={dark} seed={index + 1} labelTex={labelTex} geometry={geo} />
    </group>
  )
}

export default function HeroScene({ dark = false }) {
  const labelTex = useLabelTexture(dark)
  const geo = useBottleGeometry()

  // Weighted to the right so the headline stays clear on the left.
  // Central bottle dominant; two more arrive behind it.
  const targets = [
    { x: 1.95, y: -0.05, z: 0.8, s: 1.12, ry: 0 },
    { x: 0.55, y: 0.18, z: -1.9, s: 0.66, ry: 0.32 },
    { x: 3.25, y: 0.02, z: -1.3, s: 0.74, ry: -0.28 },
  ]

  return (
    <Canvas
      flat
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0.6, 0.15, 8.6], fov: 34 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} />
      <directionalLight position={[-5, 2, -3]} intensity={0.35} color="#fff4e0" />

      {targets.map((t, i) => (
        <ArrivingBottle key={i} index={i} target={t} labelTex={labelTex} geo={geo} dark={dark} />
      ))}

      <Environment resolution={256}>
        <Lightformer intensity={2.2} form="rect" position={[0, 3, 1.5]} scale={[6, 6, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer intensity={2.4} form="rect" position={[-4, 0.5, 3]} scale={[1.4, 6, 1]} />
        <Lightformer intensity={2.4} form="rect" position={[4, 0.5, 3]} scale={[1.4, 6, 1]} />
        <Lightformer intensity={1.1} form="rect" position={[0, 0, -5]} scale={[8, 8, 1]} />
      </Environment>

      <ContactShadows position={[0, -1.16, 0]} opacity={dark ? 0.44 : 0.24} scale={10} blur={2.8} far={3.4} color="#3a260a" />
    </Canvas>
  )
}
