import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Jar3D from './Jar3D.jsx'
import { useDarkMode } from '../useTheme.js'

function FloatIng({ progress, at, className, name, note, centered }) {
  const opacity = useTransform(progress, [at - 0.2, at, at + 0.2], [0, 1, 0])
  const y = useTransform(progress, [at - 0.25, at + 0.25], [70, -70])
  const style = centered ? { opacity, y, x: '-50%' } : { opacity, y }
  return (
    <motion.div className={`float-ing ${className}`} style={style}>
      <div className="fi-name">{name}</div>
      <div className="fi-note">{note}</div>
    </motion.div>
  )
}

export default function Product3D() {
  const dark = useDarkMode()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="produit" ref={ref}>
      <div className="rotate-track">
        <div className="rotate-sticky">
          <div className="rotate-eyebrow">
            <div className="label">Le produit</div>
            <h2>Une formule. Trois racines.</h2>
          </div>

          <FloatIng progress={scrollYProgress} at={0.22} className="left" name="Curcuma" note="Racine dorée" />
          <FloatIng progress={scrollYProgress} at={0.5} className="right" name="Shiitaké" note="Champignon adaptogène" />
          <FloatIng progress={scrollYProgress} at={0.8} className="bottom" name="Maca" note="Racine des Andes" centered />

          <div className="canvas-holder">
            <Jar3D progress={scrollYProgress} dark={dark} camZ={7.4} />
          </div>

          <div className="scroll-rail"><motion.div style={{ scaleX: railScale }} /></div>
        </div>
      </div>
    </section>
  )
}
