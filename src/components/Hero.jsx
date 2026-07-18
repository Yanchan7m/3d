import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import HeroScene from './HeroScene.jsx'
import { useDarkMode } from '../useTheme.js'
import { useAssetAvailable } from '../useAsset.js'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5 + i * 0.1, ease: [0.2, 0.7, 0.2, 1] } }),
}

function HeroCopy({ onAdd, onVideo }) {
  return (
    <motion.div initial="hidden" animate="show">
      <motion.div className={`hero-eyebrow label ${onVideo ? 'on-video' : ''}`} variants={fadeUp} custom={0}>
        Complément adaptogène · lot n°01
      </motion.div>
      <motion.h1 variants={fadeUp} custom={1}>
        Trois racines,<br />un <span className="accent">rituel</span> quotidien.
      </motion.h1>
      <motion.p className="hero-lead" variants={fadeUp} custom={2}>
        Curcuma, shiitaké et maca réunis dans une seule formule sobre. Rien de superflu — trois plantes, dosées avec justesse.
      </motion.p>
      <motion.div className="buyline" variants={fadeUp} custom={3}>
        <button className="btn" onClick={() => onAdd(1)}>Ajouter au panier</button>
        <div className="price">34&nbsp;€ <small>· 60 gélules · 1 mois</small></div>
      </motion.div>
      <motion.div className={`microtrust ${onVideo ? 'on-video' : ''}`} variants={fadeUp} custom={4}>
        <span>Origine tracée</span>
        <span>Sans additifs</span>
        <span>Vegan</span>
      </motion.div>
    </motion.div>
  )
}

/* Cinematic video hero — shown whenever /public/hero.mp4 is present. */
function VideoHero({ onAdd, src }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section className="hero-video" id="top" ref={ref}>
      <motion.video className="hero-video-el" style={{ scale }} src={src} autoPlay muted loop playsInline aria-hidden="true" />
      <div className="hero-video-scrim" />
      <motion.div className="hero-video-content wrap" style={{ y: contentY, opacity: contentOpacity }}>
        <HeroCopy onAdd={onAdd} onVideo />
      </motion.div>
    </section>
  )
}

/* Default hero — full-bleed white, three bottles fly in from depth on arrival. */
function WowHero({ onAdd }) {
  const dark = useDarkMode()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50])

  return (
    <section className="hero-wow" id="top" ref={ref}>
      <div className="hero-wow-canvas">
        <HeroScene dark={dark} />
      </div>
      <motion.div className="hero-wow-content wrap" style={{ opacity: contentOpacity, y: contentY }}>
        <HeroCopy onAdd={onAdd} />
      </motion.div>
    </section>
  )
}

export default function Hero({ onAdd }) {
  const video = useAssetAvailable('/hero.mp4', 'video')
  if (video === 'ok') return <VideoHero onAdd={onAdd} src="/hero.mp4" />
  return <WowHero onAdd={onAdd} />
}
