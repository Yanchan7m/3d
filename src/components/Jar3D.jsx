import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'
import { Bottle, useBottleGeometry, useLabelTexture } from './bottleParts.jsx'

function JarModel({ progress, dark }) {
  const spin = useRef()
  const bob = useRef()
  const labelTex = useLabelTexture(dark)
  const geo = useBottleGeometry()
  const bg = dark ? '#16130e' : '#ffffff'

  useFrame((state) => {
    const t = progress?.get?.() ?? 0
    if (spin.current) spin.current.rotation.y = THREE.MathUtils.lerp(-0.75, 0.75, t)
    if (bob.current) bob.current.position.y = -0.15 + Math.sin(state.clock.elapsedTime * 0.9) * 0.045
  })

  return (
    <group ref={bob} position={[0, -0.15, 0]}>
      <group ref={spin}>
        <Bottle premium dark={dark} bg={bg} labelTex={labelTex} geometry={geo} />
      </group>
    </group>
  )
}

export default function Jar3D({ progress, dark = false, height = '100%', camZ = 5.9 }) {
  return (
    <Canvas
      flat
      style={{ height, width: '100%' }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      camera={{ position: [0, 0.1, camZ], fov: 34 }}
    >
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} />
      <directionalLight position={[-5, 2, -3]} intensity={0.35} color="#fff4e0" />

      <JarModel progress={progress} dark={dark} />

      <Environment resolution={256}>
        <Lightformer intensity={2.2} form="rect" position={[0, 3, 1.5]} scale={[5, 5, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer intensity={2.4} form="rect" position={[-3, 0.5, 2.5]} scale={[1.2, 5, 1]} />
        <Lightformer intensity={2.4} form="rect" position={[3, 0.5, 2.5]} scale={[1.2, 5, 1]} />
        <Lightformer intensity={1.1} form="rect" position={[0, 0, -4]} scale={[6, 6, 1]} />
        <Lightformer intensity={1.4} form="ring" color="#fff1d8" position={[2, 3, -2]} scale={3} />
      </Environment>

      <ContactShadows position={[0, -1.18, 0]} opacity={dark ? 0.5 : 0.3} scale={6} blur={2.8} far={3} color="#3a260a" />
    </Canvas>
  )
}
